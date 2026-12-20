#!/usr/bin/env python3
"""Optional helper: turn big source figures into web-ready WebP files.

Usage:
    python3 scripts/optimize_images.py <source-image> <output-name> [--max 2000] [--thumb 800]

Writes   public/assets/images/projects/<output-name>.webp        (full size, for the lightbox)
         public/assets/images/projects/<output-name>-thumb.webp (card thumbnail)
and updates public/assets/images/manifest.json with the pixel sizes.
Requires: pip install pillow
"""
import argparse, json, os, sys
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "assets", "images", "projects")
MANIFEST = os.path.join(ROOT, "public", "assets", "images", "manifest.json")


def save(im, path, width, quality):
    w = min(width, im.width)
    h = round(im.height * w / im.width)
    out = im.resize((w, h), Image.LANCZOS)
    out.save(path, "WEBP", quality=quality, method=6)
    return w, h


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("source")
    ap.add_argument("name")
    ap.add_argument("--max", type=int, default=2000)
    ap.add_argument("--thumb", type=int, default=800)
    a = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    im = Image.open(a.source)
    im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
    if im.mode == "RGBA":  # flatten transparency onto white
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[3])
        im = bg
    full = save(im, os.path.join(OUT, a.name + ".webp"), a.max, 88)
    thumb = save(im, os.path.join(OUT, a.name + "-thumb.webp"), a.thumb, 86)
    manifest = {}
    if os.path.exists(MANIFEST):
        manifest = json.load(open(MANIFEST))
    manifest[f"assets/images/projects/{a.name}.webp"] = {"w": full[0], "h": full[1]}
    manifest[f"assets/images/projects/{a.name}-thumb.webp"] = {"w": thumb[0], "h": thumb[1]}
    json.dump(manifest, open(MANIFEST, "w"), indent=2, sort_keys=True)
    print("wrote", a.name, full, thumb)


if __name__ == "__main__":
    sys.exit(main())
