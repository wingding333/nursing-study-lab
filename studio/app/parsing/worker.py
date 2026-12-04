"""Parser worker. Runs as a separate process from stdin to stdout; its source is passed with `-c`,
so it imports nothing from this application. argv: fmt cpu_seconds memory_bytes output_bytes
"""
import csv, io, json, re, resource, sys, zipfile
from xml.etree import ElementTree

MAX_PAGES, MAX_ROWS, MAX_ENTRIES, MAX_UNZIPPED, MAX_RATIO = 500, 20000, 1000, 50 * 1024 * 1024, 100
MAX_TEXT = 2_000_000


class Reject(Exception):
    pass


def pdf(data):
    import logging
    logging.disable(logging.CRITICAL)
    from pypdf import PdfReader
    if not data.startswith(b"%PDF-"):
        raise Reject("not_pdf")
    reader = PdfReader(io.BytesIO(data))
    if reader.is_encrypted:
        raise Reject("encrypted")
    root = reader.trailer["/Root"]
    names = root.get("/Names")
    if "/OpenAction" in root or "/AA" in root or (
            names and any(k in names.get_object() for k in ("/JavaScript", "/EmbeddedFiles"))):
        raise Reject("active_content")
    if len(reader.pages) > MAX_PAGES:
        raise Reject("too_many_pages")
    total = 0
    for number, page in enumerate(reader.pages, 1):
        if "/AA" in page:
            raise Reject("active_content")
        text = page.extract_text() or ""
        total += len(text)
        if total > MAX_TEXT:
            raise Reject("too_much_text")
        yield {"page": number}, text


def docx(data):
    if not data.startswith(b"PK\x03\x04"):
        raise Reject("not_docx")
    z = zipfile.ZipFile(io.BytesIO(data))
    infos = z.infolist()
    names = [i.filename for i in infos]
    if len(infos) > MAX_ENTRIES or len(set(names)) != len(names):
        raise Reject("archive_entries")
    if any(n.startswith(("/", "\\")) or ".." in re.split(r"[/\\]", n) for n in names):
        raise Reject("archive_traversal")
    if any(i.flag_bits & 1 for i in infos):
        raise Reject("encrypted")
    size = sum(i.file_size for i in infos)
    if size > MAX_UNZIPPED or size > MAX_RATIO * max(len(data), 1):
        raise Reject("decompression_bomb")
    lowered = [n.lower() for n in names]
    if any("vbaproject" in n or "activex" in n or "/embeddings/" in n for n in lowered):
        raise Reject("active_content")
    xml = {}
    for name in names:
        if name.lower().endswith((".xml", ".rels")):
            raw = z.read(name)
            # UTF-8 only, so the DTD check below cannot be sidestepped with another encoding
            if b"\x00" in raw:
                raise Reject("xml_encoding")
            body = raw.decode("utf-8-sig")
            declared = re.match(r"<\?xml[^>]*encoding=[\"']([^\"']+)", body)
            if declared and declared.group(1).lower() != "utf-8":
                raise Reject("xml_encoding")
            if "<!DOCTYPE" in body or "<!ENTITY" in body:
                raise Reject("xml_entities")
            xml[name] = raw
    for name, raw in xml.items():
        if name.lower().endswith(".rels"):
            if any(el.get("TargetMode", "").lower() == "external" for el in ElementTree.fromstring(raw)):
                raise Reject("external_reference")
    if "word/document.xml" not in xml:
        raise Reject("not_docx")
    ns = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    for number, p in enumerate(ElementTree.fromstring(xml["word/document.xml"]).iter(f"{ns}p"), 1):
        yield {"paragraph": number}, "".join(t.text or "" for t in p.iter(f"{ns}t"))


def plain(data):
    if b"\x00" in data:
        raise Reject("binary_content")
    return data.decode("utf-8-sig")


def txt(data):
    for number, block in enumerate(re.split(r"\n\s*\n", plain(data).replace("\r\n", "\n")), 1):
        yield {"section": number}, block


def table(data):
    for number, row in enumerate(csv.reader(io.StringIO(plain(data), newline=""), strict=True), 1):
        if number > MAX_ROWS:
            raise Reject("too_many_rows")
        yield {"row": number}, " | ".join(row)


def main():
    fmt, cpu, memory, output = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
    for limit, value in ((resource.RLIMIT_CPU, cpu), (resource.RLIMIT_AS, memory),
                         (resource.RLIMIT_FSIZE, output), (resource.RLIMIT_CORE, 0),
                         (resource.RLIMIT_NOFILE, 64)):
        resource.setrlimit(limit, (value, value))
    parser = {"pdf": pdf, "docx": docx, "txt": txt, "csv": table}[fmt]
    try:
        segments = [{"locator": loc, "text": t.strip()} for loc, t in parser(sys.stdin.buffer.read())
                    if t.strip()]
        result = {"segments": segments} if segments else {"error": "no_text"}
    except Reject as e:
        result = {"error": str(e)}
    except Exception:
        result = {"error": "parse_failed"}
    sys.stdout.write(json.dumps(result))


main()
