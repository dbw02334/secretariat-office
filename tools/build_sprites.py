#!/usr/bin/env python3
"""
합동 비서실 — 동화책 스프라이트 빌더
------------------------------------
raw/{id}.png (순백 배경 일러스트) -> assets/sprites/{id}.png (투명 PNG 192x192)

1) 배경색(순백)과의 색 차이 + 밝기를 기준으로 테두리에서 연결된 영역만 배경으로 판정
   (캐릭터 안쪽의 밝은 털은 외곽선에 막혀 배경으로 새지 않는다)
2) 마스크를 살짝 블러해 부드러운 알파 날개를 만들고,
3) '흰 배경 합성' 공식을 역산(unpremultiply)해 가장자리의 흰 테두리(halo)를 제거한 뒤
4) 발끝 기준선을 맞춰 192x192 캔버스에 중앙 정렬해 저장한다.

사용법: python3 tools/build_sprites.py
"""
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "raw"
OUT = ROOT / "assets" / "sprites"
PREVIEW = ROOT / ".work" / "preview"

IDS = ["plan", "care", "money", "travel", "earn", "logi", "analyst", "writer"]
RAW_NAMES = {
    "plan": "rabbit.png",
    "care": "bear.png",
    "money": "fox.png",
    "travel": "dog.png",
    "earn": "chick.png",
    "logi": "cat.png",
    "analyst": "owl.png",
    "writer": "penguin.png",
}

SIZE = 192          # 최종 스프라이트 한 변
CONTENT_H = 0.84    # 캐릭터가 차지하는 세로 비율
BOTTOM_PAD = 0.055  # 발끝 아래 여백


def whiteness_passable(img: np.ndarray) -> np.ndarray:
    """배경(순백)으로 통과시킬 수 있는 픽셀 마스크."""
    mn = img.min(axis=2)
    mx = img.max(axis=2)
    # 아주 밝고(min>=242) 채도가 낮은(max-min<=22) 픽셀만 배경 후보
    return ((mn >= 242) & ((mx - mn) <= 22)).astype(np.uint8)


def background_mask(img: np.ndarray) -> np.ndarray:
    """이미지 테두리와 연결된 흰 영역만 배경으로 판정."""
    passable = whiteness_passable(img)
    n, labels = cv2.connectedComponents(passable, connectivity=4)
    border = np.concatenate(
        [labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]]
    )
    bg_labels = np.unique(border)
    bg_labels = bg_labels[bg_labels != 0]
    return np.isin(labels, bg_labels)


def cutout(path: Path) -> np.ndarray:
    bgr = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if bgr is None:
        raise SystemExit(f"이미지를 읽을 수 없어요: {path}")
    img = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32)

    bg = background_mask(img.astype(np.uint8))
    mask = (~bg).astype(np.float32)

    # 아주 작은 고립 점(배경 얼룩) 정리
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    # 닫힌 구멍(눈동자 하이라이트 등 내부 흰색)은 캐릭터로 채운다: 배경과 연결된 흰색만 남긴다
    filled = mask.copy()
    ff = filled.copy()
    h, w = ff.shape
    ff_mask = np.zeros((h + 2, w + 2), np.uint8)
    cv2.floodFill(ff, ff_mask, (0, 0), 1)
    holes = ((ff == 0) & (filled == 0)).astype(np.float32)
    mask = np.clip(mask + holes, 0, 1)

    # 부드러운 알파 날개
    alpha = cv2.GaussianBlur(mask, (0, 0), 1.1)
    alpha = np.clip((alpha - 0.30) / 0.55, 0.0, 1.0).astype(np.float32)

    # 흰 배경 위에 그려진 그림 -> 순수 알파 합성으로 역산 (흰 테두리 제거)
    a = alpha[..., None]
    fg = (img - (1.0 - a) * 255.0) / np.maximum(a, 1e-3)
    fg = np.clip(fg, 0, 255)

    out = np.dstack([fg, alpha * 255.0]).astype(np.uint8)
    return out


def trim(img: np.ndarray) -> np.ndarray:
    alpha = img[..., 3]
    ys, xs = np.where(alpha > 8)
    y0, y1 = ys.min(), ys.max() + 1
    x0, x1 = xs.min(), xs.max() + 1
    return img[y0:y1, x0:x1]


def compose(img: np.ndarray) -> np.ndarray:
    """발끝 기준선을 맞춰 SIZE x SIZE 투명 캔버스에 중앙 정렬."""
    h, w = img.shape[:2]
    target_h = int(SIZE * CONTENT_H)
    scale = target_h / h
    new_w = max(1, int(round(w * scale)))
    resized = cv2.resize(img, (new_w, target_h), interpolation=cv2.INTER_AREA)

    canvas = np.zeros((SIZE, SIZE, 4), np.uint8)
    x = (SIZE - new_w) // 2
    y = SIZE - int(SIZE * BOTTOM_PAD) - target_h
    x = max(0, min(SIZE - new_w, x))
    y = max(0, y)
    canvas[y:y + target_h, x:x + new_w] = resized
    return canvas


def checker(n: int) -> np.ndarray:
    sq = 12
    yy, xx = np.mgrid[0:n, 0:n]
    board = (((yy // sq) + (xx // sq)) % 2) * 55 + 200
    return np.dstack([board, board, board]).astype(np.uint8)


def preview(canvas: np.ndarray, scale: int = 3) -> np.ndarray:
    n = canvas.shape[0]
    base = checker(n)
    a = canvas[..., 3:4].astype(np.float32) / 255.0
    rgb = canvas[..., :3].astype(np.float32)
    comp = rgb * a + base * (1 - a)
    comp = comp.astype(np.uint8)
    big = cv2.resize(comp, (n * scale, n * scale), interpolation=cv2.INTER_NEAREST)
    return cv2.cvtColor(big, cv2.COLOR_RGB2BGR)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    PREVIEW.mkdir(parents=True, exist_ok=True)
    sheet = []
    for aid in IDS:
        src = RAW / RAW_NAMES[aid]
        cut = cutout(src)
        cut = trim(cut)
        canvas = compose(cut)
        cv2.imwrite(str(OUT / f"{aid}.png"), cv2.cvtColor(canvas, cv2.COLOR_RGBA2BGRA))
        cv2.imwrite(str(PREVIEW / f"{aid}.png"), preview(canvas, 3))
        sheet.append(canvas)
        print(f"{aid:8s} {RAW_NAMES[aid]:16s} -> {OUT / (aid + '.png')}")

    # 8종 한 장 미리보기 (실제 렌더 크기 96px)
    thumbs = [cv2.resize(c, (96, 96), interpolation=cv2.INTER_AREA) for c in sheet]
    row = np.hstack(thumbs)
    base = checker(96)
    base = np.tile(base, (1, 8, 1))
    a = row[..., 3:4].astype(np.float32) / 255.0
    comp = row[..., :3].astype(np.float32) * a + base * (1 - a)
    cv2.imwrite(
        str(PREVIEW / "sheet.png"),
        cv2.cvtColor(comp.astype(np.uint8), cv2.COLOR_RGB2BGR),
    )
    print("preview:", PREVIEW / "sheet.png")


if __name__ == "__main__":
    main()
