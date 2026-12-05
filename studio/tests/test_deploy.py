"""Deploy-readiness: what a first boot on a managed host needs, and what must never be exposed.

These check configuration and startup code. They do not deploy anything and are not gate evidence.
"""
import pathlib
import socket
import uuid

import pytest
import yaml
from sqlalchemy import create_engine, text
from sqlalchemy.engine import make_url

from app import admin, provision, serve as server
from app.ai.model import LocalModel, ModelError
from app.config import Settings, load_settings
from app.crypto.envelope_enc import CryptoError, KeyRing
from app.db import driver_url, make_engine, tenant_tx
from tests.fake_llama import reply, serve

DEPLOY = pathlib.Path(__file__).resolve().parents[1] / "deploy"


def env(monkeypatch, **values):
    monkeypatch.setenv("STUDIO_TENANT_ID", str(uuid.uuid4()))
    for k, v in values.items():
        monkeypatch.setenv(k, v)


# --- database URL and role ---------------------------------------------------------------------

@pytest.mark.parametrize("given", ["postgresql://u:p@h:5432/d", "postgres://u:p@h:5432/d",
                                   "postgresql+psycopg://u:p@h:5432/d"])
def test_provider_urls_use_the_installed_driver(given):
    assert driver_url(given) == "postgresql+psycopg://u:p@h:5432/d"
    assert make_engine(given).dialect.driver == "psycopg"


def test_app_connects_as_restricted_role_when_its_password_is_given(monkeypatch):
    env(monkeypatch, STUDIO_DATABASE_URL_APP="postgresql://owner:ownerpw@db:5432/studio",
        STUDIO_APP_DB_PASSWORD="a+b/c=@:%")
    url = make_url(load_settings().database_url_app)
    assert (url.username, url.password, url.host, url.database) == ("studio_app", "a+b/c=@:%", "db", "studio")


def test_provision_creates_a_restricted_role_without_superuser(pg):
    su = create_engine(pg["su"], isolation_level="AUTOCOMMIT")
    suffix = uuid.uuid4().hex[:8]
    owner, role = f"owner_{suffix}", f"app_{suffix}"
    with su.connect() as c:  # the shape of a managed database's default user: CREATEROLE, not superuser
        c.execute(text(f"CREATE ROLE {owner} LOGIN CREATEROLE PASSWORD 'x'"))
    engine = make_engine(make_url(pg["su"]).set(username=owner, password="x", database="postgres").render_as_string(False))
    try:
        for password in ("first'%s\\pw", "second-pw"):  # second run is a redeploy
            provision.ensure_app_role(engine, role, password)
            login = make_engine(make_url(pg["su"]).set(username=role, password=password, database="postgres").render_as_string(False))
            with login.connect() as c:
                assert c.execute(text("SELECT rolsuper OR rolbypassrls OR rolcreaterole FROM pg_roles "
                                      "WHERE rolname=current_user")).scalar() is False
            login.dispose()
        with pytest.raises(SystemExit):
            provision.ensure_app_role(engine, owner, "pw")  # runtime role must differ from the owner
        with su.connect() as c:
            c.execute(text(f"ALTER ROLE {role} BYPASSRLS"))
        with pytest.raises(SystemExit):
            provision.ensure_app_role(engine, role, "pw")
    finally:
        engine.dispose()
        with su.connect() as c:
            c.execute(text(f"DROP ROLE IF EXISTS {role}"))
            c.execute(text(f"DROP ROLE {owner}"))


def test_provision_main_is_repeatable(pg, monkeypatch):
    # roles and schema already exist here; the migrator may not alter studio_app, so use the superuser
    monkeypatch.setenv("STUDIO_DATABASE_URL_MIGRATE", pg["mig"])
    monkeypatch.delenv("STUDIO_APP_DB_PASSWORD", raising=False)
    provision.main()
    provision.main()


# --- first boot --------------------------------------------------------------------------------

def test_first_boot_creates_the_document_key_only_when_nothing_is_stored(pg, tmp_path):
    settings = Settings(database_url_app=pg["app"], tenant_id=str(uuid.uuid4()), kek_dir=tmp_path / "keys")
    engine = make_engine(pg["app"])
    ring = KeyRing(settings.kek_dir, "document")
    server.ensure_document_key(engine, settings, ring)
    first = ring.current_id()
    server.ensure_document_key(engine, settings, ring)
    assert ring.current_id() == first
    admin.init(engine, settings, "synthetic-owner")  # init still works afterwards
    assert ring.current_id() == first

    # a lost key directory with documents already stored must not be papered over with a new key
    with tenant_tx(engine, settings.tenant_id) as c:
        coll = c.execute(text("INSERT INTO collections(tenant_id,name) VALUES (:t,'c') RETURNING id"),
                         {"t": settings.tenant_id}).scalar()
        c.execute(text("INSERT INTO imports(tenant_id,import_id,sender,collection_id,content_sha256,size,status) "
                       "VALUES (:t,gen_random_uuid(),'s',:c,'\\x00',1,'quarantined')"),
                  {"t": settings.tenant_id, "c": coll})
    lost = KeyRing(tmp_path / "empty", "document")
    with pytest.raises(CryptoError):
        server.ensure_document_key(engine, settings, lost)
    assert not (lost.dir / "current").exists()


def test_invalid_tenant_id_fails_at_startup(monkeypatch):
    env(monkeypatch, STUDIO_DATABASE_URL_APP="postgresql://u:p@h/d")
    monkeypatch.setenv("STUDIO_TENANT_ID", "not-a-uuid")
    with pytest.raises(SystemExit):
        load_settings()


# --- model address -----------------------------------------------------------------------------

def resolve_to(monkeypatch, *addresses):
    monkeypatch.setattr(socket, "getaddrinfo", lambda host, port, *a, **k: [
        (socket.AF_INET, socket.SOCK_STREAM, 6, "", (ip, port)) for ip in addresses])


def test_private_network_model_name_is_off_by_default():
    with pytest.raises(ModelError):
        LocalModel("http://studio-model:8080")


@pytest.mark.parametrize("url", ["http://studio-model:8080", "http://10.1.2.3:8080", "http://model:8080"])
def test_private_network_model_accepted_when_enabled(url):
    LocalModel(url, allow_private=True)  # no lookup at startup: the model may not be up yet


@pytest.mark.parametrize("url", ["http://example.com:80", "http://8.8.8.8:80", "http://0.0.0.0:80",
                                 "http://169.254.169.254:80", "https://model:8080", "http://model",
                                 "http://u@model:8080", "http://model:8080/x"])
def test_public_or_odd_model_urls_still_refused(url):
    with pytest.raises(ModelError):
        LocalModel(url, allow_private=True)


@pytest.mark.parametrize("addresses", [("93.184.216.34",), ("10.0.0.1", "93.184.216.34"),
                                       ("169.254.169.254",), ("0.0.0.0",), ()])
def test_name_resolving_outside_private_ranges_sends_nothing(monkeypatch, addresses):
    resolve_to(monkeypatch, *addresses)
    monkeypatch.setattr("http.client.HTTPConnection", lambda *a, **k: pytest.fail("connected"))
    with pytest.raises(ModelError):
        LocalModel("http://model:8080", allow_private=True).complete_json("s", "u", {})


def test_private_name_connects_to_the_checked_address(monkeypatch):
    with serve(lambda r: reply('{"a": 1}')) as (url, _):
        port = int(url.rsplit(":", 1)[1])
        real = socket.getaddrinfo
        monkeypatch.setattr(socket, "getaddrinfo", lambda host, p, *a, **k: real(
            "127.0.0.1" if host == "model" else host, p, *a, **k))
        assert LocalModel(f"http://model:{port}", allow_private=True).complete_json("s", "u", {}) == {"a": 1}


def test_render_hostport_wiring_builds_a_usable_model(monkeypatch):
    env(monkeypatch, STUDIO_DATABASE_URL_APP="postgresql://u:p@h/d",
        STUDIO_LLAMA_HOSTPORT="studio-model-ab12:10000", STUDIO_LLAMA_ALLOW_PRIVATE="1")
    s = load_settings()
    assert LocalModel(s.llama_url, allow_private=s.llama_allow_private).port == 10000


# --- deployment files --------------------------------------------------------------------------

def blueprint():
    doc = yaml.safe_load((DEPLOY / "render.yaml").read_text())
    services = {s["name"]: s for s in doc["services"]}
    return doc, services, {n: {e["key"]: e for e in s.get("envVars", [])} for n, s in services.items()}


def test_model_server_and_database_are_never_public():
    doc, services, _ = blueprint()
    model = services["studio-model"]
    assert model["type"] == "pserv" and not {"domains", "healthCheckPath"} & set(model)
    assert [s["name"] for s in doc["services"] if s["type"] == "web"] == ["studio"]
    assert all(d["ipAllowList"] == [] for d in doc["databases"])
    compose = yaml.safe_load((DEPLOY / "docker-compose.yml").read_text())
    for name in ("db", "model"):
        assert "ports" not in compose["services"][name] and compose["services"][name]["networks"] == ["backend"]
    assert compose["networks"]["backend"]["internal"] is True


def test_blueprint_provisions_the_database_and_enables_the_private_model():
    _, services, envs = blueprint()
    assert services["studio"]["preDeployCommand"] == "python -m app.provision"
    assert envs["studio"]["STUDIO_APP_DB_PASSWORD"]["generateValue"] is True
    assert envs["studio"]["STUDIO_LLAMA_ALLOW_PRIVATE"]["value"] == "1"
    assert "STUDIO_ALLOW_NO_NETNS" not in envs["studio"]  # parser isolation is never switched off by default
    compose = yaml.safe_load((DEPLOY / "docker-compose.yml").read_text())
    assert compose["services"]["app"]["environment"]["STUDIO_LLAMA_ALLOW_PRIVATE"] == "1"


def test_image_supports_the_documented_commands():
    text_ = (DEPLOY / "Dockerfile").read_text()
    assert "ENTRYPOINT" not in text_ and 'CMD ["python", "-m", "app.serve"]' in text_  # preDeploy can run
    assert "nologin" not in text_ and "/.ssh" in text_      # Render shell, needed for `admin init`
    assert "/var/lib/studio-backups" in text_               # compose backup volume owned by the app user
    assert "user" not in yaml.safe_load((DEPLOY / "docker-compose.yml").read_text())["services"]["backup"]
