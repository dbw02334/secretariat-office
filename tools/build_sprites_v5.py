#!/usr/bin/env python3
"""
합동 비서실 — v5 동화책 스프라이트 빌더
---------------------------------------
한 장의 캐릭터 시트(4x2, 크림색 종이 배경)에서 8마리를 잘라
투명 PNG 256x256 으로 저장합니다.

  python3 tools/build_sprites_v5.py <캐릭터시트.png>

1) 종이 배경색(가장자리 중앙값)과의 색 거리로 배경을 판정하고,
   테두리에서 떨어진 큰 덩어리(캐릭터)만 골라 이름표·잎 장식을 버린다.
2) 캐릭터 안쪽의 밝은 털(배경과 색이 비슷한 곳)은 구멍 메우기로 되살린다.
3) 살짝 블러한 알파로 부드러운 윤곽을 만들고,
4) '배경색 위에 그려진 그림'을 역산(unpremultiply)해 크림색 테두리(halo)를 없앤다.
5) 발끝 기준선(0.945)을 맞춰 256x256 캔버스 가운데에 앉힌다.
"""
from pathlib import Path
import sys

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "sprites"
PREVIEW = ROOT / ".work" / "preview"

SIZE = 256
CONTENT_H = 0.85      # 캐릭터가 차지하는 세로 비율
MAX_W = 0.96          # 가로가 넘치지 않게
BOTTOM_PAD = 0.055    # 발끝 아래 여백 (= app.js SPRITE_BASELINE 0.945)
FG_T = 14             # 배경과 이만큼 색이 다르면 캐릭터 후보

# 시트 순서 (왼쪽 위부터 오른쪽으로)
ORDER = ["plan", "care", "money", "travel", "earn", "logi", "analyst", "writer"]


def paper_background(img: np.ndarray) -> np.ndarray:
    edge = np.concatenate([
        img[0:6].reshape(-1, 3), img[-6:].reshape(-1, 3),
        img[:, 0:6].reshape(-1, 3), img[:, -6:].reshape(-1, 3),
    ])
    return np.median(edge, axis=0)


def fill_holes(mask: np.ndarray) -> np.ndarray:
    h, w = mask.shape
    ff = np.zeros((h + 2, w + 2), np.uint8)
    outside = mask.copy()
    cv2.floodFill(outside, ff, (0, 0), 1)
    holes = ((outside == 0) & (mask == 0)).astype(np.uint8)
    return np.clip(mask + holes, 0, 1)


def cut(img: np.ndarray, d: np.ndarray, mask: np.ndarray) -> np.ndarray:
    mask = fill_holes(mask)
    alpha = cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 1.15)
    alpha = np.clip((alpha - 0.22) / 0.58, 0.0, 1.0)

    a = alpha[..., None]
    bg = paper_background(img)
    fg = (img - (1.0 - a) * bg) / np.maximum(a, 1e-3)
    fg = np.clip(fg, 0, 255)
    return np.dstack([fg, alpha * 255.0]).astype(np.uint8)


def trim(img: np.ndarray) -> np.ndarray:
    ys, xs = np.where(img[..., 3] > 8)
    return img[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def compose(img: np.ndarray, scale: float) -> np.ndarray:
    h, w = img.shape[:2]
    scale = min(scale, SIZE * MAX_W / w)
    nw, nh = max(1, int(round(w * scale))), max(1, int(round(h * scale)))
    resized = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_AREA)
    canvas = np.zeros((SIZE, SIZE, 4), np.uint8)
    x = (SIZE - nw) // 2
    y = SIZE - int(round(SIZE * BOTTOM_PAD)) - nh
    canvas[max(0, y):max(0, y) + nh, x:x + nw] = resized
    return canvas


def checker(n: int, sq: int = 12) -> np.ndarray:
    yy, xx = np.mgrid[0:n, 0:n]
    board = (((yy // sq) + (xx // sq)) % 2) * 22 + 232
    return np.dstack([board, board, board]).astype(np.uint8)


def flatten(canvas: np.ndarray, base: np.ndarray) -> np.ndarray:
    a = canvas[..., 3:4].astype(np.float32) / 255.0
    return (canvas[..., :3].astype(np.float32) * a + base.astype(np.float32) * (1 - a)).astype(np.uint8)


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    sheet_path = Path(sys.argv[1])
    bgr = cv2.imread(str(sheet_path), cv2.IMREAD_COLOR)
    if bgr is None:
        raise SystemExit(f"이미지를 읽을 수 없어요: {sheet_path}")
    img = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32)

    bg = paper_background(img)
    d = np.sqrt(((img - bg) ** 2).sum(axis=2))
    hard = (d > FG_T).astype(np.uint8)
    hard = cv2.morphologyEx(hard, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))

    n, labels, stats, cents = cv2.connectedComponentsWithStats(hard, connectivity=8)
    cands = []
    for i in range(1, n):
        x, y, w, h, area = stats[i]
        if area < 8000:            # 이름표·잎 장식은 훨씬 작다
            continue
        cands.append((y // 400, x, i, x, y, w, h, area))
    if len(cands) < 8:
        raise SystemExit(f"캐릭터 덩어리를 8개 찾지 못했어요 (찾은 수: {len(cands)})")

    # 위 줄 4마리 → 아래 줄 4마리, 각 줄은 왼쪽부터
    cands.sort(key=lambda c: (c[0], c[1]))
    picks = cands[:8]

    OUT.mkdir(parents=True, exist_ok=True)
    PREVIEW.mkdir(parents=True, exist_ok=True)

    # 캐릭터마다 키가 달라도(토끼 귀·병아리 키) 시트의 비율을 그대로 살린다.
    # 가장 큰 캐릭터가 캔버스 세로 CONTENT_H 를 채우는 공통 배율을 쓴다.
    tallest = max(p[6] for p in picks)
    common = SIZE * CONTENT_H / tallest

    sheet = []
    for name, pick in zip(ORDER, picks):
        idx = pick[2]
        mask = (labels == idx).astype(np.uint8)
        cut_img = trim(cut(img, d, mask))
        canvas = compose(cut_img, common)
        cv2.imwrite(str(OUT / f"{name}.png"), cv2.cvtColor(canvas, cv2.COLOR_RGBA2BGRA))
        sheet.append(canvas)
        print(f"{name:8s} <- cell x{pick[3]:4d} y{pick[4]:4d} {pick[5]}x{pick[6]} ({pick[7]}px)")

    # 확인용: 체커판 + 크림색 배경 두 줄
    row = np.hstack(sheet)
    a = row[..., 3:4].astype(np.float32) / 255.0
    cream = np.zeros_like(row[..., :3]) + np.array([243, 236, 224], np.float32)
    mixed = (row[..., :3].astype(np.float32) * a + cream * (1 - a)).astype(np.uint8)
    board = np.tile(checker(SIZE), (1, len(sheet), 1))
    out = np.vstack([flatten(row, board), mixed])
    out = cv2.resize(out, (out.shape[1] // 2, out.shape[0] // 2), interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(PREVIEW / "sheet-v5.png"), cv2.cvtColor(out, cv2.COLOR_RGB2BGR))
    print("preview:", PREVIEW / "sheet-v5.png")


if __name__ == "__main__":
    main()
