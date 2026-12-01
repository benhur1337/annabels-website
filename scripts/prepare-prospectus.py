"""Convert the organized PDF to web pages without changing its reading order.

Usage: python3 scripts/prepare-prospectus.py '/path/Prospectus Final Organized.pdf'
Requires PyMuPDF and Pillow. Landscape spreads become two adjacent book leaves;
portrait pages, including any intentional blanks, remain in their original order.
"""

import sys
import json
from pathlib import Path

import fitz
from PIL import Image

def main():
    source = fitz.open(sys.argv[1])
    root = Path(__file__).resolve().parent.parent
    output = root / "media/prospectus"
    output.mkdir(parents=True, exist_ok=True)
    metadata = []
    for source_number, page in enumerate(source, 1):
        rect = page.rect
        clips = [rect]
        if rect.width > rect.height:
            clips = [fitz.Rect(0, 0, rect.width / 2, rect.height),
                     fitz.Rect(rect.width / 2, 0, rect.width, rect.height)]
        for half, clip in enumerate(clips):
            number = len(metadata) + 1
            pixmap = page.get_pixmap(matrix=fitz.Matrix(1600 / rect.height, 1600 / rect.height),
                                     clip=clip, alpha=False)
            image = Image.frombytes("RGB", [pixmap.width, pixmap.height], pixmap.samples)
            image.save(output / f"page-{number:02d}.webp", quality=92, method=6)
            metadata.append({"sourcePage": source_number,
                             "half": ("left" if half == 0 else "right") if len(clips) == 2 else "full",
                             "text": page.get_text(clip=clip).strip()})
            print(f"Book page {number:02d} <- PDF page {source_number} ({metadata[-1]['half']})")
    (root / "lib/prospectus-source.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
