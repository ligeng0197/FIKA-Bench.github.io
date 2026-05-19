from __future__ import annotations

import math
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]
CASE_IMAGE = ROOT / "assets" / "case_fengxing_f600.jpg"
SOURCE_IMAGE = Path("/data2/ligeng/NIPS2026/testsets/testset_v1_1_redacted/images/testset_v1_1_000110.jpg")
OUT_TRADITIONAL = ROOT / "assets" / "case_traditional_gemini.gif"
OUT_AGENT = ROOT / "assets" / "case_agent_openclaw.gif"
GEMINI_ICON = ROOT / "assets" / "logos" / "gemini_icon_2025.png"
OPENCLAW_ICON = ROOT / "assets" / "logos" / "openclaw_icon.png"

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
FONT_REG = FONT_DIR / "DejaVuSans.ttf"
FONT_BOLD = FONT_DIR / "DejaVuSans-Bold.ttf"

W, H = 760, 560
SCALE = 2
BG = (246, 244, 239)
PANEL = (255, 255, 255)
INK = (23, 32, 51)
MUTED = (94, 105, 123)
LINE = (218, 214, 204)
RED = (193, 63, 58)
BLUE = (49, 93, 141)
GREEN = (47, 116, 92)
ORANGE = (168, 111, 32)
DARK = (28, 38, 54)

QUESTION = "What vehicle model is this?"
GOLD_ANSWER = "Dongfeng Fengxing F600"
GEMINI_ANSWER = "Dongfeng Fengxing Lingzhi F500"
OPENCLAW_ANSWER = "Dongfeng Fengxing F600"


def font(path: Path, size: int) -> ImageFont.FreeTypeFont:
    fallback = FONT_BOLD if "Bold" in path.name else FONT_REG
    return ImageFont.truetype(str(path if path.exists() else fallback), size=size * SCALE)


F_TITLE = font(FONT_BOLD, 28)
F_HEAD = font(FONT_BOLD, 22)
F_BODY = font(FONT_REG, 17)
F_BODY_BOLD = font(FONT_BOLD, 17)
F_SMALL = font(FONT_BOLD, 14)
F_BADGE_SMALL = font(FONT_BOLD, 11)
F_TINY = font(FONT_REG, 12)


def ease(t: float) -> float:
    return 0.5 - 0.5 * math.cos(math.pi * max(0, min(1, t)))


def scale_box(box):
    return tuple(int(v * SCALE) for v in box)


def text(draw: ImageDraw.ImageDraw, xy, value: str, fill=INK, font_obj=F_BODY, anchor=None):
    draw.text((xy[0] * SCALE, xy[1] * SCALE), value, fill=fill, font=font_obj, anchor=anchor)


def wrapped(draw: ImageDraw.ImageDraw, xy, value: str, width: int, fill=INK, font_obj=F_BODY, line_gap=6):
    lines: list[str] = []
    for raw in value.splitlines():
        lines.extend(textwrap.wrap(raw, width=width, break_long_words=False) or [""])
    y = xy[1]
    for line in lines:
        text(draw, (xy[0], y), line, fill=fill, font_obj=font_obj)
        y += (font_obj.size / SCALE) + line_gap
    return y


def rounded(draw: ImageDraw.ImageDraw, box, radius=14, fill=PANEL, outline=LINE, width=2):
    draw.rounded_rectangle(scale_box(box), radius=radius * SCALE, fill=fill, outline=outline, width=width * SCALE)


def paste_icon(draw: ImageDraw.ImageDraw, path: Path, center: tuple[int, int], size: int) -> None:
    icon = Image.open(path).convert("RGBA")
    icon.thumbnail((size * SCALE, size * SCALE), Image.Resampling.LANCZOS)
    x = int(center[0] * SCALE - icon.width / 2)
    y = int(center[1] * SCALE - icon.height / 2)
    draw._image.paste(icon, (x, y), icon)


def alpha_color(color, amount: float, bg=BG):
    return tuple(int(bg[i] + (color[i] - bg[i]) * amount) for i in range(3))


def prepare_case_image() -> Image.Image:
    source = SOURCE_IMAGE if SOURCE_IMAGE.exists() else CASE_IMAGE
    image = Image.open(source).convert("RGB")
    image = ImageOps.exif_transpose(image)
    image = ImageOps.fit(image, (520, 330), method=Image.Resampling.LANCZOS, centering=(0.5, 0.52))
    CASE_IMAGE.parent.mkdir(parents=True, exist_ok=True)
    image.save(CASE_IMAGE, quality=88, optimize=True)
    return image


def draw_card_base(draw: ImageDraw.ImageDraw, title: str, subtitle: str, accent):
    rounded(draw, (18, 18, W - 18, H - 18), radius=24, fill=PANEL, outline=LINE, width=2)
    draw.rectangle(scale_box((18, 18, W - 18, 104)), fill=alpha_color(accent, 0.10, PANEL))
    text(draw, (42, 39), title, fill=INK, font_obj=F_TITLE)
    text(draw, (42, 75), subtitle, fill=MUTED, font_obj=F_TINY)


def draw_gemini_badge(draw: ImageDraw.ImageDraw, x: int, y: int, active: float):
    rounded(draw, (x, y, x + 218, y + 46), radius=16, fill=(239, 244, 255), outline=(112, 141, 197))
    paste_icon(draw, GEMINI_ICON, (x + 25, y + 23), 33)
    text(draw, (x + 52, y + 15), "Gemini 3 Flash-Lite", fill=INK, font_obj=F_BADGE_SMALL)


def draw_openclaw_badge(draw: ImageDraw.ImageDraw, x: int, y: int, active: float):
    rounded(draw, (x, y, x + 218, y + 46), radius=16, fill=(235, 248, 244), outline=(70, 139, 127))
    paste_icon(draw, OPENCLAW_ICON, (x + 24, y + 23), 33)
    text(draw, (x + 52, y + 15), "OpenClaw + Qwen3-VL", fill=INK, font_obj=F_BADGE_SMALL)


def draw_image_and_question(draw: ImageDraw.ImageDraw, case_img: Image.Image):
    shadow = Image.new("RGBA", (W * SCALE, H * SCALE), (0, 0, 0, 0))
    sh = ImageDraw.Draw(shadow)
    sh.rounded_rectangle(scale_box((48, 124, 382, 370)), radius=16 * SCALE, fill=(0, 0, 0, 42))
    shadow = shadow.filter(ImageFilter.GaussianBlur(8 * SCALE))
    draw.bitmap((0, 0), shadow.split()[-1], fill=(0, 0, 0))

    thumb = ImageOps.fit(case_img, (320 * SCALE, 226 * SCALE), method=Image.Resampling.LANCZOS).resize((320 * SCALE, 226 * SCALE))
    mask = Image.new("L", thumb.size, 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle((0, 0, thumb.width, thumb.height), radius=14 * SCALE, fill=255)
    base = Image.new("RGB", (W * SCALE, H * SCALE), (0, 0, 0))
    base.paste(thumb, (56 * SCALE, 132 * SCALE), mask)
    draw._image.paste(base.crop(scale_box((56, 132, 376, 358))), (56 * SCALE, 132 * SCALE))
    draw.rounded_rectangle(scale_box((56, 132, 376, 358)), radius=14 * SCALE, outline=LINE, width=2 * SCALE)

    rounded(draw, (48, 382, 382, 460), radius=16, fill=(250, 248, 242), outline=LINE)
    text(draw, (68, 404), "Question", fill=MUTED, font_obj=F_TINY)
    text(draw, (68, 430), QUESTION, fill=INK, font_obj=F_BODY_BOLD)


def draw_arrow(draw: ImageDraw.ImageDraw, start, end, color, progress):
    sx, sy = start
    ex, ey = end
    px = sx + (ex - sx) * progress
    py = sy + (ey - sy) * progress
    draw.line((sx * SCALE, sy * SCALE, px * SCALE, py * SCALE), fill=color, width=4 * SCALE)
    if progress >= 0.98:
        angle = math.atan2(ey - sy, ex - sx)
        head = 12
        points = [(ex, ey)]
        for offset in (math.pi - 0.55, math.pi + 0.55):
            points.append((ex + head * math.cos(angle + offset), ey + head * math.sin(angle + offset)))
        draw.polygon([(int(x * SCALE), int(y * SCALE)) for x, y in points], fill=color)


def draw_status(draw: ImageDraw.ImageDraw, box, label: str, value: str, color, amount: float):
    rounded(draw, box, radius=18, fill=alpha_color(color, 0.08 + amount * 0.13, PANEL), outline=alpha_color(color, 0.62), width=2)
    x1, y1, x2, _ = box
    text(draw, (x1 + 18, y1 + 18), label, fill=color, font_obj=F_SMALL)
    return wrapped(draw, (x1 + 18, y1 + 48), value, width=20, fill=INK, font_obj=F_BODY_BOLD)


def traditional_frame(case_img: Image.Image, t: float) -> Image.Image:
    im = Image.new("RGB", (W * SCALE, H * SCALE), BG)
    draw = ImageDraw.Draw(im)
    draw_card_base(draw, "Closed-set recognition", "A strong model answers from visual priors and trained labels.", BLUE)
    draw_gemini_badge(draw, 504, 40, ease(t / 0.18))
    draw_image_and_question(draw, case_img)

    p1 = ease((t - 0.18) / 0.22)
    p2 = ease((t - 0.43) / 0.24)
    rounded(draw, (420, 148, 724, 256), radius=18, fill=alpha_color(BLUE, 0.08 + p1 * 0.12, PANEL), outline=alpha_color(BLUE, 0.5))
    text(draw, (442, 176), "visual-only inference", fill=BLUE, font_obj=F_SMALL)
    wrapped(draw, (442, 205), "matches the image to a nearby trained category", 33, fill=MUTED, font_obj=F_TINY)
    draw_arrow(draw, (384, 246), (420, 202), alpha_color(BLUE, 0.88), p1)

    answer_y = draw_status(draw, (420, 286, 724, 474), "Gemini answer", GEMINI_ANSWER, RED, p2)
    draw_arrow(draw, (572, 256), (572, 286), alpha_color(RED, 0.86), p2)
    text(draw, (442, max(390, int(answer_y + 2))), "incorrect under strict judge", fill=RED, font_obj=F_SMALL)
    text(draw, (442, max(414, int(answer_y + 26))), f"gold: {GOLD_ANSWER}", fill=INK, font_obj=F_SMALL)
    return im.resize((W, H), Image.Resampling.LANCZOS)


def agent_frame(case_img: Image.Image, t: float) -> Image.Image:
    im = Image.new("RGB", (W * SCALE, H * SCALE), BG)
    draw = ImageDraw.Draw(im)
    draw_card_base(draw, "Agent with web evidence", "The agent searches, compares, and verifies external evidence.", GREEN)
    draw_openclaw_badge(draw, 504, 40, ease(t / 0.18))
    draw_image_and_question(draw, case_img)

    p1 = ease((t - 0.14) / 0.18)
    p2 = ease((t - 0.34) / 0.18)
    p3 = ease((t - 0.54) / 0.20)
    p4 = ease((t - 0.74) / 0.18)

    steps = [
        ((420, 132, 724, 194), "web search", "retrieve candidate vehicle models", BLUE, p1),
        ((420, 214, 724, 276), "visual comparison", "front grille, body shape, model cues", ORANGE, p2),
        ((420, 296, 724, 358), "evidence check", "verify the fine-grained model name", GREEN, p3),
    ]
    for idx, (box, title, body, color, progress) in enumerate(steps):
        if idx == 0:
            draw_arrow(draw, (384, 246), (box[0], (box[1] + box[3]) / 2), alpha_color(color, 0.88), progress)
        else:
            prev_box = steps[idx - 1][0]
            draw_arrow(draw, (572, prev_box[3]), (572, box[1]), alpha_color(color, 0.88), progress)
        rounded(draw, box, radius=16, fill=alpha_color(color, 0.07 + progress * 0.13, PANEL), outline=alpha_color(color, 0.52))
        text(draw, (box[0] + 18, box[1] + 14), title, fill=color, font_obj=F_SMALL)
        text(draw, (box[0] + 18, box[1] + 38), body, fill=MUTED, font_obj=F_TINY)

    answer_y = draw_status(draw, (420, 396, 724, 512), "OpenClaw answer", OPENCLAW_ANSWER, GREEN, p4)
    draw_arrow(draw, (572, 358), (572, 396), alpha_color(GREEN, 0.88), p4)
    text(draw, (442, max(482, int(answer_y + 2))), "correct under strict judge", fill=GREEN, font_obj=F_SMALL)
    return im.resize((W, H), Image.Resampling.LANCZOS)


def save_gif(path: Path, frames: list[Image.Image]) -> None:
    paletted = [frame.convert("P", palette=Image.Palette.ADAPTIVE, colors=112) for frame in frames]
    paletted[0].save(
        path,
        save_all=True,
        append_images=paletted[1:],
        duration=90,
        loop=0,
        optimize=True,
        disposal=2,
    )
    print(f"Wrote {path}")


def main() -> None:
    case_img = prepare_case_image()
    steps = 36
    traditional = [traditional_frame(case_img, idx / (steps - 1)) for idx in range(steps)]
    agent = [agent_frame(case_img, idx / (steps - 1)) for idx in range(steps)]
    save_gif(OUT_TRADITIONAL, traditional)
    save_gif(OUT_AGENT, agent)


if __name__ == "__main__":
    main()
