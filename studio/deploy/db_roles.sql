-- Run once by a database superuser during provisioning (never by the app). Replace the placeholders.
-- Runtime role: no SUPERUSER, no BYPASSRLS, not an owner. Migration role owns the schema objects.
CREATE ROLE studio_migrator LOGIN PASSWORD '{{MIGRATOR_PASSWORD}}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS;
CREATE ROLE studio_app      LOGIN PASSWORD '{{APP_PASSWORD}}'      NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS;
CREATE DATABASE studio OWNER studio_migrator;
REVOKE ALL ON DATABASE studio FROM PUBLIC;
GRANT CONNECT ON DATABASE studio TO studio_app, studio_migrator;
