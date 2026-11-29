"""Build the single-file offline paper workbench; only known source files are read."""
from base64 import b64encode
from hashlib import sha256
from pathlib import Path
import re
import sys


HERE = Path(__file__).resolve().parent
ARTIFACT = HERE.parent / "preview" / "Atlas-Paper-Workbench.html"


def _csp_hash(body):
    return "'sha256-" + b64encode(sha256(body.encode("utf-8")).digest()).decode("ascii") + "'"


def build():
    page = (HERE / "index.html").read_text(encoding="utf-8")
    core = (HERE / "core.js").read_text(encoding="utf-8")
    tag = '<script src="core.js"></script>'
    if page.count(tag) != 1 or "</script" in core.lower():
        raise ValueError("Unexpected source script layout")
    page = page.replace(tag, "<script>" + core + "</script>")
    scripts = re.findall(r"<script>(.*?)</script>", page, re.DOTALL)
    styles = re.findall(r"<style>(.*?)</style>", page, re.DOTALL)
    if len(scripts) != 2 or len(styles) != 1:
        raise ValueError("Expected two inline scripts and one inline stylesheet")
    for original, hashes in [
        ("script-src 'self' 'unsafe-inline'", "script-src " + " ".join(map(_csp_hash, scripts))),
        ("style-src 'unsafe-inline'", "style-src " + _csp_hash(styles[0])),
    ]:
        if page.count(original) != 1:
            raise ValueError("Missing expected source content security policy")
        page = page.replace(original, hashes)
    return page.encode("utf-8")


if __name__ == "__main__":
    if sys.argv[1:] == ["--check"]:
        if not ARTIFACT.is_file() or ARTIFACT.read_bytes() != build():
            raise SystemExit("Offline artifact does not match its sources; run build.py")
    elif not sys.argv[1:]:
        ARTIFACT.write_bytes(build())
    else:
        raise SystemExit("Usage: python3 build.py [--check]")
