/* 합동 비서실 — 오프라인 캐시 (버전 올릴 때 CACHE 이름을 바꿔 주세요)
   v13: 비서 8명 이름 교체 (캘리·보듬이·알뜰이·나들이·피붕이·택배냥·탐정이·펜구)
   v14: 페이지 열 때 피드 자동 동기화 + 같은 리포트의 내용 변경 반영
   v15: 앱 파일만 캐시 — 피드 JSON 같은 데이터는 절대 캐시하지 않음(항상 새로 받기)
   v16: 자동 동기화가 실패하면 설정 화면에 이유를 남김
   v17: 📈 투자 탭 추가 — 계좌별 총액·손익 현황 카드 + 모바일 탭바 여백 축소 (v18)
   v19: 💳 가계부 배너 클릭 → 카드 한도·분야별 지출·출금 예정 팝업 3종 (app.js 5.6)
   v20: 📈 투자 배너 클릭 → 원금·총액 추이 그래프 팝업 3종 (app.js 5.9)
   v21: 투자 추이 그래프 X축 날짜 눈금을 균등 간격으로 (app.js 5.9.1)
   v22: 🪙 앱테크 배너 클릭 → 네이버페이 적립 · 응모 현황 · 피붕이 루틴 팝업 3종 (app.js 5.3)
   v24: 앱테크 팝업 한국어 줄바꿈·경품 번호 표기 다듬음
   v25: 빈 팝업 안내문도 단어 중간에서 끊기지 않게
   v26: ☀️ 브리핑 배너 클릭 → 날씨·미세먼지 · 확인 필요(체크박스) · 실검·뉴스 팝업 3종 (app.js 5.4)
   v27: 브리핑 확인 카드의 체크 버튼을 알약형으로 다듬음
   v28: 실검 카드의 '실시간' 배지가 한 글자씩 쪼개지던 것 수정
   v29: 👆 좌우 스와이프로 세션(탭) 전환 (app.js 5.5)
   v30: 🔗 실검·뉴스 팝업 항목을 눌러 원문·검색으로 새 탭 열기 (app.js 5.6)
   v31: 실검·뉴스 카드의 ↗·검색 표시를 작은 알약형 칩으로 다듬어 탭할 곳이 한눈에 보이게
   v32: 👶 육아 · 📅 일정 탭 분리 · 육아 인라인 일주일 이유식 표 · 육아/일정 상세 팝업 (app.js 6.0)
   v33: v6.1 QA — 리포트 파이프(|) 표 렌더링 · 📝 메모 탭 방향 · 탭 오른쪽 페이드 힌트 · 비서진 카드 정렬 (app.js 6.1)
   v34: v6.2 — 리포트 본문·표·요약·배너·투자 추이 팝업의 손익에 색 (오르면 빨강 · 내리면 파랑) (app.js 6.2, styles.css 6.2)
   v35: v6.3 — 팝업 뒤로가기(popstate)·바탕 스크롤 잠금·오피스 채팅 최하단·브리핑 리포트 주제 강조·이유식 재료 강조 (app.js 6.3, styles.css 6.3)
   v36: v6.4 — 👶 육아 네 번째 배너 🍼 둘째 아이(임신 주수·D-day 자동 계산) · 산전 검사 가이드 · 둘째 준비 체크리스트 · 4배너 2×2 그리드 (app.js 6.4, styles.css 6.4)
   v37: v6.5 — 🥣 육아 이유식 배너를 '오늘 18시 24분' 시각 표기로 · 아래 줄은 먹은 양만(재료 제외) (app.js 6.5, styles.css 6.5)
   v38: v6.6 — 🗓️ 제작 D-day 항목별 '오늘 제작 완료(갱신)' 버튼 · 🥣 다음 이유식 단백질 추천(소고기·버섯·생선·닭고기) (app.js 6.6, styles.css 6.6)
   v39: v7.0 — 📱 배우자 전용 육아 앱 care.html · care-manifest.json 프리캐시 · 🔄 부부 양방향 동기화 (app.js 7.0, styles.css 7.0)
   v40: v7.1 — 💳 가계부 탭 개편 — 페이스 배지 · 최근 지출 내역 카드 · 이번 달 지출 추이 그래프 · 지금 추천 카드 (app.js 7.1, styles.css 7.1)
   v41: v7.1 QA — 배너 아이콘 라벨 매칭(normalizeKpis 포함) · 육아 앱 아이콘 교체 · 설정/복사 버튼 숨김 · asset 쿼리 7.1.3 (app.js 7.1.3, styles.css 7.1.3)
   v42: v7.2 — care-manifest.json start_url 제거(?feed= 주소가 홈 화면 아이콘에 남게) · 육아 앱 첫 연결 배너(🔗 비서실 시트 연결하기) (app.js 7.2, styles.css 7.2)
   v43: v7.3 — 📋 오피스 채팅에 캘리의 '오늘 밤 체크사항'(피드 officeBriefing) · 📈 투자 일자별 손익 옆 손익률(%) (app.js 7.3, styles.css 7.3)
   v44: v7.4 — 🥣 육아 첫 배너 마지막 식사 경과('5시간 36분 전' 1분마다) · 😴 두 번째 배너 아기 수면(잠들었어요/일어났어요·기록·부부 동기화) (app.js 7.4, styles.css 7.4)
   v47: v7.7 — 🥣 이유식·분유 팝업 '+ 이유식·분유 직접 추가'(오늘/어제·시각·이유식 180g/분유 240ml·끼니·재료 칩)
        · 직접 추가한 기록 ✏️ 수정 · 🗑 삭제 · 부부 동기화(feedings) · 배너 경과시간·오늘 합계 합산 (app.js 7.7, styles.css 7.7)
   v48: v7.7 QA — 직접 추가 기록 중복 검사 수정(같은 끼니 같은 양이면 건너뛰던 것) · 앱 아이콘 office-icon 프리캐시 (app.js 7.7, styles.css 7.7)
   v49: v7.7 QA — 같은 끼니에 여러 번 적은 기록을 양은 더하고 재료는 모아 한 칸으로 · asset 7.7.1
   v50: v7.7 — 육아 앱 푸터 버전(CARE_APP_VERSION) 7.7 · asset 7.7.2
   v51: v7.8 — 😴 수면 배너 글씨 위계(기상 후·최근 기상·밤잠/낮잠·오늘 총 수면) · '낮잠기록 · 부부 동기화' 줄 삭제
        · 📝 메모 탭 대개편(3배너 필터 · 한 줄 빠른 메모 · 확인 대기 체크박스 · 맡겨 둔 루틴 카드) (app.js 7.8, styles.css 7.8)
   v52: v7.9 — 📝 메모 탭 배너 전환(선택한 1구역만 · 보는 중 배지 · 빠른 메모 입력 바·리포트는 늘 표시)
        · 🔁 맡겨 둔 루틴 일시중지/재개·삭제·되살리기 · 삭제된 루틴 접이식 · 루틴 상태 부부 동기화(routineOverrides) (app.js 7.9, styles.css 7.9)
   v53: v7.9 QA — 루틴 배너 부제를 '일시중지 N건' 한 줄로 (asset 7.9.1)
   v54: v8.0 — 🔒 보안 개편 · 실명·지역·예시 익명화 · robots.txt+noindex · 피드 비밀 토큰 · 선택적 앱 PIN 잠금
        (app.js 8.0.0, styles.css 8.0.0)
   (index/styles/app 을 고치면 이 파일도 한 줄 바꿔 캐시를 새로 받게 합니다) */
const CACHE = 'secretariat-v55';
const SPRITES = [
  './assets/sprites/plan.png', './assets/sprites/care.png', './assets/sprites/money.png',
  './assets/sprites/travel.png', './assets/sprites/earn.png', './assets/sprites/logi.png',
  './assets/sprites/analyst.png', './assets/sprites/writer.png'
];
const ASSETS = ['./', './index.html', './care.html', './styles.css', './app.js', './manifest.json', './care-manifest.json', './icon.svg', './assets/care-icon-180.png', './assets/office-icon-180.png', './assets/office-icon-512.png', ...SPRITES];
const ROOT = new URL('./', self.location).pathname; // 예: /secretariat-office/
const STATIC_FILES = ['', 'index.html', 'care.html', 'styles.css', 'app.js', 'manifest.json', 'care-manifest.json', 'icon.svg'];

// 앱 화면을 그리는 정적 파일만 캐시 대상으로 삼는다.
// 피드 JSON·내보내기 파일처럼 내용이 바뀌는 데이터는 캐시에 넣지 않는다.
function isStaticAsset(url) {
  if (url.origin !== self.location.origin) return false;
  if (!url.pathname.startsWith(ROOT)) return false;
  const rel = url.pathname.slice(ROOT.length);
  if (STATIC_FILES.includes(rel)) return true;
  return rel.startsWith('assets/');
}

self.addEventListener('install', (event) => {
  // cache: 'reload' 로 받아 GitHub Pages 의 10분 HTTP 캐시에 걸리지 않게 한다
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res && res.ok) await cache.put(url, res);
      } catch (e) { /* 개별 실패는 건너뜀 */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 피드·제미나이 API 등은 그대로 네트워크로
  if (!isStaticAsset(url)) return; // 데이터 파일은 캐시에 손대지 않고 늘 네트워크에서 받는다

  if (req.mode === 'navigate' || url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match(url.pathname.endsWith('care.html') ? './care.html' : './index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }))
  );
});
