from __future__ import annotations

import argparse
import json
import math
import random
from collections import defaultdict
from pathlib import Path

from PIL import Image, ImageOps


DEFAULT_DATA_ROOT = Path("/data2/ligeng/NIPS2026/testsets/testset_v1_1_redacted")
DEFAULT_OUTPUT = Path(__file__).resolve().parents[1] / "assets" / "fika_bench_background.jpg"
SEED = 20260518


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Generate a uniform FIKA-Bench project-page background.")
    parser.add_argument("--data-root", type=Path, default=DEFAULT_DATA_ROOT)
    parser.add_argument("--manifest", type=Path, default=None)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--width", type=int, default=3200)
    parser.add_argument("--height", type=int, default=1800)
    parser.add_argument("--gap", type=int, default=8)
    parser.add_argument("--seed", type=int, default=SEED)
    parser.add_argument("--quality", type=int, default=88)
    return parser.parse_args()


def load_records(data_root: Path, manifest: Path) -> list[dict]:
    grouped: dict[str, list[dict]] = defaultdict(list)
    with manifest.open(encoding="utf-8") as f:
        for line in f:
            record = json.loads(line)
            image_path = data_root / record["image_relpath"]
            if image_path.exists():
                grouped[record.get("big_category_en", "Other")].append(record)

    # Round-robin categories before the final position shuffle so no large
    # category dominates a continuous part of the mosaic.
    records: list[dict] = []
    category_order = sorted(grouped)
    max_len = max((len(items) for items in grouped.values()), default=0)
    for idx in range(max_len):
        for category in category_order:
            items = grouped[category]
            if idx < len(items):
                records.append(items[idx])
    return records


def grid_shape(n_items: int, width: int, height: int) -> tuple[int, int]:
    if n_items <= 0:
        raise ValueError("No images found for the background.")
    aspect = width / height
    cols = math.ceil(math.sqrt(n_items * aspect))
    rows = math.ceil(n_items / cols)
    while (cols - 1) * rows >= n_items and cols > 1:
        cols -= 1
        rows = math.ceil(n_items / cols)
    return cols, rows


def fit_image(path: Path, size: tuple[int, int]) -> Image.Image:
    image = Image.open(path).convert("RGB")
    image = ImageOps.exif_transpose(image)
    return ImageOps.fit(image, size, method=Image.Resampling.LANCZOS)


def make_background(args: argparse.Namespace) -> None:
    data_root = args.data_root
    manifest = args.manifest or data_root / "manifest.jsonl"
    records = load_records(data_root, manifest)
    rng = random.Random(args.seed)

    cols, rows = grid_shape(len(records), args.width, args.height)
    cell_w = args.width / cols
    cell_h = args.height / rows
    slots = list(range(cols * rows))
    rng.shuffle(slots)

    canvas = Image.new("RGB", (args.width, args.height), (22, 26, 33))
    records = records[:]
    rng.shuffle(records)

    for record, slot in zip(records, slots):
        row = slot // cols
        col = slot % cols
        x1 = int(round(col * cell_w)) + args.gap // 2
        y1 = int(round(row * cell_h)) + args.gap // 2
        x2 = int(round((col + 1) * cell_w)) - args.gap // 2
        y2 = int(round((row + 1) * cell_h)) - args.gap // 2
        if x2 <= x1 or y2 <= y1:
            continue
        image_path = data_root / record["image_relpath"]
        thumb = fit_image(image_path, (x2 - x1, y2 - y1))
        canvas.paste(thumb, (x1, y1))

    args.output.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(args.output, quality=args.quality, optimize=True, progressive=True)
    print(f"Wrote {args.output} with {len(records)} images on a {cols}x{rows} grid.")


if __name__ == "__main__":
    make_background(parse_args())
