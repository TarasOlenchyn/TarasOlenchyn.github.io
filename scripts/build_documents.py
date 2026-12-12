"""Build documents/index.json from the files in documents/files/<category>/.

Runs automatically in GitHub Actions on every push. Optional titles,
issuers and dates in three languages come from documents/meta.json,
keyed by the path relative to documents/, e.g. "files/certificates/dtz-b1.pdf".
"""
import json
import pathlib
import re
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "documents"
FILES = DOCS / "files"
CATEGORIES = ["diplomas", "certificates", "references", "awards", "other"]
TYPES = {".pdf": "pdf", ".jpg": "image", ".jpeg": "image", ".png": "image", ".webp": "image", ".gif": "image"}


def load_meta():
    path = DOCS / "meta.json"
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8") or "{}")
    return {k: v for k, v in data.items() if not k.startswith("_")}


THUMBS = DOCS / "thumbs"


def make_thumb(src, rel):
    """Render a small JPG preview (first PDF page or the image itself). Needs PyMuPDF; skipped if missing."""
    try:
        import pymupdf
    except ImportError:
        return ""
    out = THUMBS / (rel.replace("/", "__") + ".jpg")
    try:
        out.parent.mkdir(parents=True, exist_ok=True)
        if src.suffix.lower() == ".pdf":
            with pymupdf.open(src) as doc:
                page = doc[0]
                zoom = 480 / max(page.rect.width, 1)
                pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        else:
            pix = pymupdf.Pixmap(str(src))
            if pix.alpha or pix.n > 3:
                pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
            if pix.width > 480:
                pix = pymupdf.Pixmap(pix, 480, round(pix.height * 480 / pix.width), None)
        out.write_bytes(pix.tobytes("jpg", jpg_quality=80))
        return out.relative_to(DOCS).as_posix()
    except Exception as exc:  # never fail the deploy because of a preview
        print(f"thumbnail skipped for {rel}: {exc}")
        return ""


def main():
    meta = load_meta()
    items = []
    for f in sorted(FILES.rglob("*")):
        if not f.is_file() or f.suffix.lower() not in TYPES:
            continue
        rel = f.relative_to(DOCS).as_posix()
        parts = f.relative_to(FILES).parts
        m = meta.get(rel, {})
        category = m.get("category") or (parts[0] if len(parts) > 1 and parts[0] in CATEGORIES else "other")
        stem = f.stem
        date = m.get("date")
        found = re.match(r"^(\d{4})-(\d{2})[-_ ]?(.*)$", stem)
        if found:
            date = date or f"{found.group(1)}-{found.group(2)}"
            stem = found.group(3) or stem
        name = re.sub(r"[_-]+", " ", stem).strip() or f.name
        name = name[:1].upper() + name[1:]
        items.append({
            "path": rel,
            "thumb": make_thumb(f, rel),
            "name": name,
            "type": TYPES[f.suffix.lower()],
            "category": category,
            "title": m.get("title") or {},
            "issuer": m.get("issuer") or "",
            "date": date or "",
            "order": m.get("order", 0),
            "size": f.stat().st_size,
        })
    # categories in fixed order, newest first inside each category
    out = []
    for c in CATEGORIES + sorted({d["category"] for d in items} - set(CATEGORIES)):
        group = [d for d in items if d["category"] == c]
        group.sort(key=lambda d: (d["order"], d["date"] or "0000"), reverse=True)
        out.extend(group)
    index = {"generated": datetime.now(timezone.utc).isoformat(timespec="seconds"), "items": out}
    (DOCS / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"documents/index.json: {len(out)} document(s)")


if __name__ == "__main__":
    main()
