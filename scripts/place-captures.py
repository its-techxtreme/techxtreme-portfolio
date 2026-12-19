"""Drop the fresh captures into the portfolio at one consistent standard.

Every card renders aspect-video with object-top, so each cover is cropped to
16:9 from the top before encoding. That way no card crops a second time.
"""
from PIL import Image
import os

ROOT = "public/assets"
B = r"C:\Users\notte\.cache\opencode\browser-exports\22c42e633fb1156841cbc77a69d8c5a4637249ede2644aa91cd4054f28bc1fd9"

CAPTURES = {
    "projects/outreachos/landing.webp": B + r"\e4a68438-8543-4e0c-9729-d9b9b7aff576\0\screenshot.png",
    "projects/webgram/home.webp": B + r"\780a0eb2-c2b0-4f0f-bb00-5998f1e69f31\0\screenshot.png",
    "projects/londonmuseums-home.webp": B + r"\b05498ae-0a6b-47ef-9c38-f9a2264fbf8b\0\screenshot.png",
    "projects/ap-i/submit.webp": B + r"\9f73d73d-6d1f-420d-a970-976f0afd5129\0\screenshot.png",
    "projects/panache-hero.webp": B + r"\edf79904-c621-4664-84e0-5c01e8668c10\0\screenshot.png",
    "projects/anime-tab/home.webp": B + r"\dfa148c2-2a70-49a9-8f58-c2d93c7d41ae\0\screenshot.png",
    "projects/nookos/desktop.webp": B + r"\0c2ca8b3-6954-4289-8e70-ff51bbdb9f60\0\screenshot.png",
    "projects/cipheros/desktop.webp": B + r"\241b7be3-393f-4444-8ecc-0d4c0010b47f\0\screenshot.png",
    "projects/my-awesome-website/home.webp": B + r"\4c4cd296-851f-4bb9-bec2-382c3f1d49d2\0\screenshot.png",
}

TARGET_H = 16 / 9

for rel, src in CAPTURES.items():
    if not os.path.exists(src):
        print("MISSING", rel)
        continue
    im = Image.open(src).convert("RGB")
    w, h = im.size
    # Top-anchored 16:9 crop, matching object-cover object-top in the card.
    crop_h = int(round(w / TARGET_H))
    if crop_h > h:
        crop_h = h
    im = im.crop((0, 0, w, crop_h))
    out = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    before = os.path.getsize(out) if os.path.exists(out) else 0
    im.save(out, "WEBP", quality=88, method=6)
    after = os.path.getsize(out)
    print("%-46s %5dx%-5d %6.0fKB -> %5.0fKB" % (rel, im.size[0], im.size[1], before / 1024, after / 1024))
