"""把新生成的学部场景 PNG 原图转为网页用 webp。

用法：python tools/make_scene_webp.py
原始文件放在 assets/img/scene/_raw/*.png，输出到 assets/img/scene/*.webp。
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "assets", "img", "scene", "_raw")
OUT = os.path.join(ROOT, "assets", "img", "scene")
WIDTH = 1200
QUALITY = 82


def main():
    count = 0
    for name in sorted(os.listdir(RAW)):
        if not name.lower().endswith(".png"):
            continue
        src = os.path.join(RAW, name)
        dst = os.path.join(OUT, os.path.splitext(name)[0] + ".webp")
        with Image.open(src) as im:
            im = im.convert("RGB")
            if im.width > WIDTH:
                height = round(im.height * WIDTH / im.width)
                im = im.resize((WIDTH, height), Image.LANCZOS)
            im.save(dst, "WEBP", quality=QUALITY, method=6)
        print("%-38s %4dKB -> %4dKB" % (
            os.path.basename(dst),
            os.path.getsize(src) // 1024,
            os.path.getsize(dst) // 1024
        ))
        count += 1
    print("converted", count)
    return 0 if count else 1


if __name__ == "__main__":
    raise SystemExit(main())
