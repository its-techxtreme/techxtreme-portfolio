"""Generate the decorative panel art in the site's own palette.

These images are always seen through a blur + dark scrim, so they only need the
right colour and structure. The About workspace shot is seen sharp, so it gets a
silky ribbon pattern instead of soft blobs.
"""
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

W, H = 1600, 1000

INK = (5, 7, 11)
COBALT = (36, 80, 196)
ICE = (111, 155, 255)
BONE = (244, 242, 238)


def falloff(cx=0.5, cy=0.45, radius=0.9, power=1.6):
    """Aspect-corrected radial mask, 1 at the centre."""
    y, x = np.mgrid[0:H, 0:W]
    nx = x / W - cx
    ny = (y / H - cy) * (H / W)
    d = np.sqrt(nx**2 + ny**2) / radius
    return np.clip(1 - d, 0, 1) ** power


def wash(edge, centre, mask):
    out = np.zeros((H, W, 3), dtype=float)
    for c in range(3):
        out[..., c] = edge[c] + (centre[c] - edge[c]) * mask
    return out


def blobs(img, count, colours, seed, rmin=30, rmax=170, gain=0.55, blur=18):
    """Soft out-of-focus lights, added on top."""
    rng = np.random.default_rng(seed)
    layer = Image.new("RGB", (W, H), (0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for _ in range(count):
        x = rng.integers(0, W)
        y = rng.integers(0, H)
        r = rng.integers(rmin, rmax)
        col = colours[rng.integers(0, len(colours))]
        a = rng.uniform(0.18, gain)
        draw.ellipse([x - r, y - r, x + r, y + r], fill=tuple(int(c * a) for c in col))
    layer = layer.filter(ImageFilter.GaussianBlur(blur + rng.uniform(-4, 8)))
    return np.clip(img + np.asarray(layer, dtype=float), 0, 255)


def leak(img, cx, cy, radius, colour, strength, power=2.0):
    """A large soft glow, as if light is spilling in from off-frame."""
    y, x = np.mgrid[0:H, 0:W]
    nx = x / W - cx
    ny = (y / H - cy) * (H / W)
    t = np.clip(1 - np.sqrt(nx**2 + ny**2) / radius, 0, 1) ** power
    for c in range(3):
        img[..., c] += colour[c] * t * strength
    return np.clip(img, 0, 255)


def finish(img, grain=5.0, vignette=0.42, seed=7):
    rng = np.random.default_rng(seed)
    img = img + rng.normal(0, grain, img.shape)
    img = img * (1 - vignette * (1 - falloff(radius=1.35, power=1.1))[..., None])
    return np.clip(img, 0, 255).astype(np.uint8)


def save(arr, path, quality=88):
    Image.fromarray(arr).save(path, "WEBP", quality=quality)
    print("saved", path)


# --- CTA band: cobalt light leaking through layered glass -------------------
img = wash(INK, (14, 24, 52), falloff(0.5, 0.4, 1.0, 1.4))
img = leak(img, 0.18, 0.2, 0.75, COBALT, 0.85)
img = leak(img, 0.86, 0.75, 0.6, (18, 40, 96), 0.7)
img = blobs(img, 14, [COBALT, ICE, (16, 32, 78)], seed=11, rmin=40, rmax=200, gain=0.5, blur=24)
save(finish(img, grain=4.5, seed=3), "public/assets/panel-asset-1.webp")

# --- Process: long-exposure light trails stretched across the dark ---------
img = wash(INK, (10, 16, 36), falloff(0.5, 0.5, 1.1, 1.8))
rng = np.random.default_rng(5)
y, x = np.mgrid[0:H, 0:W]
for _ in range(16):
    cy = rng.uniform(0.05, 0.95) * H
    thick = rng.uniform(3, 16)
    amp = rng.uniform(10, 60)
    phase = rng.uniform(0, 6.28)
    curve = cy + amp * np.sin(x / W * 3.0 + phase)
    band = np.exp(-((y - curve) ** 2) / (2 * thick**2))
    fade = np.clip(np.sin(np.pi * x / W) ** 0.6, 0, 1)
    col = ICE if rng.random() > 0.35 else BONE
    for c in range(3):
        img[..., c] += col[c] * band * fade * rng.uniform(0.10, 0.26)
img = np.asarray(Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.5)), dtype=float)
img = leak(img, 0.5, 0.5, 0.8, COBALT, 0.35)
save(finish(img, grain=4.5, seed=9), "public/assets/panel-asset-2.webp")

# --- Testimonials: one warm pool of light on dark polished stone -----------
img = wash(INK, (26, 22, 20), falloff(0.62, 0.42, 0.9, 1.5))
img = leak(img, 0.62, 0.38, 0.5, BONE, 0.60, power=2.6)
img = leak(img, 0.1, 0.8, 0.55, COBALT, 0.55)
img = blobs(img, 9, [(70, 62, 54), COBALT, (120, 110, 96)], seed=23, rmin=50, rmax=220, gain=0.34, blur=30)
save(finish(img, grain=5.0, seed=17), "public/assets/panel-asset-3.webp")

# --- About workspace: draped silk, seen sharp -------------------------------
# Needs real tonal range and visible structure since nothing blurs it.
img = wash((8, 11, 22), (34, 48, 88), falloff(0.5, 0.5, 1.3, 1.2))
y, x = np.mgrid[0:H, 0:W]
u, v = x / W, y / H

# Layered drapes: each fold is a sharpened sine pushed through a gentle warp.
folds = np.zeros((H, W))
for freq, tilt, phase, sharp in ((2.1, 1.3, 0.4, 3.0), (3.4, 0.9, 2.2, 4.5), (5.2, 1.7, 4.1, 6.0)):
    warp = np.sin(v * 3.14159 * tilt + phase) * 0.55
    band = np.sin((u + warp * 0.35) * 3.14159 * freq + phase)
    folds += np.clip(band, 0, 1) ** sharp
folds /= folds.max()

# A warm key light from the upper right, cool fill from the lower left.
key = np.clip(1 - np.sqrt(((u - 0.74) * 1.1) ** 2 + ((v - 0.24) * 1.7) ** 2) / 0.7, 0, 1) ** 1.8
fill = np.clip(1 - np.sqrt(((u - 0.12) * 1.1) ** 2 + ((v - 0.86) * 1.7) ** 2) / 0.8, 0, 1) ** 1.7

lit = folds * (0.30 + 0.70 * key)
hot = (key**2.6) * (0.4 + 0.6 * folds)
img[..., 0] += BONE[0] * lit * 0.66 + BONE[0] * hot * 0.55 + COBALT[0] * fill * 0.55
img[..., 1] += BONE[1] * lit * 0.63 + BONE[1] * hot * 0.53 + COBALT[1] * fill * 0.55
img[..., 2] += BONE[2] * lit * 0.58 + BONE[2] * hot * 0.48 + COBALT[2] * fill * 0.60
img += np.array([10, 16, 42]) * fill[..., None] * 0.9

img = np.asarray(
    Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1)),
    dtype=float,
)
save(finish(img, grain=3.4, vignette=0.34, seed=41), "public/assets/workspace.webp", quality=90)
