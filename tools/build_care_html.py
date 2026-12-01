#!/usr/bin/env python3
"""care.html — 배우자 전용 육아 앱 (v8.0)

index.html 을 그대로 복사해 <head> 의 앱 이름·매니페스트만 바꾸고
<body data-app-mode="care"> 를 붙인다. 그래야 styles.css · app.js 를 함께 쓰므로
육아 탭 사양이 본 앱 화면과 100% 같고, 앞으로의 업데이트도 저절로 따라온다.

index.html 을 고친 뒤에는 이 스크립트를 한 번 돌려 care.html 을 다시 만든다:
    python3 tools/build_care_html.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
html = (ROOT / "index.html").read_text(encoding="utf-8")
before = html


def swap(old: str, new: str) -> None:
    global html
    if old not in html:
        raise SystemExit(f"index.html 에서 찾지 못했어요: {old[:70]}")
    html = html.replace(old, new)


swap("<title>🏡 합동 비서실</title>", "<title>👶 우리 아이 육아</title>")
swap(
    '<meta name="description" content="아늑한 파스텔 사무실에서 8마리 동물 비서가 일하는 합동 비서실 웹앱 — 브리핑·가계부·투자·앱테크·육아·일정 리포트 보드" />',
    '<meta name="description" content="우리 아이 육아 — 이유식·분유 기록, 아기 수면, 제작 D-day, 첫째 아이 성장, 둘째 아이 검진·준비 체크리스트를 한 화면에" />',
)
swap('<link rel="manifest" href="manifest.json" />', '<link rel="manifest" href="care-manifest.json" />')
swap('<link rel="icon" href="assets/office-icon-180.png" type="image/png" />\n<link rel="icon" href="icon.svg" type="image/svg+xml" />', '<link rel="icon" href="assets/care-icon-180.png" type="image/png" />')
swap('<link rel="apple-touch-icon" href="assets/office-icon-180.png?v=8.0.0" />', '<link rel="apple-touch-icon" href="assets/care-icon-180.png?v=8.0.0" />')
swap('<meta name="apple-mobile-web-app-title" content="합동 비서실" />', '<meta name="apple-mobile-web-app-title" content="우리 아이 육아" />')
swap("<body>", '<body data-app-mode="care">')

banner = (
    "<!-- care.html — 배우자 전용 육아 앱 (v8.0)\n"
    "     tools/build_care_html.py 가 index.html 에서 만듭니다. 직접 고치면 다음 생성 때 덮어써요. -->\n"
)
if not html.startswith(banner):
    html = banner + html

if html == before:
    raise SystemExit("바꾼 내용이 없어요 — index.html 을 확인해 주세요.")

(ROOT / "care.html").write_text(html, encoding="utf-8")
print(f"care.html 생성 완료 ({len(html):,} bytes)")
