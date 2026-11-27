"""把原始 jpg 素材压缩为 webp，供网页直接引用。
用法：python tools/make_webp.py
"""
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

JOBS = [
    ("assets/img/scene", 1200, 80),
    ("assets/img/preset", 900, 82),
]


def convert(folder, max_width, quality):
    src_dir = os.path.join(ROOT, folder)
    if not os.path.isdir(src_dir):
        print("skip", folder)
        return 0
    count = 0
    for name in sorted(os.listdir(src_dir)):
        if not name.lower().endswith(".jpg"):
            continue
        src = os.path.join(src_dir, name)
        dst = os.path.join(src_dir, os.path.splitext(name)[0] + ".webp")
        with Image.open(src) as im:
            im = im.convert("RGB")
            if im.width > max_width:
                height = round(im.height * max_width / im.width)
                im = im.resize((max_width, height), Image.LANCZOS)
            im.save(dst, "WEBP", quality=quality, method=6)
        before = os.path.getsize(src)
        after = os.path.getsize(dst)
        print("%-42s %6dKB -> %4dKB  %dx%d" % (
            os.path.relpath(dst, ROOT), before // 1024, after // 1024,
            Image.open(dst).width, Image.open(dst).height))
        os.remove(src)
        count += 1
    return count


def main():
    total = 0
    for folder, width, quality in JOBS:
        total += convert(folder, width, quality)
    print("converted", total)
    return 0 if total else 1


if __name__ == "__main__":
    sys.exit(main())
