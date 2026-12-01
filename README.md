# 🏡 합동 비서실

아늑한 파스텔 사무실에서 8마리 동화책 동물 비서가 함께 일하는 **개인용 생활 대시보드**입니다.
브리핑 · 가계부 · 투자 · 앱테크 · 육아 · 일정 · 메모를 한 화면에서 보고, 필요하면 비서 캐릭터와 대화합니다.
빌드 도구 없이 `index.html` · `app.js` · `styles.css` 세 파일로 도는 정적 웹앱이고, GitHub Pages 로 배포합니다.

- 배포 주소(예): `https://<github-id>.github.io/secretariat-office/`
- 육아 전용 화면: `<같은 주소>/care.html`
- 데이터는 **이 브라우저(localStorage)** 에만 저장되고, 저장소에는 코드만 올라갑니다.

> **v8.0 보안 개편** — 코드·데모·문서에서 실명·지역·실제 기록 예시를 모두 일반 표기로 바꾸고,
> 검색엔진 수집을 막고(robots.txt · `noindex`), 피드 비밀 토큰과 선택적 앱 PIN 잠금을 넣었습니다.
> 자세한 내용은 아래 [🔒 v8.0 보안 개편](#-v80-보안-개편) 을 보세요.

---

## 📁 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 화면(마크업). 상단 탭바 · 오피스 · 보드 · 팝업 · 설정 모달 · 잠금 화면 |
| `care.html` | 육아 탭 하나만 보여 주는 배우자용 화면 — `tools/build_care_html.py` 가 `index.html` 에서 생성 |
| `app.js` | 앱 전체 동작(탭 · 렌더링 · 팝업 · 피드 동기화 · 제미나이 호출 · PIN 잠금) |
| `styles.css` | 파스텔 테마 스타일 |
| `sw.js` | 오프라인 캐시(서비스 워커). 앱 파일만 캐시하고 피드 JSON 은 캐시하지 않음 |
| `manifest.json` · `care-manifest.json` | 홈 화면 앱(PWA) 정보 |
| `demo-feed.json` · `demo-care-feed.json` | 화면 확인용 **가상** 피드 예시 |
| `robots.txt` | 검색엔진 수집 차단 |
| `tools/apps-script-Code.gs` | 구글 시트 ↔ 앱 피드용 Apps Script (GET 피드 · POST 공유 값 · 비밀 토큰) |
| `tools/build_care_html.py` | `index.html` → `care.html` 생성 |
| `tools/build_sprites*.py` | 캐릭터 스프라이트 생성 |

`index.html` 을 고친 뒤에는 항상 `python3 tools/build_care_html.py` 를 한 번 돌려 `care.html` 을 다시 만듭니다.

---

## 🔒 v8.0 보안 개편

### 1. 익명화
- 코드 · 주석 · 데모 JSON · README 에서 **실명·태명·지역·병원·결제 내역·여행지·계정명**을 모두 일반 표기로 바꿨습니다.
  (예: `OO시 OO구 OO동`, `편의점`, `산부인과`, `첫째 아이`, `둘째 아이`, `배우자`, `example-user`)
- 화면에 보이는 값은 **피드에서 내려온 그대로** 렌더링합니다. 즉 실제 시트에는 원래 쓰던 이름을 그대로 두어도 되고,
  공개 저장소의 코드에는 개인정보가 남지 않습니다.
- Google Sheet 스키마 호환을 위해 내부 키 이름(`dubokState`, `care_dubok`, `prepOverrides` 등)은 그대로 둡니다.
  화면 표시 문구만 일반 명칭을 씁니다.
- 과거 커밋 히스토리에도 이름이 남아 있어, v8.0 커밋에서 **히스토리를 새로 만들어(orphan) 덮어썼습니다.**

### 2. 검색엔진 차단
- `robots.txt` : `User-agent: *` / `Disallow: /`
- `index.html` · `care.html` 의 `<head>` : `<meta name="robots" content="noindex, nofollow, noarchive" />`
- 참고: GitHub Pages 는 공개 사이트라 **주소를 아는 사람은 여전히 열 수 있습니다.** 검색 노출만 막는 장치입니다.

### 3. 피드 비밀 토큰
- Apps Script 편집기에서 한 번 `setFeedToken('원하는-비밀문자열')` 을 실행하면 `doGet` · `doPost` 모두 토큰이 맞아야 응답합니다.
  (`setFeedToken('')` 로 끕니다. 토큰을 넣기 전에는 예전처럼 그대로 동작 — 무중단 전환)
- 앱에서는 ⚙️ 설정 → **피드 비밀 토큰** 에 같은 값을 넣습니다.
  - 피드 `GET` 요청 URL 에 `&token=...` 로 붙습니다.
  - 공유 값 `POST` 는 JSON body 의 `token` 과 URL 양쪽에 실립니다.
- 다른 기기로 링크를 보낼 때는 `care.html?feed=<피드주소>&token=<토큰>` 을 쓰면 됩니다.
  앱은 두 값을 저장한 뒤 `history.replaceState` 로 **주소창에서 즉시 지웁니다**(방문 기록·스크린샷에 남지 않게).

### 4. 앱 PIN 잠금 (선택 · 기본 OFF)
- ⚙️ 설정 → **앱 잠금** 에서 숫자 4자리를 정하면, 그 브라우저에서 앱을 열 때 잠금 화면이 먼저 뜹니다.
- PIN 은 **SHA-256 해시로만** `localStorage` 에 저장되고 서버로 보내지 않습니다.
- PIN 을 잊으면 해당 사이트의 저장 데이터를 지워 초기화합니다(피드 주소·설정도 함께 지워짐).

---

## 📡 데이터 피드 (구글 시트 → 앱)

구글 시트 `'시트1'`
- **A1** : 피드 JSON (아침 브리핑·가계부 스크립트가 채우는 자리)
- **B1** : 부부 공유 값 JSON (`careSharedState` — Apps Script 만 씀)

Apps Script 를 웹앱으로 배포한 주소를 ⚙️ 설정의 **비공개 JSON 피드 URL** 에 넣으면, 앱을 열 때마다 자동으로 받아옵니다.
A1 이 비어 있거나 CORS 문제가 있으면 조용히 실패하고 설정 화면에만 이유를 남깁니다.

### 피드 최상위 구조

```json
{
  "version": 5,
  "updatedAt": "2026-12-01T07:20:00+09:00",
  "yesterdaySummary": [ { "icon": "✅", "tone": "mint", "text": "어제 한 일 한 줄" } ],
  "officeBriefing": { "id": "2026-12-01", "items": ["오늘 꼭 챙길 일 1~3개"] },
  "kpis": { "brief": [...], "money": [...], "invest": [...], "earn": [...], "care": [...], "schedule": [...], "memo": [...] },
  "reports": [...],
  "moneyDetails": {...}, "investHistory": [...], "earnDetails": {...},
  "briefDetails": {...}, "careDetails": {...}, "scheduleDetails": {...}, "memoDetails": {...},
  "careSharedState": {...}
}
```

배너(`kpis`) 한 칸은 `{ "icon", "label", "value", "note", "tone", "popup", "extra" }` 이고
`tone` 은 `mint · peach · lav · sky · pink`, `popup` 은 아래 상세 팝업 이름입니다.

| 탭 | popup 값 | 팝업 내용 |
| --- | --- | --- |
| ☀️ 브리핑 | `brief_weather` · `brief_alerts` · `brief_news` | 날씨·미세먼지 / 확인 필요 알림(체크박스) / 실검·뉴스 링크 |
| 💳 가계부 | `money_month` · `money_cards` · `money_fixed` | 이번 달 추이 그래프 · 카드 실적·추천 · 출금 예정 |
| 📈 투자 | `invest_total` · `invest_base` · `invest_pension` | 총 투자현황 · 기본계좌 · 연금저축 |
| 🪙 앱테크 | `earn_npay` · `earn_entries` · `earn_routine` | 적립 내역 · 응모 현황(D-day) · 반복 루틴 결과 |
| 👶 육아 | `care_feeding` · `care_sleep` · `care_growth` · `care_dubok` | 이유식·분유 / 아기 수면 / 첫째 아이 성장 / 둘째 아이 |
| 📅 일정 | `schedule_upcoming` · `schedule_trips` · `schedule_duty` | 다가오는 일정 · 여행 목록→상세 · 이번 주 근무 |
| 📝 메모 | 없음(탭 전용 패널) | 확인 대기 · 맡겨 둔 루틴 · 빠른 메모 |

### 리포트

```json
{
  "cat": "money", "agent": "money", "title": "제목", "at": "2026-11-30T09:00",
  "tag": "주간 점검",
  "summary": ["한 줄", "두 줄"],
  "metrics": [ { "label": "항목", "value": "42건" } ],
  "body": "본문 — 파이프(|) 표를 쓰면 표로 그려집니다."
}
```

### 육아 상세 (`careDetails`)

```json
{
  "updatedAt": "2026-12-01 08:00 기준",
  "lastFeedAt": "2026-12-01T08:10:00+09:00",
  "lastFeedMealG": 180, "lastFeedMilkMl": 240, "lastFeedLabel": "오늘 이유식 180g · 분유 240ml",
  "targetBabyFoodG": 540, "targetFormulaMl": 480,
  "dailyFeeding": [ { "date": "11/30", "dow": "월", "morning": "180g (재료)", "lunch": "180g (재료)", "dinner": "180g (재료)", "mealTotalG": 540, "milkMl": 240, "milkCount": 1 } ],
  "prepSchedule": [ { "item": "이유식 밥", "cycle": "10일 주기", "nextDate": "2026-12-03 (목)", "dDay": "D-3", "note": "메모" } ],
  "growth": { "weight": "9.0kg", "height": "74cm", "meds": "영양제", "tips": "놀이 팁" },
  "dubok": { "baseDate": "2026-11-30", "baseWeeks": 20, "baseDays": 0, "dueDate": "2027-04-20",
             "nextCheckup": { "name": "정기 검진", "date": "2026-12-18", "memo": "오전 10시" } },
  "upcomingCareEvents": [ { "id": "e1", "date": "2026-12-02", "time": "09:00", "target": "둘째 아이", "title": "산전 검진", "place": "산부인과", "note": "오전 9시" } ]
}
```

- **둘째 아이 주수는 피드 값을 그대로 쓰지 않고** `baseDate` · `baseWeeks` · `baseDays` 를 기준으로 **오늘 날짜로 다시 계산**합니다.
  (날이 지나면 저절로 주수가 올라갑니다. 예정일은 `dueDate`.)
- **첫째 아이 성장 배너**는 생후 일수와 영유아 건강검진 1~8차 시기를 오늘 날짜로 다시 계산합니다.
  생년월일은 **피드의 `careDetails.growth.daysOld`(기준일의 생후 일수)에서 거꾸로 계산**하므로 코드에 생년월일이 없어도 실제 아이 기준으로 맞습니다.
  피드에 그 값이 없을 때만 `app.js` 의 `BABY1_BIRTH`(일반 예시값)를 씁니다.

### 부부 공유 값 (`careSharedState`, B1)

```json
{
  "version": 1, "updatedAt": 1764600000000, "savedAt": "2026-12-01T11:00:00.000Z",
  "prepOverrides": { "이유식 반찬": { "doneAt": "2026-11-29", "cycleDays": 15 } },
  "dubokState": {
    "items": [ { "id": "d0", "label": "준비물 항목", "done": false } ],
    "checkups": { "정기 검진": "2026-11-28" },
    "next": { "name": "정밀 초음파", "date": "2026-12-18", "memo": "오전 10시" },
    "feedings": [], "sleep": { "activeStart": "", "sessions": [] },
    "quickMemos": [], "memoTasks": [], "memoChecks": {}, "routineOverrides": {}
  }
}
```

- 두 폰이 `POST { action: 'updateCareState', careSharedState }` 로 B1 에 저장하고,
  피드로 돌아온 값이 **더 새로울 때만** 반영합니다(`updatedAt` 비교). 서버에서는 옛 값이 새 값을 덮지 않습니다.
- 육아 앱의 `지금 동기화`는 받아오기, 체크·추가·삭제는 올리기입니다.

---

## 🤖 Apps Script 배포

1. 시트 → 확장 프로그램 → **Apps Script**
2. `tools/apps-script-Code.gs` 내용을 붙여 넣고 저장(Ctrl+S)
3. **배포 → 배포 관리 → ✏️(수정) → 새 버전 → 배포** (주소를 그대로 유지)
   - 실행 계정: 나 · 액세스 권한: **모든 사용자**
4. (선택) 편집기에서 `setupCareCells()` 한 번 실행 → B1 준비
5. (선택) `setFeedToken('비밀문자열')` 실행 → 앱 ⚙️ 설정의 피드 비밀 토큰에도 같은 값 입력

> 비서실 웹앱의 ⚙️ 설정 값은 그 브라우저에만 저장되므로, 새 기기에서는 피드 URL·토큰을 다시 넣습니다.

---

## 📱 배우자용 육아 앱 (`care.html`)

- `index.html` 과 같은 `app.js` · `styles.css` 를 쓰고 `<body data-app-mode="care">` 만 다릅니다. 사양과 업데이트가 같습니다.
- 상단 탭바·오피스 채팅·전체 호출을 감추고 **우리 아이 육아** 한 화면만 보여 줍니다.
- 아이폰 사파리 **공유 → 홈 화면에 추가** 로 앱처럼 쓸 수 있습니다(`care-manifest.json`).
- ⚙️ 설정의 **배우자 육아 앱 링크 복사** 로 `care.html?feed=<피드주소>` (토큰이 있으면 `&token=`) 링크를 만들어 전달합니다.
  홈 화면 앱은 사파리와 저장 공간이 달라, 처음 한 번 `🔗 비서실 시트 연결하기` 배너에 링크를 붙여 넣으면 됩니다.

---

## 🐾 비서 8명

| 이름 | 담당 | 내부 ID |
| --- | --- | --- |
| 🐰 캘리 | 일정·메일 | `plan` |
| 🐻 보듬이 | 육아·가족 | `care` |
| 🦊 알뜰이 | 가계·카드 | `money` |
| 🐶 나들이 | 여행·맛집 | `travel` |
| 🐥 피붕이 | 앱테크 | `earn` |
| 🐱 택배냥 | 구매확정·리뷰 | `logi` |
| 🦉 탐정이 | 리서치·분석 | `analyst` |
| 🐧 펜구 | 문서·초안 | `writer` |

`@이름` 으로 한 명을, `📣 전체 호출` 로 전원을 부릅니다. 답변은 제미나이 API 키를 ⚙️ 에 넣어야 동작합니다.
(내부 ID 는 피드 호환을 위해 그대로 유지합니다.)

---

## 🚀 배포 방법

1. `main` 브랜치에 커밋 → `git push origin main`
2. GitHub 저장소 → Settings → Pages → **main / (root)** 저장
3. `https://<github-id>.github.io/secretariat-office/` 열기(휴대폰은 '홈 화면에 추가')
4. `sw.js` 의 `CACHE` 이름을 바꾸면 다음 방문 때 새 파일을 받습니다(v8.0 은 `secretariat-v54`).

---

## 🗂️ 버전 이력 (요약)

| 버전 | 내용 |
| --- | --- |
| v5.x | 5개 탭 구조 · 팝업 · 스와이프 · 서비스 워커 오프라인 캐시 |
| v6.0~6.3 | 육아/일정 탭 분리 · 손익 색 · 팝업 뒤로가기 · 브리핑 주제 강조 |
| v6.4~6.6 | 둘째 아이 배너·검진 팝업 · 이유식 시각/양 표기 · 제작 갱신 버튼 · 단백질 추천 |
| v7.0~7.2 | 배우자용 육아 앱 · 부부 양방향 동기화 · 가계부 개편 · 홈 화면 연결 배너 |
| v7.3~7.5 | 오피스 체크사항 · 투자 손익률 · 아기 수면 배너 · 오늘·내일 육아 일정 |
| v7.6~7.7 | 수면 기록 수정·삭제 · 영유아 검진 시기표 · 이유식·분유 직접 추가 |
| v7.8~7.9 | 메모 탭 대개편(3배너 필터 · 빠른 메모 · 맡겨 둔 루틴 · 부부 동기화) |
| **v8.0** | **보안 개편 — 익명화 · 검색엔진 차단 · 피드 비밀 토큰 · 선택적 앱 PIN 잠금 · 히스토리 초기화** |

---

## 🧪 화면 확인(로컬)

```bash
python3 -m http.server 8000      # 저장소 루트에서
# http://localhost:8000/index.html
# ⚙️ → 비공개 JSON 피드 URL 에 demo-feed.json (또는 demo-care-feed.json) 주소를 넣고 '지금 동기화'
```

`demo-feed.json` · `demo-care-feed.json` 은 모두 **가상의 예시**입니다. 실제 기록은 피드로만 들어옵니다.
