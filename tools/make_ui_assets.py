"""优化校徽与信封插画：裁掉透明留边、缩放、校徽存 PNG、信封存 WebP。"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, "assets", "img", "ui")


def trim(im, pad_ratio=0.04):
    alpha = im.getchannel("A")
    bbox = alpha.point(lambda v: 255 if v > 8 else 0).getbbox()
    if not bbox:
        return im
    pad = int(max(bbox[2] - bbox[0], bbox[3] - bbox[1]) * pad_ratio)
    box = (
        max(0, bbox[0] - pad),
        max(0, bbox[1] - pad),
        min(im.width, bbox[2] + pad),
        min(im.height, bbox[3] + pad),
    )
    return im.crop(box)


def square(im):
    side = max(im.width, im.height)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2), im)
    return canvas


def main():
    crest = Image.open(os.path.join(UI, "crest-src.png")).convert("RGBA")
    crest = square(trim(crest, 0.05)).resize((640, 640), Image.LANCZOS)
    crest.save(os.path.join(UI, "crest.png"), "PNG", optimize=True)

    env = Image.open(os.path.join(UI, "envelope-src.png")).convert("RGBA")
    env = trim(env, 0.025)
    height = round(env.height * 1400 / env.width)
    env = env.resize((1400, height), Image.LANCZOS)
    env.save(os.path.join(UI, "envelope.webp"), "WEBP", quality=88, method=6)

    for name in ("crest.png", "envelope.webp"):
        p = os.path.join(UI, name)
        im = Image.open(p)
        print(name, im.size, round(os.path.getsize(p) / 1024), "KB", im.mode)


if __name__ == "__main__":
    main()
