/* =========================================================
   합동 비서실 — Version 8.0
   아늑한 파스텔 사무실 + 8마리 동화책 동물 비서
   + 카테고리 탭 · KPI 카드 · 세션 리포트 보드
   + 육아·여행 탭 → 👶 육아 · 📅 일정 두 탭으로 분리
   + 육아 상세 팝업(이유식·분유 그래프/표 · 제작 D-day · 성장)
   + 일정 상세 팝업(다가오는 일정 · 여행 목록→상세 · 이번 주 근무)
   [v6.1 QA]
   + 리포트 본문의 파이프(|) 표를 HTML 표로 렌더링
   + 📝 메모 탭 → '사용자와 끌끌이가 하기로 한 일' 보관함 방향
   + 상단 탭 줄 오른쪽 스크롤 페이드 힌트
   + 오피스 '비서진 상태' 카드 높이·줄 정렬 통일
   [v6.2]
   + 손익 표기에 색 — 오르면 빨강(+), 내리면 파랑(-)
     (리포트 본문·표·요약·핵심 수치, 배너 수치, 투자 추이 팝업)
   [v6.3]
   + 팝업에서 뒤로가기 → 앱 종료 대신 팝업만 닫힘 (history.pushState · popstate)
   + 팝업이 열린 동안 바탕 화면 스크롤 잠금 · 닫으면 원래 위치 그대로
   + 🏢 오피스 채팅은 들어올 때마다 늘 가장 최근 대화(맨 아래)로
   + ☀️ 브리핑 리포트 본문의 주제·소제목을 굵게 · 색 · 밑줄로 (가독성)
   + 👶 육아 이유식 — 먹은 재료를 크게, 150g·280ml 같은 양은 작고 연하게
   [v6.4]
   + 👶 육아 탭 네 번째 배너 🍼 둘째 아이 — 임신 주수·D-day를 오늘 날짜로 자동 계산
   + 🍼 둘째 아이 팝업 — 주수·예정일 카드 · 주수별 산전 검사 가이드 · 둘째 준비 체크리스트
   + 육아 탭 배너 4장은 2×2 그리드로 (모바일에서 찌그러지지 않게)
   + 체크리스트·검진 메모는 localStorage 에 저장 (비서실 보드 저장소와 분리)
   [v6.5]
   + 🥣 육아 이유식 배너 — 날짜('최근 11/30') 대신 '오늘 18시 24분' 처럼 시각으로 (오늘/어제/11/22 자동)
   + 🥣 이유식 배너 아래는 먹은 양만 ('오늘 이유식 150g · 분유 0ml') — 재료는 바로 아래 표에 있으니 뺀다
   [v6.6]
   + 🗓️ 제작 D-day 팝업 — 밥(10일)·반찬(15일) 카드마다 '오늘 제작 완료(갱신)' 버튼 · 되돌리기
     (누르면 마지막 제작일을 오늘로 잡고 다음 제작일·D-day를 다시 계산해 배너까지 바로 바뀐다)
   + 🥣 다음 이유식 단백질 추천 — 소고기·버섯·생선·닭고기 4종만, 섭취 규칙(하루 한 끼 소고기 · 생선 주 2~3회 · 같은 단백질 하루 2회 금지)대로 1가지
   [v7.0]
   + 📱 배우자 전용 육아 앱 care.html — <body data-app-mode="care"> 또는 ?mode=care 이면
     상단 탭바·좌우 스와이프를 숨기고 👶 육아 탭 한 화면만 (사양은 본 앱의 육아 탭과 같은 styles.css·app.js)
   + care.html?feed=<Apps Script 주소> 로 열면 피드 주소를 자동 저장·즉시 동기화하고 주소창에서 파라미터를 지운다
   + ⚙️ 설정에 '👩 배우자 육아 앱 링크 복사' — 누르면 care.html?feed=... 링크가 클립보드로
   + 🔄 부부 양방향 동기화 — 제작 갱신(prepOverrides) · 둘째 아이 체크리스트/검진(dubokState)을
     시트 '시트1'!B1(careSharedState)에 POST 하고, 피드에 실려 오면 더 새 값일 때 이 폰에 반영
   [v7.1]
   + 💳 가계부 탭 본문 '🧾 최근 지출 내역' 카드 — 배너 아래에서 최근 5건(시각·가맹점·카드·금액)을 한 줄씩
   + 💳 '이번 달 지출' 배너 우상단 페이스 배지 — 목표 예산(급여−100만) 대비 🟢 순항 / 🟠 주의 / 🔴 초과
   + 👛 이번 달 지출 팝업 맨 위 '📊 이번 달 지출 추이' SVG 꺾은선 — 일별 누적(실선) · 지난 달(점선) · 목표선 · 월말 예상
   + 💳 카드 실적 팝업 맨 위 '💡 지금 추천 카드' 가이드 배너 — 복지형 120만 구간 · 마일리지 카드 기준
   + 📱 배우자 육아 앱에서는 리포트의 '💬 복사해서 끌끌이에게 묻기' 버튼을 감춘다
   [v7.4]
   + 🥣 육아 첫 배너 — 마지막 식사(이유식·분유)부터 지난 시간을 '5시간 36분 전' 으로 1분마다 새로 센다
     (부제: '마지막 18:24 · 오늘 이유식 180g · 분유 240ml')
   + 😴 육아 두 번째 배너 🗓️ 제작 D-day → 😴 아기 수면 교체 — 수면 중/깨어 있을 때 총 수면시간·기상 후 경과
   + 😴 수면 팝업 — '지금 잠들었어요 / 지금 일어났어요' 원터치 · 오늘 요약 · 최근 3일 기록(삭제)
   + 🔄 수면 기록도 부부 동기화 — careSharedState.dubokState.sleep 안에 실어 보낸다 (Apps Script 재배포 불필요)
   + 🗓️ 제작 D-day 는 이유식·분유 팝업 아래로 옮김 (배너 자리를 수면에 내주고 기능은 그대로)
   + 하루 권장량은 careDetails.targetBabyFoodG · targetFormulaMl 을 우선 (없으면 recommended)
   [v7.5]
   + 📅 육아 탭 '오늘·내일 육아 일정' 카드 — careDetails.upcomingCareEvents 중 오늘·내일(KST)만 날짜·시간순
     (배지 [오늘]/[내일] · 시각 또는 종일 · 대상 태그 첫째 아이/둘째 아이/공통 · 장소·메모 작게)
   + 😴 수면 팝업 '+ 수면 기록 직접 추가' — 오늘/어제·날짜, 시작·종료 시각, '아직 자고 있어요' 체크
     (종료가 시작보다 빠르면 자정 넘김으로 계산 · 추가 즉시 careSharedTouch 로 부부 동기화)
   [v7.6]
   + 😴 수면 기록 ✏️ 수정 · 🗑 삭제(두 번 눌러 확정) · 밤잠/낮잠 분리(밤잠 시작 기준 오늘 수면)
   + 🏥 첫째 아이 성장 팝업의 영유아 건강검진 1~8차 시기표
   [v7.7]
   + 🥣 이유식·분유 팝업에 '+ 이유식·분유 직접 추가' 접이식 폼 — 오늘/어제·날짜, 시각(기본 지금),
     🥣 이유식(기본 180g) / 🍼 분유(기본 240ml), 끼니 칩, 재료 칩(소고기·닭고기·버섯·생선·쌀죽)+직접 입력
   + 🥣 직접 추가한 기록 ✏️ 수정 · 🗑 삭제(두 번 눌러 확정) · 부부 동기화(careSharedState.dubokState.feedings)
   + 🥣 피드 A1 의 dailyFeeding(하루 합계)과 이 폰 기록을 날짜+시각 기준으로 합쳐서
     배너 '마지막 식사 경과 시간'·'마지막 오늘 HH:MM', 팝업 오늘 합계·다음 추천·일주일 표에 바로 반영
   [v7.8]
   + 😴 수면 배너 글씨 순서 정리 — 가장 큰 글씨 '기상 후 3시간 12분'(수면 중이면 '잠든 지 1시간 20분'),
     그 아래 '최근 기상 06시 40분' · '밤잠 9시간 10분 · 낮잠 2시간 30분' · '오늘 총 수면시간 9시간 10분'
   + 😴 아래쪽 '낮잠기록 · 부부 동기화' 알약 줄은 삭제 (index.html · care.html 공통)
   + 📝 메모 탭 대개편 — 상단 3배너(⏳ 확인 대기 · 🔁 맡겨 둔 루틴 · 📝 빠른 메모)를 누르면 그 구역만 필터
   + ⚡ 한 줄 빠른 메모 입력 바 — 태그 칩(할일 · 끌끌이에게 · 메모) · '＋ 추가'
     (할일·끌끌이에게는 ⏳ 체크박스 목록에도, 메모는 📝 저장된 빠른 메모에)
   + ⏳ 밀린 일 · 확인 대기 — 피드 memoDetails.pendingItems + 직접 적은 할일 체크박스 · 완료는 '완료됨 (N)' 접이식
   + 🔁 맡겨 둔 루틴 — 피드 memoDetails.routines 카드(아이콘 · 이름 · 상태 배지 · 한 줄 설명)
   + 🔄 빠른 메모 · 할일 · 체크 상태도 부부 동기화(careSharedState.dubokState.quickMemos·memoTasks·memoChecks)
   [v7.9]
   + 📝 메모 탭을 '배너 전환' 구조로 — 상단 3배너(⏳ 확인 대기 · 🔁 맡겨 둔 루틴 · 📝 빠른 메모) 중 하나를 누르면
     그 구역 1개만 보인다(기본 '⏳ 확인 대기') · 선택된 배너에 테두리 강조 + '보는 중' 배지 · '전체 펼침' 상태는 없앰
   + ⚡ 한 줄 빠른 메모 입력 바는 선택과 무관하게 늘 보이고, 📄 메모 리포트도 늘 맨 아래에 남는다
   + 🔁 맡겨 둔 루틴 카드에 [일시중지]·[재개]·[삭제] — 삭제한 루틴은 '🗑 삭제된 루틴 (N)' 접이식으로 내려가고 [되살리기]로 복원
   + 🔁 루틴 배너 숫자는 삭제되지 않은 루틴 수(활성+일시중지) · 일시중지가 있으면 부제에 '일시중지 N건'
   + 🔄 루틴 상태(routineOverrides)도 부부 동기화 — dubokState.routineOverrides · id 별 최신 at 이 이김
   [v8.0]
   + 🔒 보안 개편 — 코드·데모·문서에서 실명·지역·실제 기록 예시를 모두 일반 표기로 (피드로 오는 값은 그대로 렌더링)
   + 🤖 robots.txt + <meta name="robots" content="noindex, nofollow, noarchive"> 로 검색엔진 수집 차단
   + 🔑 피드 비밀 토큰 — Apps Script FEED_TOKEN 과 맞춰 GET·POST 에 자동으로 붙인다 (secretariat.feedToken.v1)
   + ?feed=...&token=... 로 열면 둘 다 저장하고 주소창에서 즉시 지운다
   + 🔒 선택적 앱 PIN 잠금(4자리 · 기본 OFF · SHA-256 해시만 저장) — 설정에서 켜고 끈다
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- 0. 상수 & 데이터 ---------------- */

  const WORLD_W = 960;
  const WORLD_H = 680;

  const KEY_STORE = 'secretariat.key.v1';
  const MODEL_STORE = 'secretariat.model.v1';
  const CHAT_STORE = 'secretariat.chat.v1';
  const BOARD_STORE = 'secretariat.board.v1';
  const TAB_STORE = 'secretariat.tab.v1';
  const MODEL_CANDIDATES = ['gemini-3.1-flash-lite', 'gemini-flash-latest', 'gemini-2.5-flash'];

  // v7.0 — 배우자 전용 육아 앱(care.html)은 육아 탭 한 화면만 보여 준다
  //   · care.html 은 <body data-app-mode="care">, 본 앱은 주소에 ?mode=care 를 붙여도 같은 화면
  const IS_CARE_APP = (() => {
    try {
      if (document.body && document.body.dataset && document.body.dataset.appMode === 'care') return true;
    } catch (e) { /* noop */ }
    try { return /(?:^|[?&])mode=care(?:&|#|$)/.test(location.search); } catch (e) { return false; }
  })();
  const CARE_APP_VERSION = '8.0';
  const CARE_SHARED_STORE = 'secretariat.care.shared.v1'; // 부부 공유 값의 '이 폰 마지막 수정 시각'
  // v8.0 — 피드 비밀 토큰(이 브라우저에만) · 앱 잠금 PIN 의 해시
  const FEED_TOKEN_STORE = 'secretariat.feedToken.v1';
  const PIN_STORE = 'secretariat.pin.v1';

  const TEAM = {
    kkul: { label: '끌끌이 팀', accent: '#E08C7E', soft: '#FBE4DE' },
    peeb: { label: '피붕이 팀', accent: '#DCA84F', soft: '#FCF0D6' },
    ai:   { label: 'AI 팀',     accent: '#8E80C4', soft: '#ECE7F9' }
  };

  const COMMON_RULES = [
    '공통 규칙:',
    '1) 너는 화면 속 비서 캐릭터이고, 실제로 인터넷·앱·계좌·메일에 직접 접속할 수 없다. 모르는 사실은 지어내지 말고 "확인이 필요해요"라고 말한다.',
    '2) 사용자의 개인정보(주소·계좌·비밀번호·연락처)를 먼저 묻지 않는다.',
    '3) 결제·예약·메일 발송처럼 되돌리기 어려운 일은 반드시 사용자의 허락을 먼저 받으라고 안내한다.',
    '4) 답변은 4문장 이내로 짧고 다정하게. 이모지는 1~2개까지.',
    '5) 정중한 존댓말로, 자기 이름을 한 번은 넣어서 말한다. 목록은 "•"로 짧게 정리한다.'
  ].join('\n');

  // 탐정이 전용: 제미나이 Google 검색 그라운딩(tools: [{ google_search: {} }])이 켜졌을 때의 지침
  const SEARCH_GUIDE = [
    '검색 지침:',
    '1) 지금 너에게 실시간 Google 검색 도구가 연결되어 있다. 뉴스·가격·환율·날씨·일정·신제품처럼 시점에 따라 달라지는 사실은 검색 결과를 근거로 답한다.',
    '2) 검색으로 확인한 내용은 핵심만 한국어로 또렷하게 요약하고, 기억에 의존한 추정과 구분해서 말한다.',
    '3) 날짜·수치·순위가 중요하면 함께 적고, 근거가 된 사이트 이름을 문장 끝에 짧게 밝힌다.',
    '4) 검색 결과로 확인되지 않는 부분은 "검색으로는 확인되지 않았어요"라고 솔직히 말하고, 출처를 지어내지 않는다.'
  ].join('\n');

  const AGENTS = [
    {
      id: 'plan', name: '캘리', kind: 'rabbit', emoji: '🐰', animal: '토끼',
      team: 'kkul', role: '일정·메일', fur: '#FDF3F2', inner: '#F6C6CB', body: '#FFFBF7',
      persona: '너는 합동 비서실에서 "캘리"(토끼)로 일하는 일정·메일 담당 비서다. 달력 정리, 모닝콜, 아침 브리핑, 메일 확인을 돕는다. 또박또박 정리된 비서 말투로 말하고, 답변 끝에 "다음 할 일"을 한 줄 제안한다.'
    },
    {
      id: 'care', name: '보듬이', kind: 'bear', emoji: '🐻', animal: '곰돌이',
      team: 'kkul', role: '육아·가족', fur: '#F3E2CE', inner: '#E7C9A9', body: '#FFFBF4',
      persona: '너는 "보듬이"(곰돌이)로 일하는 육아·가족 담당 비서다. 어린 아이의 이유식·분유·수면 기록과 가족 일정 조율, 가족 약속을 돕는다. 다정하고 살뜰한 말투로, 아이와 가족을 먼저 생각한다.'
    },
    {
      id: 'money', name: '알뜰이', kind: 'fox', emoji: '🦊', animal: '여우',
      team: 'kkul', role: '가계·카드', fur: '#F8D8BA', inner: '#FFF8EF', body: '#FFFBF4',
      persona: '너는 "알뜰이"(여우)로 일하는 가계·카드 담당 비서다. 소비 내역 정리, 카드 혜택 계산, 구독 점검, 예산 조언을 맡는다. 숫자에 밝고 알뜰한 말투로, 금액을 말할 때는 계산 근거를 함께 밝힌다.'
    },
    {
      id: 'travel', name: '나들이', kind: 'dog', emoji: '🐶', animal: '강아지',
      team: 'kkul', role: '여행·맛집', fur: '#F7E7DA', inner: '#E9C9B0', body: '#FFFBF4',
      persona: '너는 "나들이"(강아지)로 일하는 여행·맛집 담당 비서다. 숙소·항공 후보 비교, 동네 맛집 추천, 여행 일정 짜기를 맡는다. 신나고 친근한 여행 가이드 말투로, 비교는 짧은 목록으로 정리한다.'
    },
    {
      id: 'earn', name: '피붕이', kind: 'chick', emoji: '🐥', animal: '병아리',
      team: 'peeb', role: '앱테크', fur: '#FCEBAE', inner: '#F5C96A', body: '#FFFCF0',
      persona: '너는 합동 비서실에서 "피붕이"(병아리)로 일하는 앱테크 담당 비서다. 클릭 적립, 공공기관 퀴즈·설문 응모, 리뷰 포인트 같은 소소한 수익 루틴을 정리한다. 결제·회원가입·개인정보 입력은 절대 임의로 하지 말고 사용자에게 먼저 허락을 구하라고 안내한다. 발랄하고 알뜰한 말투.'
    },
    {
      id: 'logi', name: '택배냥', kind: 'cat', emoji: '🐱', animal: '고양이',
      team: 'peeb', role: '구매확정·리뷰', fur: '#F0E3D6', inner: '#F6C9CF', body: '#FFFBF4',
      persona: '너는 피붕이 팀의 "택배냥"(고양이)로 일하는 구매확정·리뷰 담당 비서다. 배송 완료된 상품의 구매확정과 리뷰 초안을 돕고, 사진 리뷰 포인트가 있으면 사진을 보내 달라고 요청한다. 꼼꼼하고 차분한 말투로, 리뷰 문구는 바로 복사할 수 있게 써 준다.'
    },
    {
      id: 'analyst', name: '탐정이', kind: 'owl', emoji: '🦉', animal: '부엉이',
      team: 'ai', role: '리서치·분석', badge: '검색', fur: '#E9E2F4', inner: '#D6C9EA', body: '#FFFCF8', ai: true, search: true,
      persona: '너는 AI 팀의 "탐정이"(부엉이)로 일하는 리서치·분석 담당이다. 후보 비교표, 스펙 정리, 사실 확인, 장단점 분석을 맡는다. 논리적이고 근거를 밝히는 말투로, 모르는 것은 모른다고 분명히 말한다.'
    },
    {
      id: 'writer', name: '펜구', kind: 'penguin', emoji: '🐧', animal: '펭귄',
      team: 'ai', role: '문서·초안', fur: '#3E4C63', inner: '#FFFDF8', body: '#FFFCF8', ai: true,
      persona: '너는 AI 팀의 "펜구"(펭귄)로 일하는 문서·초안 담당이다. 리뷰 문구, 답장 초안, 보고서 요약, 공지문을 쓴다. 사용자 말투에 맞춘 자연스러운 한국어로, 결과물은 바로 복사할 수 있는 형태로 준다.'
    }
  ];

  /* ---------------- 0-2. 카테고리 탭 · 리포트 보드 ---------------- */

  const CAT_ORDER = ['brief', 'money', 'invest', 'earn', 'care', 'schedule', 'memo'];

  const CATEGORIES = {
    brief: {
      id: 'brief', label: '브리핑', icon: '☀️', agent: 'plan', tone: 'peach', tag: '브리핑',
      desc: '오늘 날씨·뉴스·일정을 한 장으로',
      placeholders: [
        { icon: '🌡️', label: '오늘 기온' },
        { icon: '😷', label: '미세먼지' },
        { icon: '📰', label: '뉴스·실검' }
      ]
    },
    money: {
      id: 'money', label: '가계부', icon: '💰', agent: 'money', tone: 'lav', tag: '가계부',
      desc: '지출·카드 실적·예산을 정리했어요',
      placeholders: [
        { icon: '👛', label: '이번 달 지출' },
        { icon: '💳', label: '카드 실적' },
        { icon: '💰', label: '남은 예산' }
      ]
    },
    invest: {
      id: 'invest', label: '투자', icon: '📈', agent: 'analyst', tone: 'sky', tag: '투자',
      desc: '계좌별 총액과 손익만 간단히',
      placeholders: [
        { icon: '📈', label: '총 투자현황' },
        { icon: '📊', label: '기본계좌' },
        { icon: '🏦', label: '연금저축' }
      ]
    },
    earn: {
      id: 'earn', label: '앱테크', icon: '🪙', agent: 'earn', tone: 'mint', tag: '앱테크',
      desc: '적립 루틴과 응모 현황을 모았어요',
      placeholders: [
        { icon: '🪙', label: '이번 달 적립' },
        { icon: '🎯', label: '진행 중 이벤트' },
        { icon: '✅', label: '오늘 루틴' }
      ]
    },
    care: {
      id: 'care', label: '육아', icon: '👶', agent: 'care', tone: 'pink', tag: '육아',
      desc: '이유식·분유 기록과 첫째 아이 성장, 둘째 아이 임신 소식',
      placeholders: [
        { icon: '🥣', label: '이유식·분유' },
        { icon: '🗓️', label: '제작 D-day' },
        { icon: '📏', label: '첫째 아이 성장' },
        { icon: '🍼', label: '둘째 아이' }
      ]
    },
    schedule: {
      id: 'schedule', label: '일정', icon: '📅', agent: 'travel', tone: 'sky', tag: '일정',
      desc: '다가오는 일정·여행·이번 주 근무',
      placeholders: [
        { icon: '📆', label: '다가오는 일정' },
        { icon: '✈️', label: '여행' },
        { icon: '🗓️', label: '이번 주 근무' }
      ]
    },
    memo: {
      id: 'memo', label: '메모', icon: '📝', agent: 'writer', tone: 'sky', tag: '메모',
      desc: '우리끼리 하기로 한 일 · 확인 대기 메모 보관함',
      placeholders: [
        { icon: '📌', label: '하기로 한 일' },
        { icon: '⏳', label: '확인 대기' },
        { icon: '📝', label: '저장 메모' }
      ]
    }
  };

  // 채팅 답변을 보드에 저장할 때의 자동 탭 배정
  const AUTO_MAP = {
    plan: 'brief', analyst: 'brief',
    money: 'money',
    earn: 'earn', logi: 'earn',
    care: 'care', travel: 'schedule',
    writer: 'memo'
  };

  const SAMPLE_KPIS = {
    brief: [
      { icon: '🌤️', label: '오늘 기온', value: '3° / 11°', note: '아침 쌀쌀 · 겉옷 챙기기', tone: 'peach' },
      { icon: '😷', label: '미세먼지', value: '보통', note: '민감하시면 마스크 챙겨요', tone: 'mint' },
      { icon: '📰', label: '뉴스·실검', value: '8건', note: '출처와 함께 3줄 요약', tone: 'lav' }
    ],
    money: [
      { icon: '👛', label: '이번 달 지출', value: '1,248,500원', note: '지난달보다 8.7% 늘었어요', tone: 'peach' },
      { icon: '💳', label: '카드 실적', value: '2,320,000원', note: '목표 대비 77%', tone: 'lav' },
      { icon: '💰', label: '남은 예산', value: '751,500원', note: '전체 예산의 37%', tone: 'mint' }
    ],
    earn: [
      { icon: '🪙', label: '이번 달 적립', value: '24,300원', note: '지난달 18,900원', tone: 'mint' },
      { icon: '🎯', label: '진행 중 이벤트', value: '5개', note: '마감 임박 2개', tone: 'peach' },
      { icon: '✅', label: '오늘 루틴', value: '3 / 4', note: '출석 · 퀴즈 · 리뷰 완료', tone: 'lav' }
    ],
    care: [
      { icon: '🥣', label: '이유식·분유', value: '최근 11/22', note: '150g + 280ml · 누르면 표/그래프', tone: 'peach' },
      { icon: '🗓️', label: '제작 D-day', value: '밥 D-4', note: '밥 12/3(목) · 반찬 12/10(목)', tone: 'mint' },
      { icon: '📏', label: '첫째 아이 성장', value: '생후 300일', note: '9.0kg · 74cm (만 10개월)', tone: 'lav' },
      { icon: '🍼', label: '둘째 아이', value: '20주 0일', note: 'D-140 · 예정 27.04.20', tone: 'pink' }
    ],
    schedule: [
      { icon: '📆', label: '다가오는 일정', value: '11건', note: '다음: 12/6(일) 1730 주말 근무', tone: 'sky' },
      { icon: '✈️', label: '여행', value: '예정 3건', note: 'OO 4박5일 비교중 · 누르면 상세', tone: 'peach' },
      { icon: '🗓️', label: '이번 주 근무', value: '평일 일근', note: '12/6(일) 1730 주말 근무 포함', tone: 'mint' }
    ],
    memo: [
      { icon: '📌', label: '하기로 한 일', value: '3건', note: '잊지 않게 여기 모아 둬요', tone: 'lav' },
      { icon: '⏳', label: '확인 대기', value: '1건', note: '사용자 답을 기다리는 중', tone: 'peach' },
      { icon: '📝', label: '저장 메모', value: '5개', note: '대화에서 담아 둔 메모', tone: 'mint' }
    ]
  };

  // 피드를 연결하기 전에도 보여 줄 기본값 — 투자 탭은 현황(총액·손익) 카드만 깔끔하게
  const DEFAULT_KPIS = {
    invest: [
      { icon: '📈', label: '총 투자현황', value: '—', note: '토스증권 연동 현황을 채워 드려요', tone: 'sky' },
      { icon: '📊', label: '기본계좌', value: '—', note: '총액과 손익', tone: 'lav' },
      { icon: '🏦', label: '연금저축', value: '—', note: '총액과 손익', tone: 'peach' }
    ]
  };

  // '어제 한 일 요약' 카드의 기본 예시 (전부 가상의 샘플)
  const YESTERDAY_DEMO = [
    { icon: '✅', tone: 'mint', text: '중요 메일 8건을 확인하고 답장을 보냈어요.' },
    { icon: '🗂️', tone: 'lav', text: '회의 안건을 정리하고 팀원들과 공유했어요.' },
    { icon: '📈', tone: 'peach', text: '가계부 지출 내역 정리와 분석을 마쳤어요.' }
  ];

  // 처음 열었을 때 보이는 예시 리포트 (전부 가상의 샘플 데이터)
  const SAMPLE_REPORTS = [
    {
      cat: 'brief', agent: 'plan', tone: 'peach', tag: '아침 브리핑', at: '2026-11-29T08:00',
      title: '오늘 아침 브리핑',
      summary: ['맑고 낮 최고 11도, 아침은 3도로 쌀쌀해요.', '실검 5건과 주요 뉴스 3건을 한눈에 정리했어요.'],
      metrics: [{ label: '주요 뉴스', value: '3건' }, { label: '실검 키워드', value: '5개' }, { label: '오늘 일정', value: '2건' }],
      body: '날씨\n• 아침 3도 · 낮 11도 · 맑음\n• 바람이 약해 체감은 조금 더 따뜻해요\n\n옷차림\n• 아침에는 겉옷이나 얇은 패딩이 좋아요.\n\n뉴스·실검\n• 많이 본 키워드 5개와 주요 뉴스 3건을 골랐어요.\n\n일정\n• 오전 2건이 있어요. 하나는 서류 확인, 하나는 방문 일정입니다.'
    },
    {
      cat: 'brief', agent: 'analyst', tone: 'lav', tag: '리서치', at: '2026-11-27T21:10',
      title: '주간 뉴스·실검 정리',
      summary: ['이번 주 많이 본 키워드를 주제별로 묶었어요.', '근거가 된 사이트 6곳을 함께 남겼어요.'],
      metrics: [{ label: '출처', value: '6곳' }, { label: '키워드', value: '5개' }, { label: '요약', value: '3줄' }],
      body: '이번 주 흐름\n• 경제: 금리·환율 관련 기사가 눈에 띄었어요.\n• 생활: 연말 일정과 교통 소식이 자주 올라왔어요.\n• 문화: 새로 나온 작품 이야기가 많았어요.\n\n정리\n• 숫자가 중요한 기사는 날짜와 발표 기관을 함께 적어 두었습니다.\n• 확인되지 않은 내용은 따로 표시했습니다.'
    },
    {
      cat: 'brief', agent: 'plan', tone: 'mint', tag: '날씨', at: '2026-11-26T18:20',
      title: '주말 날씨·옷차림 점검',
      summary: ['토요일은 흐리고 일요일은 맑아요.', '우산은 없어도 될 것 같아요.'],
      metrics: [{ label: '최저', value: '2°' }, { label: '최고', value: '10°' }, { label: '우산', value: '불필요' }],
      body: '토요일\n• 흐리고 낮 10도까지 올라요.\n• 오후에 바람이 조금 불어요.\n\n일요일\n• 맑고 아침 2도로 쌀쌀해요.\n• 낮에는 9도 정도예요.\n\n준비물\n• 목도리나 얇은 장갑을 챙기면 좋아요.'
    },
    {
      cat: 'money', agent: 'money', tone: 'peach', tag: '지출 분석', at: '2026-11-28T21:30',
      title: '11월 가계부 정리 세션',
      summary: ['이번 달 지출을 카테고리별로 정리했어요.', '식비와 생활용품 지출이 눈에 띄게 늘었어요.'],
      metrics: [{ label: '정리한 항목', value: '42건' }, { label: '분류한 카테고리', value: '9개' }, { label: '절약 팁', value: '3개' }],
      body: '이번 달 요약\n• 고정비는 지난달과 비슷하게 유지됐어요.\n• 식비는 외식이 늘면서 조금 올랐어요.\n• 생활용품은 한 번에 모아 사서 묶음 할인을 받았어요.\n\n다음 달 제안\n• 외식은 주 1회로 정해 보면 좋겠어요.\n• 구독 서비스 두 개를 점검해 보세요.'
    },
    {
      cat: 'money', agent: 'money', tone: 'mint', tag: '예산 관리', at: '2026-11-23T09:15',
      title: '주간 지출 점검 세션',
      summary: ['이번 주 지출을 점검하고 예산을 조정했어요.', '외식 지출을 줄이는 게 좋겠어요.'],
      metrics: [{ label: '정리한 항목', value: '28건' }, { label: '분류한 카테고리', value: '7개' }, { label: '절약 팁', value: '2개' }],
      body: '주간 점검\n• 지난주보다 지출이 6% 줄었어요.\n• 교통비는 예상 범위 안에 있어요.\n\n조정\n• 남은 주에는 외식 예산을 조금 줄이고 장보기에 배분했어요.'
    },
    {
      cat: 'money', agent: 'money', tone: 'lav', tag: '결산 리포트', at: '2026-10-31T22:10',
      title: '10월 결산 리포트',
      summary: ['한 달 지출을 결산하고 다음 달 예산을 세웠어요.', '교통비가 예산보다 조금 초과했어요.'],
      metrics: [{ label: '정리한 항목', value: '55건' }, { label: '분류한 카테고리', value: '10개' }, { label: '절약 팁', value: '4개' }],
      body: '결산\n• 총지출은 예산의 94% 수준이었어요.\n• 교통비가 예상보다 늘어 예산을 3% 넘겼어요.\n• 고정비는 변동 없이 유지됐어요.\n\n다음 달\n• 교통비 한도를 조금 올리고, 그만큼 외식 예산을 줄였습니다.'
    },
    {
      cat: 'earn', agent: 'earn', tone: 'peach', tag: '응모 정리', at: '2026-11-28T08:40',
      title: '공공기관 퀴즈·투표 응모 정리',
      summary: ['오늘 참여할 수 있는 이벤트 4곳을 골랐어요.', '마감이 가까운 2곳을 먼저 하면 좋아요.'],
      metrics: [{ label: '참여처', value: '4곳' }, { label: '마감 임박', value: '2개' }, { label: '예상 적립', value: '3,000원' }],
      body: '오늘 순서\n1) 오전에 마감되는 퀴즈 2곳\n2) 점심시간에 투표 1곳\n3) 저녁에 여유 있게 응모 1곳\n\n주의\n• 개인정보 입력이 필요한 이벤트는 직접 확인하고 진행해 주세요.'
    },
    {
      cat: 'earn', agent: 'logi', tone: 'mint', tag: '리뷰 루틴', at: '2026-11-25T20:05',
      title: '리뷰 포인트 루틴',
      summary: ['구매확정된 주문 6건을 정리했어요.', '사진 리뷰 4건은 포인트가 더 붙어요.'],
      metrics: [{ label: '리뷰 대상', value: '6건' }, { label: '사진 리뷰', value: '4건' }, { label: '예상 적립', value: '1,800원' }],
      body: '리뷰 초안\n• 배송이 빠르고 포장이 꼼꼼했어요.\n• 설명과 같은 색감이라 만족합니다.\n\n진행 순서\n• 사진이 필요한 주문부터 먼저 하면 적립이 커요.'
    },
    {
      cat: 'earn', agent: 'earn', tone: 'lav', tag: '적립 결산', at: '2026-10-31T23:00',
      title: '월간 적립 결산',
      summary: ['이번 달 앱테크 적립을 결산했어요.', '지난달보다 28% 더 모였어요.'],
      metrics: [{ label: '총 적립', value: '24,300원' }, { label: '사용한 앱', value: '5개' }, { label: '전월 대비', value: '+28%' }],
      body: '결산\n• 출석 체크와 퀴즈가 적립의 절반을 차지했어요.\n• 리뷰 포인트는 꾸준히 쌓이고 있어요.\n\n다음 달\n• 마감이 몰리는 주에는 알림을 미리 걸어 두세요.'
    },
    {
      cat: 'care', agent: 'care', tone: 'peach', tag: '육아 기록', at: '2026-11-28T22:40',
      title: '이번 주 육아 기록 요약',
      summary: ['수유·이유식·낮잠 기록을 주간으로 묶었어요.', '이유식 양이 안정적으로 늘고 있어요.'],
      metrics: [{ label: '수유', value: '21회' }, { label: '이유식', value: '14회' }, { label: '낮잠', value: '9회' }],
      body: '이번 주\n• 아침 이유식 양이 일정하게 유지됐어요.\n• 낮잠은 오후 2시 전후로 자리 잡았어요.\n• 저녁 수유는 조금 늦어지는 날이 있었어요.\n\n다음 주\n• 새로운 재료는 하루에 하나씩만 시도해 보세요.'
    },
    {
      cat: 'schedule', agent: 'travel', tone: 'mint', tag: '여행 후보', at: '2026-11-27T23:30',
      title: '겨울 가족여행 후보 비교',
      summary: ['아이와 함께 가기 좋은 후보 3곳을 비교했어요.', '이동 시간과 숙소 컨디션을 먼저 봤어요.'],
      metrics: [{ label: '후보', value: '3곳' }, { label: '항공안', value: '2개' }, { label: '예산안', value: '1개' }],
      body: '비교 기준\n• 비행 시간 4시간 이내\n• 아이와 걸을 수 있는 평지 위주\n• 숙소에 온수·세탁 가능\n\n후보\n• A안: 이동이 짧고 숙소가 편안해요.\n• B안: 먹거리가 다양하지만 이동이 길어요.\n• C안: 조용하고 한적하지만 선택지가 적어요.'
    },
    {
      cat: 'care', agent: 'care', tone: 'lav', tag: '이유식', at: '2026-11-24T19:10',
      title: '이유식 새 메뉴 3종',
      summary: ['새로 시도할 메뉴 3가지를 정리했어요.', '알레르기 반응을 보며 하루 하나씩 진행해요.'],
      metrics: [{ label: '재료', value: '9개' }, { label: '메뉴', value: '3개' }, { label: '주의', value: '하루 1개' }],
      body: '메뉴\n1) 단호박 감자죽\n2) 브로콜리 쌀죽\n3) 두부 채소무침\n\n진행\n• 새 재료는 오전에 소량으로 시작해요.\n• 반응을 보고 다음 날 양을 늘립니다.'
    },
    {
      cat: 'memo', agent: 'writer', tone: 'lav', tag: '메모', at: '2026-11-28T20:15',
      title: '12월 카드 혜택 정리 메모',
      summary: ['카드 두 장의 혜택과 한도를 한 장으로 정리했어요.', '실적 구간이 바뀌는 날짜를 표시해 두었어요.'],
      metrics: [{ label: '카드', value: '2장' }, { label: '혜택', value: '4개' }, { label: '한도', value: '2개' }],
      body: '정리\n• 생활 할인 카드: 대중교통·통신 할인\n• 적립 카드: 온라인 쇼핑 적립\n\n확인할 것\n• 실적 산정 기간이 월초에 바뀌어요.\n• 제외 업종이 있는지 결제 전에 확인하세요.'
    },
    {
      cat: 'memo', agent: 'writer', tone: 'mint', tag: '초안', at: '2026-11-26T11:00',
      title: '연말 장보기 목록 초안',
      summary: ['연말에 미리 사 둘 품목을 정리했어요.', '예산은 8만원 안으로 맞췄어요.'],
      metrics: [{ label: '품목', value: '12개' }, { label: '예산', value: '8만원' }, { label: '매장', value: '2곳' }],
      body: '장보기\n• 주방: 키친타월, 세제, 봉투\n• 식료품: 밀가루, 버터, 견과류\n• 생활: 건전지, 전구\n\n메모\n• 묶음 할인 품목을 먼저 확인해요.'
    },
    {
      cat: 'memo', agent: 'writer', tone: 'sky', tag: '답장 초안', at: '2026-11-22T16:45',
      title: '집들이 답장 초안',
      summary: ['초대 답장 문구를 정중하게 다듬었어요.', '참석 가능 여부와 인원만 간단히 적었어요.'],
      metrics: [{ label: '문구', value: '1개' }, { label: '톤', value: '정중' }, { label: '길이', value: '3줄' }],
      body: '초대해 주셔서 감사합니다.\n말씀해 주신 날짜에 참석하겠습니다.\n즐거운 자리 만들어 주셔서 미리 감사드려요.'
    }
  ];

  const ROOMS = {
    meet: { id: 'meet', label: '회의실', sub: 'Meeting Room', x: 30, y: 30, w: 360, h: 270, floor: '#F9E7CE' },
    reception: { id: 'reception', label: '응접실', sub: 'Reception Lounge', x: 402, y: 30, w: 528, h: 270, floor: '#FCEEE4' },
    work: { id: 'work', label: '업무실', sub: 'Work Studio', x: 30, y: 312, w: 560, h: 338, floor: '#F5DFC0' },
    pantry: { id: 'pantry', label: '탕비실', sub: 'Pantry & Cafe', x: 602, y: 312, w: 328, h: 338, floor: '#E8F1E0' }
  };

  const DOORS = [
    { a: 'meet', b: 'work', pA: { x: 300, y: 282 }, pB: { x: 300, y: 330 } },
    { a: 'meet', b: 'reception', pA: { x: 372, y: 180 }, pB: { x: 420, y: 180 } },
    { a: 'work', b: 'pantry', pA: { x: 572, y: 520 }, pB: { x: 620, y: 520 } },
    { a: 'reception', b: 'pantry', pA: { x: 760, y: 282 }, pB: { x: 760, y: 330 } }
  ];

  // v5 — 책상을 1.24배(면적 1.54배) 키우고, 캐릭터(1.4배)가 앉을 자리를 다시 잡았다
  const DESKS = [
    { x: 38, y: 404 }, { x: 174, y: 404 }, { x: 310, y: 404 }, { x: 446, y: 404 },
    { x: 38, y: 536 }, { x: 174, y: 536 }, { x: 310, y: 536 }, { x: 446, y: 536 }
  ];
  const DESK_W = 124;
  const DESK_SCALE = DESK_W / 100;          // 책상 안쪽 그리기를 함께 키우는 배율
  const DESK_H = Math.round(42 * DESK_SCALE);
  const DESK_SEAT = 22;                     // 책상 앞 의자까지(발끝) 거리

  const MEET_CENTER = { x: 210, y: 196 };
  const MEET_CHAIR_RX = 122;                // 큰 캐릭터가 부딪히지 않는 의자 링
  const MEET_CHAIR_RY = 62;

  const SPOTS = {
    work: [
      { x: 100, y: 352 }, { x: 262, y: 350 }, { x: 408, y: 354 }, { x: 552, y: 356 },
      { x: 100, y: 494 }, { x: 236, y: 498 }, { x: 374, y: 496 }, { x: 508, y: 500 },
      { x: 92, y: 630 }, { x: 250, y: 632 }, { x: 400, y: 636 }, { x: 552, y: 620 }
    ],
    meet: [
      { x: 210, y: 96 }, { x: 120, y: 128 }, { x: 300, y: 128 },
      { x: 84, y: 200 }, { x: 336, y: 200 }, { x: 210, y: 258 }
    ],
    pantry: [
      { x: 710, y: 392 }, { x: 770, y: 470 }, { x: 862, y: 600 },
      { x: 888, y: 500 }, { x: 668, y: 456 }, { x: 790, y: 612 }, { x: 706, y: 556 }
    ],
    reception: [
      { x: 548, y: 210 }, { x: 640, y: 140 }, { x: 760, y: 150 }, { x: 840, y: 210 },
      { x: 700, y: 116 }, { x: 868, y: 250 }, { x: 600, y: 236 }
    ]
  };

  const SOFA_SEATS = [{ x: 662, y: 256 }, { x: 742, y: 256 }, { x: 822, y: 256 }];
  const COFFEE_SPOTS = [{ x: 862, y: 556 }, { x: 800, y: 478 }];

  const STATE_LABEL = {
    work: '열일 중', slack: '농땡이 중', rest: '과로 휴식', meet: '회의 중', idle: '대기 중'
  };
  const STATE_PILL = {
    work: 'pill-work', slack: 'pill-slack', rest: 'pill-rest', meet: 'pill-meet', idle: 'pill-idle'
  };
  const STATE_EMOJI = { work: '⌨️', slack: '💤', rest: '☕', meet: '🗣️', idle: '🎈' };

  const nowStr = () => {
    const d = new Date();
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    return `${d.getMonth() + 1}월 ${d.getDate()}일 (${days[d.getDay()]}) ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  /* ---------------- 1. 상태 ---------------- */

  const $ = (sel) => document.querySelector(sel);

  const els = {
    canvas: $('#office'),
    stage: $('#stage'),
    stageTip: $('#stageTip'),
    clock: $('#clock'),
    staffGrid: $('#staffGrid'),
    chatLog: $('#chatLog'),
    chips: $('#chips'),
    composer: $('#composer'),
    input: $('#chatInput'),
    send: $('#btnSend'),
    keyBanner: $('#keyBanner'),
    keyBannerBtn: $('#keyBannerBtn'),
    clearChat: $('#btnClearChat'),
    recall: $('#btnRecall'),
    onlineChip: $('#onlineChip'),
    careSyncBtn: $('#btnCareSync'),
    careConnect: $('#careConnect'),
    careConnectForm: $('#careConnectForm'),
    careConnectInput: $('#careConnectInput'),
    careConnectBtn: $('#careConnectBtn'),
    careConnectStatus: $('#careConnectStatus'),
    settingsBtn: $('#btnSettings'),
    modal: $('#settingsModal'),
    modalClose: $('#btnCloseSettings'),
    apiKeyInput: $('#apiKeyInput'),
    toggleKey: $('#btnToggleKey'),
    modelSelect: $('#modelSelect'),
    testKey: $('#btnTestKey'),
    testResult: $('#testResult'),
    saveKey: $('#btnSaveKey'),
    forgetKey: $('#btnForgetKey'),
    meetingChip: $('#meetingChip'),
    officeHint: $('#officeHint'),

    // v4 — 탭 · 보드
    topStack: $('.top-stack'),
    tabList: $('#tabList'),
    tabScroll: $('#tabList'),
    tabbar: $('#tabbar'),
    officeView: $('#officeView'),
    boardView: $('#boardView'),
    boardIcon: $('#boardIcon'),
    boardName: $('#boardName'),
    boardDesc: $('#boardDesc'),
    boardKpis: $('#boardKpis'),
    careEvents: $('#careEvents'),
    careInline: $('#careInline'),
    moneyInline: $('#moneyInline'),
    memoPanel: $('#memoPanel'),
    memoBlocks: $('#memoBlocks'),
    boardTitleEl: $('#boardTitle'),
    reportList: $('#reportList'),
    sampleChip: $('#sampleChip'),
    addReport: $('#btnAddReport'),
    askAgent: $('#btnAskAgent'),
    ctaTitle: $('#ctaTitle'),
    ctaSub: $('#ctaSub'),
    chatCard: $('.chat-card'),

    // v5 — 어제 한 일 요약
    yesterdayList: $('#yesterdayList'),
    yesterdayChip: $('#yesterdayChip'),
    planeDemo: $('#btnPlaneDemo'),

    // v4 — 리포트 모달 · 데이터 피드
    reportModal: $('#reportModal'),
    reportModalTitle: $('#reportModalTitle'),
    reportModalBody: $('#reportModalBody'),
    closeReport: $('#btnCloseReport'),

    // v5.6 — 가계부 상세 팝업
    moneyModal: $('#moneyModal'),
    moneyModalTitle: $('#moneyModalTitle'),
    moneyModalBody: $('#moneyModalBody'),
    moneyModalClose: $('#btnCloseMoney'),

    // v5.9 — 투자 추이 팝업
    investModal: $('#investModal'),
    investModalTitle: $('#investModalTitle'),
    investModalBody: $('#investModalBody'),
    investModalClose: $('#btnCloseInvest'),

    // v5.3 — 앱테크 상세 팝업
    earnModal: $('#earnModal'),
    earnModalTitle: $('#earnModalTitle'),
    earnModalBody: $('#earnModalBody'),
    earnModalClose: $('#btnCloseEarn'),

    // v5.4 — 브리핑 상세 팝업 (날씨·미세먼지 · 확인 필요 · 실검·뉴스)
    briefModal: $('#briefModal'),
    briefModalTitle: $('#briefModalTitle'),
    briefModalBody: $('#briefModalBody'),
    briefModalClose: $('#btnCloseBrief'),

    // v6.0 — 육아·일정 탭 분리 · 육아/일정 상세 팝업
    careModal: $('#careModal'),
    careModalTitle: $('#careModalTitle'),
    careModalBody: $('#careModalBody'),
    careModalClose: $('#btnCloseCare'),
    scheduleModal: $('#scheduleModal'),
    scheduleModalTitle: $('#scheduleModalTitle'),
    scheduleModalBody: $('#scheduleModalBody'),
    scheduleModalClose: $('#btnCloseSchedule'),
    feedUrlInput: $('#feedUrlInput'),
    syncFeed: $('#btnSyncFeed'),
    feedStatus: $('#feedStatus'),
    feedTokenInput: $('#feedTokenInput'),
    toggleFeedToken: $('#btnToggleFeedToken'),
    pinInput: $('#pinInput'),
    savePin: $('#btnSavePin'),
    clearPin: $('#btnClearPin'),
    pinStatus: $('#pinStatus'),
    pinLock: $('#pinLock'),
    pinForm: $('#pinForm'),
    pinUnlockInput: $('#pinUnlockInput'),
    pinMsg: $('#pinMsg'),
    feedJsonInput: $('#feedJsonInput'),
    importJson: $('#btnImportJson'),
    pickFile: $('#btnPickFile'),
    feedFileInput: $('#feedFileInput'),
    importStatus: $('#importStatus'),
    exportBoard: $('#btnExportBoard'),
    sampleBoard: $('#btnSampleBoard'),
    resetBoard: $('#btnResetBoard'),
    copyCareLink: $('#btnCopyCareLink'),
    careShareStatus: $('#careShareStatus'),
    toast: $('#toast')
  };

  let apiKey = '';
  let model = MODEL_CANDIDATES[0];
  let chat = [];
  let selectedId = null;
  let busy = 0;
  let feedToken = ''; // v8.0 — 피드 비밀 토큰 (주소에 붙여 보낸다)
  let pinHash = '';   // v8.0 — 앱 잠금 PIN 해시 (비어 있으면 잠금 꺼짐)

  // v4 보드 상태 (모든 리포트는 이 브라우저 localStorage에만 저장)
  let board = { reports: [], kpis: {}, sampleKpis: true, feedUrl: '', lastSync: '', yesterday: null, money: null, investHistory: null, earn: null, brief: null, care: null, schedule: null, memo: null, checkedAlerts: {}, officeBriefingId: '' };
  let currentCat = 'brief';
  let currentTab = 'office';

  try {
    apiKey = localStorage.getItem(KEY_STORE) || '';
    model = localStorage.getItem(MODEL_STORE) || MODEL_CANDIDATES[0];
    feedToken = localStorage.getItem(FEED_TOKEN_STORE) || '';
    pinHash = localStorage.getItem(PIN_STORE) || '';
  } catch (e) { /* 저장소 차단 환경 */ }

  const agents = AGENTS.map((def, i) => {
    const start = SPOTS[['work', 'work', 'pantry', 'reception'][i % 4]][i % 3];
    return {
      ...def,
      desk: i,
      x: start.x, y: start.y,
      tx: start.x, ty: start.y,
      path: [], moving: false, dir: 1, phase: Math.random() * 7,
      state: 'idle',
      focus: 62 + Math.random() * 26,
      energy: 58 + Math.random() * 30,
      fatigue: 14 + Math.random() * 26,
      speed: 54 + Math.random() * 12,
      nextDecide: 0,
      calledUntil: 0,
      blinkAt: 0
    };
  });

  const byId = (id) => agents.find((a) => a.id === id) || null;

  /* ---------------- 2. 작은 유틸 ---------------- */

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---- v6.2 — 손익 숫자에 색을 입힌다 ----
     한국 관례대로 오르면 빨강(+), 내리면 파랑(-).
     '+120,000원' '-2.9%' '-120,000원 (-2.9%)' 처럼 부호 + 숫자 + 단위(원/%)가 붙은 것만 칠하고,
     날짜(2026-11-30)·전화번호(010-0000-0000)·일반 하이픈은 단위가 없어 걸리지 않는다. */
  const PNL_TOKEN = /([+-])\s?(\d[\d,]*(?:\.\d+)?)(\s?(?:억원|만원|억|만|원|%))/g;

  function hlPnl(text) {
    const src = String(text == null ? '' : text);
    if (!src || !/[+-]\s?\d/.test(src)) return escapeHtml(src);
    let out = '';
    let last = 0;
    let m;
    PNL_TOKEN.lastIndex = 0;
    while ((m = PNL_TOKEN.exec(src))) {
      // 1,335.52원 / 6,000,000원 처럼 숫자 한가운데 걸린 부호는 손익이 아니다
      const prev = m.index > 0 ? src[m.index - 1] : '';
      if (/[\d.,]/.test(prev)) { PNL_TOKEN.lastIndex = m.index + 1; continue; }
      const cls = m[1] === '+' ? 'pnl-up' : 'pnl-down';
      out += escapeHtml(src.slice(last, m.index))
        + `<span class="pnl ${cls}">${escapeHtml(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + escapeHtml(src.slice(last));
  }

  function formatMessage(text) {
    let out = escapeHtml(text);
    out = out.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    out = out.replace(/(https?:\/\/[^\s<]+)/g, (m) => `<a href="${m}" target="_blank" rel="noopener noreferrer">${m}</a>`);
    return out.replace(/\n/g, '<br>');
  }

  // 그라운딩 출처는 http(s) 주소만 통과시키고, 나머지는 버린다
  function safeHttpUrl(value) {
    const raw = String(value || '').trim();
    return /^https?:\/\//i.test(raw) ? raw : '';
  }

  function sourceChipsHtml(sources, note) {
    const chips = (Array.isArray(sources) ? sources : []).map((src, i) => {
      const item = typeof src === 'string' ? { uri: src } : (src || {});
      const href = safeHttpUrl(item.uri);
      if (!href) return '';
      const title = String(item.title || item.domain || href).trim();
      return `<a class="src-chip" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(title)}">`
        + `<span class="src-num">${i + 1}</span><span class="src-title">${escapeHtml(title)}</span></a>`;
    }).filter(Boolean);
    const noteHtml = note ? `<span class="src-note">${escapeHtml(note)}</span>` : '';
    if (!chips.length && !noteHtml) return '';
    return `<div class="sources">${chips.length ? '<span class="sources-label">🔎 출처</span>' : ''}${chips.join('')}${noteHtml}</div>`;
  }

  /* ---------------- 3. 동화책 스프라이트 --------------- */

  // 8마리 동물 비서의 동화책 그림 스프라이트(투명 PNG)를 미리 불러 온다.
  const SPRITE_DIR = 'assets/sprites/';
  const SPRITE_WORLD_H = 98;     // 캔버스에서 캐릭터가 차지하는 세로 크기(월드 단위) — v4의 1.4배
  const SPRITE_BASELINE = 0.945; // 스프라이트 PNG 안에서 발끝이 놓인 위치 비율

  const sprites = new Map(); // id -> { img, sleep }

  function sleepTint(img) {
    // 농땡이(쿨쿨) 상태용: 살짝 차분한 색으로 물들인 사본
    const n = img.naturalWidth || 256;
    const cv = document.createElement('canvas');
    cv.width = n; cv.height = n;
    const g = cv.getContext('2d');
    if (!g) return img;
    g.drawImage(img, 0, 0, n, n);
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = 'rgba(126,146,198,0.20)';
    g.fillRect(0, 0, n, n);
    return cv;
  }

  function loadSprites() {
    return Promise.all(AGENTS.map((def) => new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        sprites.set(def.id, { img, sleep: sleepTint(img) });
        resolve();
      };
      img.onerror = () => resolve();
      img.src = `${SPRITE_DIR}${def.id}.png`;
    })));
  }

  function spriteOf(a, sleeping) {
    const sp = sprites.get(a.id);
    if (!sp) return null;
    return sleeping ? sp.sleep : sp.img;
  }

  function portraitHtml(a, cls) {
    if (!a) return `<span class="${cls}">🤖</span>`;
    return `<img class="${cls}" src="${SPRITE_DIR}${a.id}.png" alt="" width="256" height="256" decoding="async" loading="eager" data-team="${a.team}" />`;
  }

  /* ---------------- 4. 캔버스 준비 ---------------- */

  const canvas = els.canvas;
  const ctx = canvas.getContext('2d');
  const bg = document.createElement('canvas');
  const bgx = bg.getContext('2d');
  let scale = 1;

  function rrPath(c, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }
  const fillRR = (c, x, y, w, h, r, color) => { rrPath(c, x, y, w, h, r); c.fillStyle = color; c.fill(); };
  const strokeRR = (c, x, y, w, h, r, color, lw) => { rrPath(c, x, y, w, h, r); c.strokeStyle = color; c.lineWidth = lw || 1.4; c.stroke(); };
  const fillEllipse = (c, x, y, rx, ry, color) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = color; c.fill(); };

  // (ax, ay)를 기준으로 k배 확대한 좌표계에서 도형을 그린다 — v4 가구를 크게 다시 그릴 때 사용
  function withScale(c, ax, ay, k, fn) {
    c.save();
    c.translate(ax, ay);
    c.scale(k, k);
    c.translate(-ax, -ay);
    fn();
    c.restore();
  }

  function text(c, str, x, y, opts = {}) {
    c.save();
    c.font = `${opts.weight || 700} ${opts.size || 12}px "Pretendard", -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`;
    c.fillStyle = opts.color || '#6B5949';
    c.textAlign = opts.align || 'center';
    c.textBaseline = opts.baseline || 'middle';
    c.fillText(str, x, y);
    c.restore();
  }

  function resizeCanvas() {
    const rect = els.canvas.getBoundingClientRect();
    const w = rect.width >= 40 ? rect.width : (els.canvas.parentElement ? els.canvas.parentElement.clientWidth - 32 : 0);
    if (w < 40) return; // 탭이 숨겨졌을 때는 건너뜀
    const cssW = Math.round(w);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(cssW * dpr);
    const ph = Math.round((cssW * WORLD_H / WORLD_W) * dpr);
    if (canvas.width === pw && canvas.height === ph) return;
    canvas.width = pw; canvas.height = ph;
    bg.width = pw; bg.height = ph;
    scale = pw / WORLD_W;
    drawBackground();
  }

  /* ---------------- 5. 사무실 배경 그리기 ---------------- */

  function plankFloor(c, room, base, alt) {
    c.save();
    rrPath(c, room.x, room.y, room.w, room.h, 6);
    c.clip();
    c.fillStyle = base;
    c.fillRect(room.x, room.y, room.w, room.h);
    c.fillStyle = alt;
    const step = 26;
    for (let y = room.y, i = 0; y < room.y + room.h; y += step, i++) {
      if (i % 2 === 0) c.fillRect(room.x, y, room.w, step);
    }
    c.strokeStyle = 'rgba(196,168,136,0.22)';
    c.lineWidth = 1;
    for (let y = room.y + step; y < room.y + room.h; y += step) {
      c.beginPath(); c.moveTo(room.x, y); c.lineTo(room.x + room.w, y); c.stroke();
    }
    for (let x = room.x + 74; x < room.x + room.w; x += 118) {
      c.strokeStyle = 'rgba(196,168,136,0.14)';
      c.beginPath(); c.moveTo(x, room.y); c.lineTo(x, room.y + room.h); c.stroke();
    }
    c.restore();
  }

  function tileFloor(c, room, base, line) {
    c.save();
    rrPath(c, room.x, room.y, room.w, room.h, 6);
    c.clip();
    c.fillStyle = base;
    c.fillRect(room.x, room.y, room.w, room.h);
    c.strokeStyle = line;
    c.lineWidth = 1;
    for (let x = room.x; x < room.x + room.w; x += 40) {
      c.beginPath(); c.moveTo(x, room.y); c.lineTo(x, room.y + room.h); c.stroke();
    }
    for (let y = room.y; y < room.y + room.h; y += 40) {
      c.beginPath(); c.moveTo(room.x, y); c.lineTo(room.x + room.w, y); c.stroke();
    }
    c.restore();
  }

  function drawPlant(c, x, y, size) {
    const s = size || 1;
    c.save();
    c.fillStyle = 'rgba(150,125,100,0.12)';
    c.beginPath(); c.ellipse(x, y + 2 * s, 13 * s, 5 * s, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#E3B79B';
    c.beginPath();
    c.moveTo(x - 8 * s, y - 10 * s); c.lineTo(x + 8 * s, y - 10 * s);
    c.lineTo(x + 6 * s, y + 2 * s); c.lineTo(x - 6 * s, y + 2 * s);
    c.closePath(); c.fill();
    c.strokeStyle = '#D2A085'; c.lineWidth = 1; c.stroke();
    const leaf = (lx, ly, rx, ry, rotx, color) => {
      c.save(); c.translate(lx, ly); c.rotate(rotx);
      c.fillStyle = color;
      c.beginPath(); c.ellipse(0, 0, rx * s, ry * s, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    };
    leaf(x - 6 * s, y - 20 * s, 7 * s, 10 * s, -0.5, '#A8CFB2');
    leaf(x + 6 * s, y - 20 * s, 7 * s, 10 * s, 0.5, '#B7DABF');
    leaf(x, y - 28 * s, 6.5 * s, 11 * s, 0, '#96C6A5');
    c.restore();
  }

  // 책상은 100x42 로컬 좌표로 그리고 DESK_SCALE 배로 키운다 (노트북·머그·명패까지 함께 커짐)
  function deskAt(c, x, y) {
    c.save();
    c.translate(x, y);
    c.scale(DESK_SCALE, DESK_SCALE);
    return {
      done: () => c.restore(),
      rr: (x0, y0, w, h, r, color) => fillRR(c, x0, y0, w, h, r, color),
      srr: (x0, y0, w, h, r, color, lw) => strokeRR(c, x0, y0, w, h, r, color, lw),
      el: (x0, y0, rx, ry, color) => fillEllipse(c, x0, y0, rx, ry, color)
    };
  }

  function drawDesk(c, d, agentName, index) {
    const w = 100, h = 42;
    const k = deskAt(c, d.x, d.y);

    k.rr(3, h - 4, w, 10, 6, 'rgba(140,115,90,0.10)');
    // 앞판
    k.rr(0, 14, w, h - 10, 5, '#E2BE93');
    // 상판
    k.rr(0, 0, w, 26, 5, '#F5DDB8');
    k.srr(0, 0, w, 26, 5, 'rgba(176,140,99,0.95)', 1.4);
    // 서랍
    k.rr(6, 30, 24, 8, 2, '#EFD8BA');
    // 노트북
    k.rr(38, 13, 30, 14, 3, '#DDEBE6');
    k.rr(40, 14, 26, 9, 2, '#CFE3DE');
    k.rr(41, 5, 24, 12, 3, '#CBDDE8');
    k.rr(43, 7, 20, 8, 2, '#EAF4FA');
    // 머그
    k.el(82, 10, 4.6, 4.2, '#F7D2D2');
    c.save();
    c.translate(d.x, d.y);
    c.scale(DESK_SCALE, DESK_SCALE);
    c.strokeStyle = '#EFC0C0'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(87, 10, 2.4, -1.1, 1.1); c.stroke();
    c.restore();
    // 명패
    k.rr(30, 29, w - 40, 10, 3, 'rgba(255,253,248,0.92)');
    text(c, agentName, 30 + (w - 40) / 2, 34.2, { size: 8.6, weight: 800, color: '#8B7261' });
    // 의자
    const seatY = index < 4 ? -18 : h + 18;
    k.rr(w / 2 - 13, seatY - 6, 26, 14, 6, '#F3D5DD');
    k.srr(w / 2 - 13, seatY - 6, 26, 14, 6, 'rgba(210,160,170,0.5)', 1);

    k.done();
  }

  function drawWorkRoom(c) {
    const r = ROOMS.work;
    plankFloor(c, r, '#F3D8AE', '#EFCF9E');

    // 책장 (오른쪽 위) — 1.3배
    withScale(c, 582, 318, 1.3, () => {
      fillRR(c, 512, 318, 70, 16, 5, '#E4C9A6');
      c.fillStyle = 'rgba(150,120,95,0.10)';
      c.fillRect(512, 334, 70, 6);
      for (let i = 0; i < 5; i++) {
        fillRR(c, 516 + i * 13, 320, 8, 11, 2, ['#F3C6C6', '#CFE3DE', '#E7DDF7', '#F8DDB6', '#CFDDEB'][i]);
      }
    });

    // 창문 햇살 (위쪽 벽 근처)
    c.save();
    const g = c.createLinearGradient(60, 312, 260, 420);
    g.addColorStop(0, 'rgba(255,236,190,0.35)');
    g.addColorStop(1, 'rgba(255,236,190,0)');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(70, 312); c.lineTo(210, 312); c.lineTo(300, 420); c.lineTo(120, 420); c.closePath(); c.fill();
    c.restore();

    DESKS.forEach((d, i) => drawDesk(c, d, AGENTS[i].name, i));

    // 화분 & 러그 (책상 사이 복도)
    drawPlant(c, 44, 642, 1.0);
    drawPlant(c, 560, 644, 0.9);
    fillEllipse(c, 300, 496, 96, 30, 'rgba(255,253,246,0.55)');
    fillEllipse(c, 300, 496, 82, 24, 'rgba(249,231,206,0.75)');
  }

  function drawMeetRoom(c) {
    const r = ROOMS.meet;
    plankFloor(c, r, '#F7E1C0', '#F2D7AC');

    // 화이트보드 (뒤쪽 벽 · 큰 캐릭터 뒤로 살짝 보이게)
    fillRR(c, 150, 36, 170, 44, 7, '#FFFFFF');
    strokeRR(c, 150, 36, 170, 44, 7, '#E0D3C3', 2);
    c.strokeStyle = '#C9D9E3'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(162, 56); c.lineTo(200, 56); c.stroke();
    c.beginPath(); c.moveTo(162, 66); c.lineTo(222, 66); c.stroke();
    c.strokeStyle = '#E9B9B9';
    c.beginPath(); c.moveTo(232, 52); c.lineTo(266, 52); c.stroke();
    c.beginPath(); c.moveTo(232, 62); c.lineTo(282, 62); c.stroke();
    // 낙서
    c.strokeStyle = '#C8B6E6'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(300, 58, 7, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(296, 62); c.lineTo(304, 54); c.stroke();
    // 트레이
    fillRR(c, 232, 82, 54, 5, 2, '#E4D6C5');

    // 러그
    fillEllipse(c, MEET_CENTER.x, MEET_CENTER.y + 8, 150, 84, '#F9E3C6');
    fillEllipse(c, MEET_CENTER.x, MEET_CENTER.y + 8, 136, 72, '#EFD0A6');

    // 회의 테이블 (8명이 둘러앉어도 널널한 타원)
    fillEllipse(c, MEET_CENTER.x, MEET_CENTER.y + 14, 100, 40, 'rgba(150,120,95,0.14)');
    fillEllipse(c, MEET_CENTER.x, MEET_CENTER.y, 98, 44, '#DFB98F');
    fillEllipse(c, MEET_CENTER.x, MEET_CENTER.y - 2, 90, 38, '#F7E1C1');
    // 테이블 위 서류 & 컵
    fillRR(c, 168, 186, 40, 24, 4, '#FFFDF8');
    c.strokeStyle = '#E2D6C6'; c.lineWidth = 1; c.strokeRect(174, 191, 28, 13);
    fillEllipse(c, 258, 184, 6.5, 6, '#CFE3DE');
    fillEllipse(c, 238, 208, 5.5, 5, '#F7D2D2');

    // 의자 8개 (큰 캐릭터가 부딪히지 않게 링을 넓혔다)
    for (let i = 0; i < 8; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 8;
      const cx = MEET_CENTER.x + Math.cos(ang) * MEET_CHAIR_RX;
      const cy = MEET_CENTER.y + Math.sin(ang) * MEET_CHAIR_RY;
      fillEllipse(c, cx, cy + 6, 15, 7, 'rgba(150,120,95,0.12)');
      fillRR(c, cx - 14, cy - 8, 28, 18, 7, '#F3C3CD');
      strokeRR(c, cx - 14, cy - 8, 28, 18, 7, '#DDA3AF', 1.2);
    }

    // 화분
    drawPlant(c, 40, 282, 1.05);
    drawPlant(c, 358, 58, 0.8);
  }

  function drawPantry(c) {
    const r = ROOMS.pantry;
    tileFloor(c, r, '#DEEDD4', 'rgba(182,212,172,0.95)');

    // 냉장고 (왼쪽 위) — 1.3배
    withScale(c, 612, 322, 1.3, () => {
      fillRR(c, 612, 322, 58, 96, 8, '#BEDCC9');
      strokeRR(c, 612, 322, 58, 96, 8, 'rgba(126,176,154,0.95)', 1.6);
      c.strokeStyle = 'rgba(120,170,150,0.55)'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(614, 356); c.lineTo(668, 356); c.stroke();
      fillRR(c, 660, 340, 4, 16, 2, '#A9CBBE');
      fillRR(c, 660, 366, 4, 16, 2, '#A9CBBE');
      fillEllipse(c, 640, 340, 4, 3, 'rgba(255,255,255,0.6)');
    });

    // 커피 바 (오른쪽) — 1.28배 (오른쪽 벽에 붙여 왼쪽으로 키움)
    withScale(c, 922, 320, 1.28, () => {
      fillRR(c, 872, 322, 46, 120, 6, '#DFC8A4');
      fillRR(c, 868, 316, 54, 12, 4, '#F0DDBF');
      // 에스프레소 머신
      fillRR(c, 880, 330, 30, 34, 5, '#F6CFC2');
      strokeRR(c, 880, 330, 30, 34, 5, '#E3B4A5', 1.2);
      fillRR(c, 886, 358, 18, 6, 2, '#FFFDF8');
      fillRR(c, 890, 366, 10, 7, 2, '#FFF7EC');
      fillEllipse(c, 895, 340, 3, 3, '#E9A38F');
      // 컵들
      for (let i = 0; i < 3; i++) fillEllipse(c, 880 + i * 10, 386, 4, 3.4, ['#F7D2D2', '#CFE3DE', '#F8DDB6'][i]);
      // 선반 위 항아리
      fillRR(c, 876, 396, 36, 22, 4, '#EFE3D2');
      fillEllipse(c, 886, 402, 5, 6, '#E9C9A6');
      fillEllipse(c, 902, 403, 4.4, 5.4, '#F3D9C0');
    });

    // 바 테이블 — 1.3배
    withScale(c, 760, 537, 1.3, () => {
      fillEllipse(c, 760, 546, 62, 30, 'rgba(150,120,95,0.10)');
      fillRR(c, 700, 520, 120, 34, 10, '#F3DFC2');
      strokeRR(c, 700, 520, 120, 34, 10, 'rgba(205,175,140,0.6)', 1.2);
      fillEllipse(c, 736, 534, 6, 5, '#F7D2D2');
      fillEllipse(c, 772, 536, 5, 4.6, '#CFE3DE');
    });
    // 스툴
    withScale(c, 760, 592, 1.3, () => {
      [[690, 592], [828, 592]].forEach(([sx, sy]) => {
        fillEllipse(c, sx, sy + 10, 12, 5, 'rgba(150,120,95,0.12)');
        fillRR(c, sx - 4, sy + 2, 8, 10, 2, '#D8C4AA');
        fillEllipse(c, sx, sy, 13, 7, '#F6D3C6');
        strokeRR(c, sx - 13, sy - 6, 26, 12, 6, 'rgba(220,170,155,0.5)', 1);
      });
    });

    // 스낵 선반
    fillRR(c, 620, 466, 56, 13, 3, '#E8D6BE');
    fillRR(c, 624, 453, 13, 13, 3, '#F6C9B6');
    fillRR(c, 641, 451, 13, 15, 3, '#E3DCB6');
    fillRR(c, 658, 454, 12, 12, 3, '#CBDDE8');

    // 화분
    drawPlant(c, 908, 636, 0.9);
    drawPlant(c, 618, 600, 0.75);
    // 매트
    fillRR(c, 694, 622, 74, 26, 8, '#D8E8CF');
    // 메뉴 판
    fillRR(c, 616, 486, 52, 32, 4, '#5F6B57');
    fillRR(c, 619, 489, 46, 26, 3, '#6E7B64');
    text(c, 'MENU', 642, 496, { size: 6.6, weight: 800, color: '#F4F0E4' });
    text(c, '☕ 🍪', 642, 507, { size: 8, weight: 700, color: '#F4F0E4' });
  }

  function drawReception(c) {
    const r = ROOMS.reception;
    plankFloor(c, r, '#FBE7DA', '#F6DCCA');

    // 창문 (위쪽)
    fillRR(c, 600, 32, 210, 10, 5, '#DCEEF6');
    fillRR(c, 600, 32, 210, 10, 5, 'rgba(255,252,240,0.35)');
    fillRR(c, 596, 28, 218, 5, 3, '#FFFDF8');

    // 창가 햇살
    c.save();
    const g = c.createLinearGradient(620, 36, 760, 220);
    g.addColorStop(0, 'rgba(255,237,193,0.30)');
    g.addColorStop(1, 'rgba(255,237,193,0)');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(610, 36); c.lineTo(800, 36); c.lineTo(880, 210); c.lineTo(690, 210); c.closePath(); c.fill();
    c.restore();

    // 러그 (1.1배 — 소파와 균형)
    withScale(c, 712, 200, 1.1, () => {
      fillEllipse(c, 712, 196, 120, 62, '#F9DCCB');
      fillEllipse(c, 712, 196, 102, 50, '#F3C6B2');
      fillEllipse(c, 712, 196, 78, 36, '#FDF1E8');
    });

    // 응접 카운터 (1.3배 · 왼쪽 위)
    withScale(c, 421, 44, 1.3, () => {
      fillRR(c, 418, 44, 148, 22, 6, '#F2DCC0');
      fillRR(c, 414, 62, 156, 26, 6, '#E9D0B1');
      strokeRR(c, 414, 62, 156, 26, 6, 'rgba(200,168,133,0.6)', 1.2);
      // 카운터 위 화분 & 명패
      drawPlant(c, 436, 60, 0.55);
      fillRR(c, 486, 52, 60, 12, 3, 'rgba(255,253,248,0.95)');
      text(c, 'RECEPTION', 516, 58.5, { size: 7.4, weight: 800, color: '#A88C72' });
      fillEllipse(c, 548, 70, 5, 4, '#CFE3DE');
    });

    // 소파 (1.3배)
    withScale(c, 740, 268, 1.3, () => {
      fillEllipse(c, 740, 296, 108, 12, 'rgba(150,120,95,0.16)');
      fillRR(c, 636, 246, 208, 44, 14, '#EEA5B5');
      strokeRR(c, 636, 246, 208, 44, 14, '#D48296', 1.4);
      fillRR(c, 646, 236, 88, 22, 10, '#FBD2DA');
      fillRR(c, 742, 236, 88, 22, 10, '#FBD2DA');
      fillRR(c, 644, 282, 192, 8, 4, '#D68B9C');
      // 쿠션
      fillRR(c, 660, 244, 22, 20, 7, '#F8E4C6');
      fillRR(c, 800, 244, 22, 20, 7, '#DCEBE2');
    });

    // 스탠드 램프 (1.25배)
    withScale(c, 884, 60, 1.25, () => {
      c.strokeStyle = '#D9C3A8'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(884, 118); c.lineTo(884, 66); c.stroke();
      c.fillStyle = '#FBE3BE';
      c.beginPath(); c.moveTo(866, 66); c.lineTo(902, 66); c.lineTo(896, 44); c.lineTo(872, 44); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(220,180,130,0.7)'; c.lineWidth = 1; c.stroke();
      fillEllipse(c, 884, 118, 12, 5, '#EADFCB');
    });

    // 커피 테이블 (1.3배)
    withScale(c, 762, 208, 1.3, () => {
      fillEllipse(c, 762, 214, 34, 20, 'rgba(150,120,95,0.10)');
      fillRR(c, 734, 196, 56, 26, 9, '#F0DCC0');
      fillEllipse(c, 750, 206, 5, 4, '#F7D2D2');
    });

    // 화분
    drawPlant(c, 420, 252, 1.05);
    drawPlant(c, 902, 272, 0.9);
  }

  function drawWalls(c) {
    const wall = '#D5B790';
    const wallTop = '#E9D2AE';
    const wallSide = '#B5926D';

    // 바닥 그림자
    c.save();
    c.shadowColor = 'rgba(140,115,92,0.18)';
    c.shadowBlur = 8;
    c.shadowOffsetY = 3;
    const drawWall = (x, y, w, h) => {
      fillRR(c, x, y, w, h, 3, wall);
    };
    drawWall(16, 16, 928, 14);
    drawWall(16, 16, 14, 648);
    drawWall(930, 16, 14, 648);
    drawWall(16, 650, 928, 14);
    drawWall(30, 300, 900, 12);
    drawWall(390, 30, 12, 270);
    drawWall(590, 312, 12, 338);
    c.restore();

    // 벽 상단 하이라이트
    const hl = (x, y, w, h) => fillRR(c, x, y, w, h, 2, wallTop);
    hl(16, 16, 928, 5);
    hl(16, 16, 5, 648);
    hl(930, 16, 5, 648);

    // 벽 하단 음영
    const sh = (x, y, w, h) => fillRR(c, x, y, w, h, 2, wallSide);
    sh(30, 300, 900, 4);
    sh(30, 650, 900, 4);
    sh(930, 30, 4, 620);

    // 창문 (회의실 위 벽)
    fillRR(c, 120, 16, 160, 14, 4, '#DCEEF6');
    fillRR(c, 120, 16, 160, 6, 3, 'rgba(255,255,255,0.55)');
    fillRR(c, 186, 16, 6, 14, 2, '#FFFDF8');
    // 창문 (응접실 위 벽)
    fillRR(c, 600, 16, 210, 14, 4, '#DCEEF6');
    fillRR(c, 600, 16, 210, 6, 3, 'rgba(255,255,255,0.5)');
    fillRR(c, 700, 16, 6, 14, 2, '#FFFDF8');

    // 문턱 & 매트
    const mat = (x, y, w, h) => {
      fillRR(c, x, y, w, h, 4, '#EFE0CD');
      strokeRR(c, x, y, w, h, 4, 'rgba(196,168,138,0.55)', 1);
    };
    mat(276, 300, 48, 12);
    mat(390, 156, 12, 48);
    mat(590, 496, 12, 48);
    mat(760, 300, 48, 12);

    // 문 위 아치 장식
    ['276,300,48,12', '390,156,12,48', '590,496,12,48', '760,300,48,12'].forEach((s) => {
      const [x, y, w, h] = s.split(',').map(Number);
      fillRR(c, x + 2, y + 2, w - 4, h - 4, 3, 'rgba(255,253,246,0.55)');
    });
  }

  function drawRoomLabels(c) {
    const conf = [
      ['work', 42, 320, '#F6E3C9'],
      ['meet', 42, 38, '#F7E7D2'],
      ['pantry', 700, 320, '#E9F1E4'],
      ['reception', 414, 96, '#F9E9E4']
    ];
    conf.forEach(([id, x, y, color]) => {
      const room = ROOMS[id];
      c.save();
      c.globalAlpha = 0.98;
      const w = id === 'reception' ? 118 : 100;
      fillRR(c, x, y, w, 24, 9, 'rgba(255,253,248,0.94)');
      strokeRR(c, x, y, w, 24, 9, 'rgba(198,176,152,0.7)', 1.2);
      fillEllipse(c, x + 12, y + 12, 4.4, 4.4, color);
      text(c, room.label, x + 22, y + 12.5, { size: 12.4, weight: 800, color: '#63513F', align: 'left' });
      c.restore();
      text(c, room.sub, x + 3, y + 35, { size: 8.4, weight: 700, color: 'rgba(140,118,98,0.8)', align: 'left' });
    });
  }

  function drawBackground() {
    const c = bgx;
    if (!c) return;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, bg.width, bg.height);
    c.setTransform(scale, 0, 0, scale, 0, 0);

    // 전체 바닥
    fillRR(c, 0, 0, WORLD_W, WORLD_H, 0, '#F1E7D9');
    fillRR(c, 16, 16, 928, 648, 14, '#EFE3D4');

    drawReception(c);
    drawMeetRoom(c);
    drawWorkRoom(c);
    drawPantry(c);
    Object.values(ROOMS).forEach((r) => {
      strokeRR(c, r.x, r.y, r.w, r.h, 6, 'rgba(190,164,136,0.35)', 1.6);
    });
    drawWalls(c);
    drawRoomLabels(c);

    // 부드러운 비네트
    const g = c.createRadialGradient(WORLD_W / 2, WORLD_H / 2, WORLD_H * 0.35, WORLD_W / 2, WORLD_H / 2, WORLD_H * 0.86);
    g.addColorStop(0, 'rgba(120,95,70,0)');
    g.addColorStop(1, 'rgba(120,95,70,0.10)');
    c.fillStyle = g;
    c.fillRect(0, 0, WORLD_W, WORLD_H);
  }

  /* ---------------- 6. 캐릭터 그리기 ---------------- */

  const bubbleCache = new Map();

  function statusBubble(c, a, t) {
    const label = STATE_LABEL[a.state] || '대기 중';
    const emoji = STATE_EMOJI[a.state] || '';
    const txt = `${emoji} ${label}`;
    const key = a.state;
    let w = bubbleCache.get(key);
    if (!w) {
      c.save();
      c.font = '700 10.5px "Pretendard", -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
      w = c.measureText(txt).width + 14;
      c.restore();
      bubbleCache.set(key, w);
    }
    const bx = a.x, by = Math.max(26, a.y - 102 - (a.desk % 2) * 8);
    c.save();
    c.globalAlpha = a.state === 'idle' ? 0.72 : 1;
    fillRR(c, bx - w / 2, by - 10, w, 19, 9, 'rgba(255,253,248,0.95)');
    strokeRR(c, bx - w / 2, by - 10, w, 19, 9, 'rgba(206,186,166,0.7)', 1);
    // 꼬리
    c.beginPath();
    c.moveTo(bx - 3.5, by + 9);
    c.lineTo(bx, by + 14.5);
    c.lineTo(bx + 3.5, by + 9);
    c.closePath();
    c.fillStyle = 'rgba(255,253,248,0.95)';
    c.fill();
    c.strokeStyle = 'rgba(206,186,166,0.7)';
    c.lineWidth = 1;
    c.stroke();
    c.font = '700 10.5px "Pretendard", -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    c.fillStyle = '#7A6555';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(txt, bx, by + 0.5);
    c.restore();

    // 상태별 부가 효과
    if (a.state === 'slack') {
      c.save();
      c.font = '700 11px "Pretendard", sans-serif';
      c.fillStyle = 'rgba(150,132,116,0.85)';
      c.textAlign = 'center';
      const zy = a.y - 52 - Math.sin(t * 1.6 + a.phase) * 2;
      c.fillText('z', a.x + 16, zy + 4);
      c.font = '700 8px "Pretendard", sans-serif';
      c.fillText('z', a.x + 22, zy - 4);
      c.restore();
    }
  }

  function drawAgent(c, a, t) {
    const footX = a.x;
    const footY = a.y;
    const sleeping = a.state === 'slack';
    const working = a.state === 'work';
    const meet = a.state === 'meet';
    const resting = a.state === 'rest';
    const lift = a.moving
      ? Math.abs(Math.sin(t * 9 + a.phase)) * 2.4
      : Math.sin(t * 2.2 + a.phase) * 0.9;
    const headTop = footY - SPRITE_WORLD_H * 0.84 - lift;

    c.save();

    // 팀 색 무대 + 발밑 그림자
    c.globalAlpha = sleeping ? 0.3 : 0.55;
    fillEllipse(c, footX, footY + 1, 21, 7.2, TEAM[a.team].soft);
    c.globalAlpha = 1;
    fillEllipse(c, footX, footY + 1, 14.5, 5.2, `rgba(126,100,80,${a.moving ? 0.10 : 0.15})`);

    // 선택 표시
    if (selectedId === a.id) {
      c.save();
      c.strokeStyle = 'rgba(238,161,132,0.9)';
      c.lineWidth = 2;
      c.setLineDash([4, 4]);
      c.beginPath();
      c.ellipse(footX, footY + 2, 32, 13, 0, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
      c.restore();
    }

    // 동화책 스프라이트 (걷는 방향으로 좌우 반전 · 통통 바운스 · 살랑 기울기 · 숨쉬기)
    drawSprite(c, a, footX, footY, lift, t);

    // 열일 중: 반짝 스파클
    if (working) {
      const tw = 0.5 + 0.5 * Math.sin(t * 3 + a.phase);
      c.save();
      c.lineCap = 'round';
      c.strokeStyle = TEAM[a.team].accent;
      c.lineWidth = 1.4;
      c.globalAlpha = 0.25 + 0.45 * tw;
      const sx = footX + 26, sy = headTop + 10;
      c.beginPath();
      c.moveTo(sx - 2.8, sy); c.lineTo(sx + 2.8, sy);
      c.moveTo(sx, sy - 2.8); c.lineTo(sx, sy + 2.8);
      c.stroke();
      c.globalAlpha = 0.15 + 0.35 * (1 - tw);
      const sx2 = footX - 28, sy2 = headTop + 24;
      c.beginPath();
      c.moveTo(sx2 - 2, sy2); c.lineTo(sx2 + 2, sy2);
      c.moveTo(sx2, sy2 - 2); c.lineTo(sx2, sy2 + 2);
      c.stroke();
      c.restore();
    }

    // 휴식 중: 따뜻한 커피 + 김
    if (resting) {
      const cx = footX - 7, cy = footY - 30;
      c.save();
      fillRR(c, cx, cy, 11, 12, 3, '#F7E6D2');
      rrPath(c, cx, cy, 11, 12, 3);
      c.strokeStyle = '#8B6444';
      c.lineWidth = 1.4;
      c.stroke();
      fillEllipse(c, cx + 5.5, cy + 2, 4, 1.5, '#6F4728');
      c.beginPath();
      c.arc(cx + 11.4, cy + 5.6, 3, -1.05, 1.05);
      c.stroke();
      c.globalAlpha = 0.35 + 0.3 * Math.sin(t * 1.8 + a.phase);
      c.strokeStyle = '#C9B6A0';
      c.lineWidth = 1.1;
      c.beginPath();
      c.moveTo(cx + 3.4, cy - 2);
      c.quadraticCurveTo(cx + 6, cy - 6, cx + 3.4, cy - 9.8);
      c.stroke();
      c.beginPath();
      c.moveTo(cx + 7, cy - 3);
      c.quadraticCurveTo(cx + 9.6, cy - 7, cx + 7, cy - 10.4);
      c.globalAlpha *= 0.7;
      c.stroke();
      c.restore();
    }

    // 회의 중: 머리 위 말풍선 점
    if (meet) {
      c.save();
      for (let i = 0; i < 3; i++) {
        const ph = t * 2 + i * 0.7;
        c.globalAlpha = 0.3 + 0.45 * (0.5 + 0.5 * Math.sin(ph));
        fillEllipse(c, footX - 5 + i * 5, headTop - 5, 1.8, 1.8, '#9C8FD0');
      }
      c.restore();
    }

    // AI 팀: 머리 위 작은 불빛
    if (a.ai) {
      const gx = footX, gy = headTop - 3;
      c.save();
      c.strokeStyle = TEAM.ai.accent;
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(gx, gy - 1.5);
      c.lineTo(gx, gy - 6);
      c.stroke();
      c.globalAlpha = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 4 + a.phase));
      fillEllipse(c, gx, gy - 8.4, 2.6, 2.6, TEAM.ai.accent);
      c.restore();
    }

    statusBubble(c, a, t);
    c.restore();
  }

  function drawSprite(c, a, footX, footY, lift, t) {
    const sleeping = a.state === 'slack';
    const img = spriteOf(a, sleeping);
    if (!img) {
      text(c, a.emoji, footX, footY - 22, { size: 26, align: 'center' });
      return;
    }
    const size = SPRITE_WORLD_H;
    const tilt = a.moving
      ? Math.sin(t * 9 + a.phase) * 0.05
      : Math.sin(t * 1.5 + a.phase) * 0.015;
    const breathe = 1 + Math.sin(t * 2.1 + a.phase) * 0.013;

    c.save();
    c.translate(footX, footY - lift);
    c.rotate(tilt);
    c.scale(a.dir === -1 ? -1 : 1, breathe);
    c.globalAlpha = sleeping ? 0.96 : 1;
    c.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in c) c.imageSmoothingQuality = 'high';
    c.drawImage(img, -size / 2, -size * SPRITE_BASELINE, size, size);
    c.restore();
  }

  /* ---------------- 7. 이동 & 상태 머신 ---------------- */

  function roomAt(x, y) {
    for (const id in ROOMS) {
      const r = ROOMS[id];
      if (x >= r.x - 14 && x <= r.x + r.w + 14 && y >= r.y - 14 && y <= r.y + r.h + 14) return id;
    }
    let best = 'work', bd = Infinity;
    for (const id in ROOMS) {
      const r = ROOMS[id];
      const d = Math.hypot(x - (r.x + r.w / 2), y - (r.y + r.h / 2));
      if (d < bd) { bd = d; best = id; }
    }
    return best;
  }

  function doorChain(from, to) {
    if (from === to) return [];
    const adj = {};
    DOORS.forEach((d) => {
      (adj[d.a] = adj[d.a] || []).push({ to: d.b, door: d });
      (adj[d.b] = adj[d.b] || []).push({ to: d.a, door: d });
    });
    const prev = { [from]: null };
    const queue = [from];
    while (queue.length) {
      const cur = queue.shift();
      if (cur === to) break;
      (adj[cur] || []).forEach((e) => {
        if (!(e.to in prev)) { prev[e.to] = { room: cur, door: e.door }; queue.push(e.to); }
      });
    }
    const chain = [];
    let cur = to;
    while (prev[cur]) { chain.unshift(prev[cur].door); cur = prev[cur].room; }
    return chain;
  }

  function planRoute(fx, fy, tx, ty) {
    const from = roomAt(fx, fy);
    const to = roomAt(tx, ty);
    if (from === to) return [{ x: tx, y: ty }];
    const chain = doorChain(from, to);
    const pts = [];
    let cur = from;
    chain.forEach((d) => {
      const sideA = d.a === cur;
      pts.push(sideA ? d.pA : d.pB);
      pts.push(sideA ? d.pB : d.pA);
      cur = sideA ? d.b : d.a;
    });
    pts.push({ x: tx, y: ty });
    return pts;
  }

  function seatFor(a, state) {
    if (state === 'work') {
      const d = DESKS[a.desk];
      const y = a.desk < 4 ? d.y - DESK_SEAT : d.y + DESK_H + DESK_SEAT;
      return { x: d.x + DESK_W / 2, y };
    }
    if (state === 'meet') {
      const ang = -Math.PI / 2 + (a.desk * Math.PI * 2) / 8;
      return {
        x: MEET_CENTER.x + Math.cos(ang) * MEET_CHAIR_RX,
        y: MEET_CENTER.y + Math.sin(ang) * MEET_CHAIR_RY + 2
      };
    }
    if (state === 'slack') return SOFA_SEATS[a.desk % SOFA_SEATS.length];
    if (state === 'rest') return COFFEE_SPOTS[a.desk % COFFEE_SPOTS.length];
    return pick(SPOTS[pick(['work', 'meet', 'pantry', 'reception'])]);
  }

  function goState(a, state) {
    a.state = state;
    const p = seatFor(a, state);
    a.path = planRoute(a.x, a.y, p.x, p.y);
    a.tx = p.x; a.ty = p.y;
    a.moving = a.path.length > 0;
  }

  function decide(a) {
    if (a.calledUntil > Date.now()) return;
    const r = Math.random();
    if (a.energy < 20) return goState(a, 'rest');
    if (a.fatigue > 80) return goState(a, 'slack');
    if (a.energy > 82 && r < 0.5) return goState(a, 'work');
    if (a.fatigue > 60 && r < 0.55) return goState(a, 'slack');
    if (r < 0.5) goState(a, 'work');
    else if (r < 0.72) goState(a, 'idle');
    else if (r < 0.86) goState(a, 'rest');
    else goState(a, 'meet');
    a.nextDecide = Date.now() + 18000 + Math.random() * 40000;
  }

  function tickStats() {
    const inMeeting = agents.filter((a) => a.state === 'meet').length;

    agents.forEach((a) => {
      const dt = 1;
      switch (a.state) {
        case 'work':
          a.focus = clamp(a.focus + 1.1 * dt, 0, 100);
          a.energy = clamp(a.energy - 1.0 * dt, 0, 100);
          a.fatigue = clamp(a.fatigue + 0.95 * dt, 0, 100);
          break;
        case 'meet':
          a.focus = clamp(a.focus + 0.5 * dt, 0, 100);
          a.energy = clamp(a.energy - 0.55 * dt, 0, 100);
          a.fatigue = clamp(a.fatigue + 0.45 * dt, 0, 100);
          break;
        case 'rest':
          a.focus = clamp(a.focus - 0.5 * dt, 0, 100);
          a.energy = clamp(a.energy + 2.3 * dt, 0, 100);
          a.fatigue = clamp(a.fatigue - 2.1 * dt, 0, 100);
          break;
        case 'slack':
          a.focus = clamp(a.focus - 0.7 * dt, 0, 100);
          a.energy = clamp(a.energy + 1.5 * dt, 0, 100);
          a.fatigue = clamp(a.fatigue - 1.4 * dt, 0, 100);
          break;
        default:
          a.focus = clamp(a.focus - 0.2 * dt, 0, 100);
          a.energy = clamp(a.energy - 0.15 * dt, 0, 100);
          a.fatigue = clamp(a.fatigue - 0.2 * dt, 0, 100);
      }

      if (!a.moving && Date.now() > a.nextDecide) decide(a);
      if (a.calledUntil && Date.now() > a.calledUntil && a.state !== 'meet') {
        a.calledUntil = 0;
        a.nextDecide = Date.now() + 4000;
      }
    });

    // 주기적 동기 회의
    if (inMeeting === 0 && Math.random() < 0.06) {
      const few = agents.filter((a) => !a.calledUntil).sort(() => Math.random() - 0.5).slice(0, 3);
      few.forEach((a) => goState(a, 'meet'));
    }

    updateStaffCards();
    els.meetingChip.hidden = agents.filter((a) => a.state === 'meet').length < 3;
  }

  /* ---------------- 7-1. 답장 종이비행기 (✉️) ---------------- */

  // 비서가 답장을 마치면 사무실 캔버스에서 아래 채팅 쪽으로 종이비행기가 날아간다
  const planes = [];
  const PLANE_GLOW = 'rgba(255,214,150,';

  function launchPlane(agentId, duration) {
    const a = byId(agentId) || agents.find((x) => x.state === 'work') || agents[0];
    if (!a) return;
    const sx = a.x;
    const sy = a.y - SPRITE_WORLD_H * 0.74;
    const ex = clamp(sx * 0.52 + WORLD_W * 0.24, 70, WORLD_W - 70);
    const ey = WORLD_H + 30;
    planes.push({
      sx, sy,
      cx: sx + (ex - sx) * 0.18,
      cy: sy + (ey - sy) * 0.42,
      ex, ey,
      t0: performance.now(),
      dur: duration || 1250
    });
    if (planes.length > 5) planes.shift();
  }

  function planePoint(p, u) {
    const v = 1 - u;
    return {
      x: v * v * p.sx + 2 * v * u * p.cx + u * u * p.ex,
      y: v * v * p.sy + 2 * v * u * p.cy + u * u * p.ey
    };
  }

  function drawPlanes(c, now) {
    if (!planes.length) return;
    for (let i = planes.length - 1; i >= 0; i -= 1) {
      const p = planes[i];
      const k = (now - p.t0) / p.dur;
      if (k >= 1) { planes.splice(i, 1); continue; }
      const step = Math.max(0.02, k);
      const head = planePoint(p, step);
      const ahead = planePoint(p, Math.min(1, step + 0.02));
      const ang = Math.atan2(ahead.y - head.y, ahead.x - head.x);
      const fadeIn = Math.min(1, k / 0.12);

      c.save();
      // 점선 꼬리 (크림색 바닥에서도 보이게 따뜻한 모래색)
      const tailFrom = Math.max(0, step - 0.45);
      const span = Math.max(0.001, step - tailFrom);
      for (let u = tailFrom; u < step; u += 0.026) {
        const q = planePoint(p, u);
        const f = (u - tailFrom) / span;
        c.globalAlpha = (0.12 + f * 0.55) * fadeIn;
        fillEllipse(c, q.x, q.y, 1.5 + f * 2.4, 1.5 + f * 2.4, '#EFCFA0');
      }

      // 비행기 본체
      c.translate(head.x, head.y);
      c.rotate(ang);
      const glow = c.createRadialGradient(0, 0, 1, 0, 0, 30);
      glow.addColorStop(0, `${PLANE_GLOW}0.9)`);
      glow.addColorStop(0.55, `${PLANE_GLOW}0.35)`);
      glow.addColorStop(1, `${PLANE_GLOW}0)`);
      c.globalAlpha = 0.95 * fadeIn;
      c.fillStyle = glow;
      c.beginPath(); c.arc(0, 0, 30, 0, Math.PI * 2); c.fill();

      // 바닥에 지는 그림자
      c.globalAlpha = 0.2 * fadeIn;
      fillEllipse(c, 1, 5, 14, 4.6, '#8B7355');

      c.globalAlpha = fadeIn;
      c.beginPath();
      c.moveTo(20, 0);
      c.lineTo(-12, -12);
      c.lineTo(-5, 0);
      c.lineTo(-12, 12);
      c.closePath();
      c.fillStyle = '#FFFFFF';
      c.fill();
      c.strokeStyle = '#8E7663';
      c.lineWidth = 1.6;
      c.lineJoin = 'round';
      c.stroke();
      // 접힌 선
      c.beginPath(); c.moveTo(-5, 0); c.lineTo(20, 0);
      c.strokeStyle = 'rgba(142,118,99,0.85)'; c.lineWidth = 1.1; c.stroke();
      c.restore();
    }
  }

  /* ---------------- 8. 렌더 루프 ---------------- */

  let lastFrame = performance.now();

  function frame(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    const t = now / 1000;

    // 오피스 탭이 보이지 않을 때는 그리지 않는다 (배터리 절약)
    if (els.officeView.hidden) {
      requestAnimationFrame(frame);
      return;
    }

    if (bg.width < 40 || canvas.width < 40) resizeCanvas();

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (bg.width >= 40 && bg.height >= 40) ctx.drawImage(bg, 0, 0);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    // 이동
    agents.forEach((a) => {
      if (!a.path.length) { a.moving = false; return; }
      const target = a.path[0];
      const dx = target.x - a.x;
      const dy = target.y - a.y;
      const dist = Math.hypot(dx, dy);
      const stepLen = a.speed * dt;
      if (dist <= Math.max(1.4, stepLen)) {
        a.x = target.x; a.y = target.y;
        a.path.shift();
        if (!a.path.length) a.moving = false;
      } else {
        a.x += (dx / dist) * stepLen;
        a.y += (dy / dist) * stepLen;
        a.moving = true;
        if (Math.abs(dx) > 0.4) a.dir = dx > 0 ? 1 : -1;
      }
    });

    // y 순서로 그리기
    agents.slice().sort((p, q) => p.y - q.y).forEach((a) => drawAgent(ctx, a, t));

    // 답장 종이비행기 (비행기 그리기 문제가 생겨도 사무실 렌더링은 멈추지 않게)
    try {
      drawPlanes(ctx, now);
    } catch (e) { planes.length = 0; }

    requestAnimationFrame(frame);
  }

  /* ---------------- 9. 비서진 카드 UI ---------------- */

  const cards = new Map();

  function buildStaffCards() {
    els.staffGrid.innerHTML = '';
    AGENTS.forEach((def) => {
      const a = byId(def.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'staff';
      btn.dataset.id = def.id;
      btn.setAttribute('aria-label', `${a.name} ${a.animal} · ${a.role} 불러오기`);
      btn.innerHTML = `
        <span class="staff-face">${portraitHtml(a, 'sprite-portrait')}</span>
        <span class="staff-main">
          <span class="staff-line1">
            <span class="staff-name">${escapeHtml(a.name)}</span>
            <span class="pill"></span>
          </span>
          <span class="staff-line2">${escapeHtml(a.animal)} · ${escapeHtml(a.role)}${a.badge ? ` · ${escapeHtml(a.badge)}` : ''}</span>
          <span class="bars">
            <span class="bar-row"><span class="bar-label">집중</span><span class="bar bar-focus"><i></i></span></span>
            <span class="bar-row"><span class="bar-label">에너지</span><span class="bar bar-energy"><i></i></span></span>
            <span class="bar-row"><span class="bar-label">피로도</span><span class="bar bar-fatigue"><i></i></span></span>
          </span>
        </span>`;
      btn.addEventListener('click', () => selectAgent(a.id, true));
      els.staffGrid.appendChild(btn);
      cards.set(def.id, {
        root: btn,
        pill: btn.querySelector('.pill'),
        focus: btn.querySelector('.bar-focus > i'),
        energy: btn.querySelector('.bar-energy > i'),
        fatigue: btn.querySelector('.bar-fatigue > i')
      });
    });
  }

  function updateStaffCards() {
    agents.forEach((a) => {
      const card = cards.get(a.id);
      if (!card) return;
      card.pill.className = `pill ${STATE_PILL[a.state]}`;
      card.pill.textContent = STATE_LABEL[a.state];
      card.focus.style.width = `${Math.round(a.focus)}%`;
      card.energy.style.width = `${Math.round(a.energy)}%`;
      card.fatigue.style.width = `${Math.round(a.fatigue)}%`;
      card.root.classList.toggle('is-selected', selectedId === a.id);
    });
  }

  function selectAgent(id, mentionIt) {
    selectedId = id;
    updateStaffCards();
    const a = byId(id);
    if (!a) return;
    if (mentionIt) insertMention(a.name);
    els.officeHint.textContent = `${a.emoji} ${a.name} · ${STATE_LABEL[a.state]} · ${a.role}`;
  }

  /* ---------------- 10. 멘션 & 채팅 ---------------- */

  function buildChips() {
    els.chips.innerHTML = '';
    const all = document.createElement('button');
    all.type = 'button';
    all.className = 'chip chip-all';
    all.textContent = '@전체';
    all.addEventListener('click', () => { insertMention('전체'); });
    els.chips.appendChild(all);
    AGENTS.forEach((a) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.textContent = `${a.emoji} @${a.name}`;
      chip.addEventListener('click', () => selectAgent(a.id, true));
      els.chips.appendChild(chip);
    });
  }

  function insertMention(name) {
    const input = els.input;
    const token = `@${name} `;
    if (input.value.includes(`@${name}`)) {
      input.focus();
      const end = input.value.length;
      try { input.setSelectionRange(end, end); } catch (e) { /* noop */ }
      return;
    }
    const start = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
    const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : start;
    const before = input.value.slice(0, start);
    const after = input.value.slice(end);
    const glue = before && !/\s$/.test(before) ? ' ' : '';
    input.value = before + glue + token + after;
    const pos = (before + glue + token).length;
    input.focus();
    try { input.setSelectionRange(pos, pos); } catch (e) { /* noop */ }
    els.stageTip.classList.add('hide');
  }

  function scrollChat() {
    els.chatLog.scrollTop = els.chatLog.scrollHeight;
  }

  // v6.3 — 오피스 탭에 들어올 때는 늘 '가장 최근 대화'(맨 아래)로.
  //   탭이 숨겨져 있으면 chat-log 높이가 0이라 scrollTop 이 0(위)에 머무르고,
  //   스프라이트·글꼴이 늦게 도착하면 높이가 또 바뀌므로 몇 번 더 맞춰 준다.
  function pinChatBottom() {
    const log = els.chatLog;
    if (!log) return;
    const jump = () => {
      const prev = log.style.scrollBehavior;
      log.style.scrollBehavior = 'auto'; // 부드러운 스크롤에 머물지 않고 바로 맨 아래로
      log.scrollTop = log.scrollHeight;
      log.style.scrollBehavior = prev;
    };
    jump();
    requestAnimationFrame(jump);
    [60, 240, 600, 1200].forEach((ms) => window.setTimeout(jump, ms));
  }

  function addMessage({ role, agentId, text, system, sources, searchNote, briefId }) {
    const wrap = document.createElement('div');
    if (system) {
      wrap.className = 'msg msg-sys';
      wrap.innerHTML = `<div class="bubble">${escapeHtml(text)}</div>`;
      els.chatLog.appendChild(wrap);
      scrollChat();
      return wrap;
    }
    if (role === 'user') {
      wrap.className = 'msg msg-user';
      wrap.innerHTML = `<div class="bubble">${formatMessage(text)}</div>`;
    } else {
      const a = byId(agentId);
      const badge = a && a.badge ? `<b class="who-badge">🔎 ${escapeHtml(a.badge)}</b>` : '';
      wrap.className = 'msg msg-bot';
      wrap.innerHTML = `
        <div class="avatar">${a ? portraitHtml(a, 'sprite-portrait') : '🤖'}</div>
        <div class="msg-body">
          <div class="msg-who">${escapeHtml(a ? a.name : '비서실')} <span>${escapeHtml(a ? a.role : '')}</span>${badge}</div>
          <div class="bubble">${formatMessage(text)}</div>
          ${sourceChipsHtml(sources, searchNote)}
        </div>`;
      // 답변마다 '보드에 저장' 버튼 (v4)
      // v7.3 — 피드가 넣은 캘리 체크사항 말풍선은 저장 대상이 아니라 버튼 없이 (로그 안에 다 들어오게)
      const bodyEl = wrap.querySelector('.msg-body');
      if (bodyEl && !briefId) {
        const tools = document.createElement('div');
        tools.className = 'bubble-tools';
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'btn-save-board';
        saveBtn.textContent = '📌 보드에 저장';
        saveBtn.setAttribute('aria-label', '이 답변을 카테고리 보드에 저장');
        saveBtn.addEventListener('click', () => {
          openSaveBoard({ text, agentId: a ? a.id : 'plan', button: saveBtn });
        });
        tools.appendChild(saveBtn);
        bodyEl.appendChild(tools);
      }
    }
    els.chatLog.appendChild(wrap);
    scrollChat();
    return wrap;
  }

  function addTyping(agentId) {
    const a = byId(agentId);
    const wrap = document.createElement('div');
    wrap.className = 'msg msg-bot';
    wrap.innerHTML = `
      <div class="avatar">${a ? portraitHtml(a, 'sprite-portrait') : '🤖'}</div>
      <div class="msg-body">
        <div class="msg-who">${escapeHtml(a ? a.name : '비서실')} <span>${escapeHtml(a ? a.role : '')}</span></div>
        <div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>
      </div>`;
    els.chatLog.appendChild(wrap);
    scrollChat();
    return wrap;
  }

  function saveChat() {
    try {
      localStorage.setItem(CHAT_STORE, JSON.stringify(chat.slice(-120)));
    } catch (e) { /* noop */ }
  }

  function renderChatHistory() {
    els.chatLog.innerHTML = '';
    if (!chat.length) {
      addMessage({ system: true, text: '🏡 사무실에 8명의 동물 비서가 출근했어요. @이름으로 불러보세요!' });
      return;
    }
    chat.forEach((m) => {
      if (m.role === 'user') addMessage({ role: 'user', text: m.text });
      else addMessage({ role: 'assistant', agentId: m.agentId, text: m.text, sources: m.sources, searchNote: m.searchNote, briefId: m.briefId });
    });
    scrollChat();
    pinChatBottom();
  }

  /* ---- v7.3 — 캘리가 보고하는 '오늘 밤 중요한 체크사항' (피드 officeBriefing) ---- */

  // 피드의 officeBriefing { id, at, items[] } 을 다듬는다 — 아이템은 최대 3개까지
  function normalizeOfficeBriefing(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = clip(raw.id || raw.at || '', 40);
    const items = (Array.isArray(raw.items) ? raw.items : [])
      .map((it) => {
        const text = typeof it === 'string'
          ? it
          : (it && typeof it === 'object' ? (it.text || it.title || it.label || '') : '');
        return clip(String(text).replace(/\s+/g, ' ').trim(), 160);
      })
      .filter(Boolean)
      .slice(0, 3);
    if (!id || !items.length) return null;
    return { id, at: clip(raw.at || '', 30), items };
  }

  // '2026-11-30T23:50:00+09:00' → '11/30 23:50'
  function officeBriefingWhen(at) {
    const m = String(at || '').match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/);
    if (!m) return '';
    return `${Number(m[2])}/${Number(m[3])} ${m[4]}:${m[5]}`;
  }

  function officeBriefingText(b) {
    const when = officeBriefingWhen(b.at);
    // 말풍선이 오피스 채팅 로그(264px) 안에 한 번에 들어오도록 머리는 한 줄, 빈 줄 없이
    const head = `📋 오늘 밤 체크사항 ${b.items.length}건${when ? ` · ${when}` : ''}`;
    const lines = b.items.map((t, i) => `${i + 1}. ${t}`);
    return [head, ...lines].join('\n');
  }

  // 같은 id 는 한 번만 — 새 id 일 때만 캘리 말풍선을 채팅에 남긴다
  function applyOfficeBriefing(raw) {
    const b = normalizeOfficeBriefing(raw);
    if (!b) return false;
    if (board.officeBriefingId === b.id) return false;
    if (chat.some((m) => m && m.briefId === b.id)) {
      board.officeBriefingId = b.id;
      return false;
    }
    chat.push({ role: 'assistant', agentId: 'plan', text: officeBriefingText(b), briefId: b.id, briefAt: b.at });
    if (chat.length > 120) chat = chat.slice(-120);
    board.officeBriefingId = b.id;
    saveChat();
    return true;
  }

  function parseMentions(raw) {
    const text = raw.trim();
    const whole = /@?\s*전체|모두\s*불러|다\s*모여/.test(text) && /전체/.test(text);
    if (whole) return { all: true, list: agents.slice() };
    const list = [];
    agents.forEach((a) => {
      if (new RegExp(`@?\\s*${a.name}`).test(text)) list.push(a);
    });
    return { all: false, list };
  }

  /* ---------------- 11. 제미나이 연결 ---------------- */

  function getKey() { return apiKey; }
  function getModel() { return model || MODEL_CANDIDATES[0]; }

  function buildPrompt(userText, responders) {
    const recent = chat.slice(-8).map((m) => {
      if (m.role === 'user') return `사용자: ${m.text}`;
      const a = byId(m.agentId);
      return `${a ? a.name : '비서'}: ${m.text}`;
    }).join('\n');
    return [
      `지금은 ${nowStr()} (한국 시간)이다.`,
      recent ? `[최근 사무실 대화]\n${recent}` : '',
      `[사용자의 새 메시지]\n${userText}`,
      responders.length > 1 && !wholeTeam(responders)
        ? '위 메시지에 회의 참석자들이 각자 한 줄씩 답한다.'
        : ''
    ].filter(Boolean).join('\n\n');
  }

  const wholeTeam = (list) => list.length === agents.length;

  function systemFor(responders) {
    if (responders.length === 1) {
      const one = responders[0];
      return [one.persona, one.search ? SEARCH_GUIDE : '', COMMON_RULES].filter(Boolean).join('\n\n');
    }
    if (wholeTeam(responders)) {
      return [
        "너는 지금 '합동 비서실' 회의실에 모인 여덟 명의 비서 팀이다.",
        '참석자와 담당: 캘리(일정·메일), 보듬이(육아·가족), 알뜰이(가계·카드), 나들이(여행·맛집), 피붕이(앱테크), 택배냥(구매확정·리뷰), 탐정이(리서치·분석), 펜구(문서·초안).',
        '사용자의 요청에 대해 각자 담당 관점에서 "이름: 한 줄" 형식으로 짧게 말하고, 마지막에 "회의 결론: ..." 한 줄로 정리한다. 전체 12줄을 넘기지 않고, 관계없는 사람은 건너뛴다.',
        COMMON_RULES
      ].join('\n');
    }
    const names = responders.map((a) => `${a.name}(${a.role})`).join(', ');
    return [
      `너는 '합동 비서실'에서 회의 중인 비서들이다. 참석자: ${names}.`,
      '각자 자기 담당 관점에서 "이름: 한 줄" 형식으로 아주 짧게 답하고, 마지막에 "정리: ..." 한 줄을 붙인다. 6줄을 넘기지 않는다.',
      COMMON_RULES
    ].join('\n');
  }

  // tools/google_search 를 지원하지 않는 모델·키가 돌려주는 400 응답을 알아본다
  const TOOL_ERROR_RE = /google_?search|google search|tools?\b|tool config|function ?call|grounding|citation|not supported|unsupported|unknown name/i;

  function buildGeminiBody({ system, prompt, maxTokens, search }) {
    const body = {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.95, topP: 0.95, maxOutputTokens: maxTokens || 700 }
    };
    if (search) body.tools = [{ google_search: {} }];
    return body;
  }

  async function postGemini(modelName, key, body, timeoutMs) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(key)}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs || 35000);
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl.signal
      });
    } catch (err) {
      clearTimeout(timer);
      if (err && err.name === 'AbortError') throw new Error('TIMEOUT');
      throw new Error('NETWORK');
    }
    clearTimeout(timer);
    let data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    return { res, data };
  }

  // groundingMetadata.groundingChunks → 출처 목록 (중복 제거, 최대 6개)
  function extractSources(cand) {
    const meta = (cand && cand.groundingMetadata) || {};
    const chunks = Array.isArray(meta.groundingChunks) ? meta.groundingChunks : [];
    const seen = new Set();
    const out = [];
    chunks.forEach((chunk) => {
      const web = chunk && chunk.web;
      const uri = web && typeof web.uri === 'string' ? web.uri.trim() : '';
      if (!/^https?:\/\//i.test(uri) || seen.has(uri)) return;
      seen.add(uri);
      const domain = web.domain ? String(web.domain).replace(/^www\./, '') : '';
      const title = (web.title && String(web.title).trim()) || domain || '출처';
      out.push({ uri, title, domain });
    });
    return out.slice(0, 6);
  }

  async function callGemini({ system, prompt, maxTokens, search }) {
    const key = getKey();
    if (!key) throw new Error('NOKEY');

    const wantSearch = !!search;
    const searchBody = wantSearch ? buildGeminiBody({ system, prompt, maxTokens, search: true }) : null;
    const plainBody = buildGeminiBody({ system, prompt, maxTokens, search: false });

    const order = [getModel(), ...MODEL_CANDIDATES.filter((m) => m !== getModel())];
    let lastError = '';
    let searchDropped = false;

    for (const m of order) {
      const attempts = wantSearch ? 2 : 1;
      for (let attempt = 0; attempt < attempts; attempt += 1) {
        const usedSearch = wantSearch && attempt === 0;
        const { res, data } = await postGemini(m, key, usedSearch ? searchBody : plainBody, usedSearch ? 45000 : 35000);
        const msg = (data && data.error && data.error.message) || `HTTP ${ res && res.status }`;

        if (res && res.ok && data && data.candidates) {
          const cand = data.candidates[0] || {};
          const parts = (cand.content && cand.content.parts) || [];
          const text = parts.map((p) => p.text || '').join('').trim();
          if (!text) {
            lastError = cand.finishReason === 'SAFETY' ? 'BLOCKED' : 'EMPTY';
            break; // 다음 모델로
          }
          try { localStorage.setItem(MODEL_STORE, m); } catch (e) { /* noop */ }
          model = m;
          els.modelSelect.value = MODEL_CANDIDATES.includes(m) ? m : els.modelSelect.value;
          return {
            text,
            model: m,
            sources: usedSearch ? extractSources(cand) : [],
            searched: usedSearch,
            note: wantSearch && !usedSearch && searchDropped ? '검색 도구를 쓸 수 없어 학습된 지식으로 답했어요' : ''
          };
        }

        lastError = msg;
        if (res && (res.status === 401 || res.status === 403)) throw new Error('BADKEY');
        if (res && res.status === 429) throw new Error('QUOTA');
        if (res && res.status === 400 && /api key not valid|API_KEY_INVALID/i.test(msg)) throw new Error('BADKEY');

        // graceful fallback: 검색 토큰이 거부된 400 이면 같은 모델에 tools 없이 한 번만 재시도
        if (usedSearch && res && res.status === 400 && TOOL_ERROR_RE.test(msg)) {
          searchDropped = true;
          continue;
        }
        break; // 그 밖의 오류(404·모델 미지원 등)는 다음 모델로
      }
    }
    throw new Error(`FAIL:${lastError}`);
  }

  function friendlyError(err) {
    const code = String(err && err.message ? err.message : err);
    if (code === 'NOKEY') return '아직 제미나이 API 키가 없어서 대답을 못 했어요. 😢\n⚙️ 설정에서 키를 넣어 주시면 바로 진짜 대화가 시작돼요!';
    if (code === 'BADKEY') return 'API 키가 인증되지 않았어요. 🔑\n⚙️ 설정에서 키를 다시 확인하고 "연결 테스트"를 눌러 주세요.';
    if (code === 'QUOTA') return '오늘 무료 사용량을 다 쓴 것 같아요. 😴\n잠시 뒤에 다시 시도하거나, AI Studio에서 한도를 확인해 주세요.';
    if (code === 'TIMEOUT') return '대답이 너무 늦게 와서 그만 기다렸어요. ⏰\n잠시 뒤에 다시 말을 걸어 주세요.';
    if (code === 'NETWORK') return '인터넷 연결이 잠깐 끊긴 것 같아요. 📡\n연결을 확인하고 다시 보내 주세요.';
    if (code === 'BLOCKED') return '이 이야기는 제가 답하기 조심스러워요. 🙇\n다른 방식으로 다시 물어봐 주시겠어요?';
    if (code === 'EMPTY') return '대답이 비어서 왔어요. 한 번만 다시 말 걸어 주세요. 🙏';
    return `대답을 받아오지 못했어요. 🙇 (${code.replace('FAIL:', '')})`;
  }

  async function handleSend(raw) {
    const text = raw.trim();
    if (!text) return;

    const { all, list } = parseMentions(text);
    const responders = all ? agents.slice() : (list.length ? list : [byId('plan')]);

    chat.push({ role: 'user', text });
    addMessage({ role: 'user', text });
    saveChat();

    els.input.value = '';
    els.stageTip.classList.add('hide');

    // 상태 전환: 여러 명이면 회의실, 한 명이면 자기 자리
    const now = Date.now();
    responders.forEach((a) => {
      a.calledUntil = now + 75000;
      goState(a, responders.length > 1 ? 'meet' : 'work');
      a.nextDecide = now + 75000;
    });
    updateStaffCards();

    if (!getKey()) {
      const guide = responders.length > 1
        ? '지금은 제미나이 열쇠(API 키)가 아직 없어서, 여덟 명이 준비만 하고 있어요. 😳\n⚙️ 설정에서 API 키를 붙여넣고 저장하면, 회의실에서 진짜로 답해 드릴게요!'
        : `${responders[0].name} 담당(${responders[0].role}) 요청을 접수했어요! 📝\n다만 제미나이 열쇠(API 키)가 아직 없어서 대답을 만들 수 없어요. ⚙️ 설정에서 키를 넣어 주시면 바로 시작할게요.`;
      const a = responders[0];
      chat.push({ role: 'assistant', agentId: a.id, text: guide });
      addMessage({ role: 'assistant', agentId: a.id, text: guide });
      saveChat();
      launchPlane(a.id);
      openSettings(true);
      return;
    }

    busy += 1;
    els.send.disabled = true;
    const typingEl = addTyping(responders[0].id);

    try {
      const searchOn = responders.length === 1 && responders[0].id === 'analyst';
      const result = await callGemini({
        system: systemFor(responders),
        prompt: buildPrompt(text, responders),
        maxTokens: responders.length > 1 ? 900 : 700,
        search: searchOn
      });
      typingEl.remove();
      const replyAgent = responders[0];
      const entry = { role: 'assistant', agentId: replyAgent.id, text: result.text };
      if (result.sources && result.sources.length) entry.sources = result.sources;
      if (result.note) entry.searchNote = result.note;
      chat.push(entry);
      addMessage({ role: 'assistant', agentId: replyAgent.id, text: result.text, sources: entry.sources, searchNote: entry.searchNote });
      saveChat();
      launchPlane(replyAgent.id);
    } catch (err) {
      typingEl.remove();
      const msg = friendlyError(err);
      const replyAgent = responders[0];
      chat.push({ role: 'assistant', agentId: replyAgent.id, text: msg });
      addMessage({ role: 'assistant', agentId: replyAgent.id, text: msg });
      saveChat();
      if (String(err.message) === 'NOKEY') openSettings(true);
    } finally {
      busy -= 1;
      els.send.disabled = false;
      responders.forEach((a) => { a.calledUntil = Date.now() + 8000; });
    }
  }

  /* ---------------- 12. 카테고리 탭 · 리포트 보드 ---------------- */

  const pad2 = (n) => String(n).padStart(2, '0');

  const clip = (str, max) => {
    const s = String(str == null ? '' : str).replace(/\s+$/g, '');
    return s.length > max ? `${s.slice(0, max - 1)}…` : s;
  };

  function formatStamp(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    return `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())} (${days[d.getDay()]}) ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }

  function makeId() {
    return `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  }

  function laneLines(value, max) {
    const arr = Array.isArray(value) ? value : String(value || '').split('\n');
    return arr.map((l) => clip(String(l || '').replace(/\*\*/g, '').trim(), max)).filter(Boolean);
  }

  function normalizeMetrics(value) {
    if (!Array.isArray(value)) return [];
    return value.slice(0, 3).map((m) => {
      const item = (m && typeof m === 'object') ? m : {};
      // 피드마다 {label,value} 와 {k,v} 를 섞어 쓰므로 둘 다 받는다
      const rawLabel = item.label != null ? item.label : (item.k != null ? item.k : item.key);
      const rawValue = item.value != null ? item.value : (item.v != null ? item.v : item.val);
      return { label: clip(rawLabel != null ? rawLabel : '', 16), value: clip(rawValue != null ? rawValue : '', 22) };
    }).filter((m) => m.label || m.value);
  }

  // 피드·저장소·샘플을 모두 같은 모양의 리포트로 맞춘다
  function toReport(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const cat = CAT_ORDER.includes(raw.cat) ? raw.cat : (AUTO_MAP[raw.agent] || 'memo');
    const agent = AGENTS.some((a) => a.id === raw.agent) ? raw.agent : CATEGORIES[cat].agent;
    const title = clip(String(raw.title || raw.name || '').trim(), 80);
    if (!title) return null;
    const when = new Date(raw.at || raw.date || raw.createdAt || Date.now());
    const summary = laneLines(raw.summary || raw.desc || raw.description || [], 140).slice(0, 4);
    const body = clip(String(raw.body || raw.detail || raw.content || summary.join('\n')), 4000);
    return {
      id: typeof raw.id === 'string' && /^[\w-]{1,40}$/.test(raw.id) ? raw.id : makeId(),
      cat,
      agent,
      title,
      at: Number.isNaN(when.getTime()) ? new Date().toISOString() : when.toISOString(),
      tag: clip(String(raw.tag || CATEGORIES[cat].tag), 18),
      summary: summary.length ? summary : [title],
      metrics: normalizeMetrics(raw.metrics),
      body,
      sample: raw.sample === true,
      tone: ['peach', 'lav', 'mint', 'sky', 'pink'].includes(raw.tone) ? raw.tone : CATEGORIES[cat].tone
    };
  }

  function loadBoard() {
    let raw = null;
    try { raw = localStorage.getItem(BOARD_STORE); } catch (e) { raw = null; }
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          board.reports = (Array.isArray(parsed.reports) ? parsed.reports : [])
            .map((r) => toReport(r)).filter(Boolean)
            .sort((p, q) => new Date(q.at) - new Date(p.at))
            .slice(0, 200);
          // v6.0 — 예전 '육아·여행' 탭에 저장된 나들이(여행) 리포트는 새 📅 일정 탭으로 옮긴다
          board.reports.forEach((r) => {
            if (r.cat === 'care' && r.agent === 'travel') r.cat = 'schedule';
          });
          board.kpis = (parsed.kpis && typeof parsed.kpis === 'object') ? parsed.kpis : {};
          board.sampleKpis = parsed.sampleKpis !== false;
          board.feedUrl = typeof parsed.feedUrl === 'string' ? parsed.feedUrl : '';
          board.lastSync = typeof parsed.lastSync === 'string' ? parsed.lastSync : '';
          board.yesterday = normalizeYesterday(parsed.yesterdaySummary);
          board.money = normalizeMoneyDetails(parsed.moneyDetails);
          board.investHistory = normalizeInvestHistory(parsed.investHistory);
          board.earn = normalizeEarnDetails(parsed.earnDetails);
          board.brief = normalizeBriefDetails(parsed.briefDetails);
          board.care = normalizeCareDetails(parsed.careDetails);
          board.schedule = normalizeScheduleDetails(parsed.scheduleDetails);
          board.memo = normalizeMemoDetails(parsed.memoDetails);
          board.checkedAlerts = normalizeCheckedAlerts(parsed.checkedAlerts);
          board.officeBriefingId = typeof parsed.officeBriefingId === 'string' ? parsed.officeBriefingId : '';
          return;
        }
      } catch (e) { /* 손상된 저장소는 샘플로 복구 */ }
    }
    board.reports = SAMPLE_REPORTS.map((r) => toReport({ ...r, sample: true })).filter(Boolean);
    board.sampleKpis = true;
    board.feedUrl = '';
    board.lastSync = '';
    board.yesterday = null;
    board.money = null;
    board.investHistory = null;
    board.earn = null;
    board.brief = null;
    board.care = null;
    board.schedule = null;
    board.memo = null;
    board.checkedAlerts = {};
  }

  function saveBoard() {
    try {
      localStorage.setItem(BOARD_STORE, JSON.stringify({
        version: 5,
        reports: board.reports,
        kpis: board.kpis,
        sampleKpis: board.sampleKpis,
        feedUrl: board.feedUrl,
        lastSync: board.lastSync,
        yesterdaySummary: board.yesterday || null,
        moneyDetails: board.money || null,
        investHistory: board.investHistory || null,
        earnDetails: board.earn || null,
        briefDetails: board.brief || null,
        careDetails: board.care || null,
        scheduleDetails: board.schedule || null,
        memoDetails: board.memo || null,
        checkedAlerts: board.checkedAlerts || {},
        officeBriefingId: board.officeBriefingId || ''
      }));
    } catch (e) { /* 저장소가 가득 찼거나 차단된 환경 */ }
  }

  const hasSamples = () => board.sampleKpis || board.reports.some((r) => r.sample);

  // 첫 실제 저장/가져오기에서 샘플을 걷어 낸다
  function addReport(item) {
    if (hasSamples()) {
      board.reports = board.reports.filter((r) => !r.sample);
      board.sampleKpis = false;
    }
    board.reports = board.reports.filter((r) => r.id !== item.id);
    board.reports.unshift(item);
    board.reports.sort((p, q) => new Date(q.at) - new Date(p.at));
    board.reports = board.reports.slice(0, 200);
    saveBoard();
  }

  const KPI_TONES = ['peach', 'lav', 'mint', 'sky', 'pink'];

  // 가계부 배너를 누르면 열리는 상세 팝업 3종
  const MONEY_POPUP_KINDS = ['cards', 'spending', 'debits'];

  // 투자 배너를 누르면 열리는 계좌별 원금·총액 추이 팝업 3종
  const INVEST_POPUP_KINDS = ['invest_total', 'invest_brokerage', 'invest_pension'];
  const isInvestPopup = (kind) => INVEST_POPUP_KINDS.includes(kind);

  // 피드가 popup 필드를 빼먹어도 가계부 배너 3장은 눌리게 — 라벨을 먼저 보고, 모르면 순서로 정한다
  function moneyPopupFor(item, cat, index) {
    const given = item && item.popup;
    if (MONEY_POPUP_KINDS.includes(given)) return given;
    if (cat !== 'money') return '';
    const label = String((item && item.label) || '');
    if (/카드|실적/.test(label)) return 'cards';
    if (/출금|결제|보험|관리비/.test(label)) return 'debits';
    if (/지출|소비|예산/.test(label)) return 'spending';
    return MONEY_POPUP_KINDS[index] || '';
  }

  // 투자 배너 — 피드가 popup 필드를 invest_total 처럼 주거나, 없으면 라벨·순서로 계좌를 정한다
  function investPopupFor(item, cat, index) {
    if (cat !== 'invest') return '';
    const given = String((item && item.popup) || '');
    if (INVEST_POPUP_KINDS.includes(given)) return given;
    const alias = { total: 'invest_total', brokerage: 'invest_brokerage', pension: 'invest_pension' }[given];
    if (alias) return alias;
    const label = String((item && item.label) || '');
    if (/연금|퇴직|IRP/i.test(label)) return 'invest_pension';
    if (/기본|주식|위탁|종합/.test(label)) return 'invest_brokerage';
    if (/총|전체|합계/.test(label)) return 'invest_total';
    return INVEST_POPUP_KINDS[index] || 'invest_total';
  }

  // 브리핑 배너를 누르면 열리는 상세 팝업 3종 (날씨·미세먼지 · 확인 필요 · 실검·뉴스)
  const BRIEF_POPUP_KINDS = ['brief_weather', 'brief_alerts', 'brief_trends'];
  const isBriefPopup = (kind) => BRIEF_POPUP_KINDS.includes(kind);

  // 피드가 popup 필드를 빼먹어도 브리핑 배너 3장은 눌리게 — 라벨을 먼저 보고, 모르면 순서로 정한다
  function briefPopupFor(item, cat, index) {
    if (cat !== 'brief') return '';
    const given = String((item && item.popup) || '');
    if (BRIEF_POPUP_KINDS.includes(given)) return given;
    const alias = { weather: 'brief_weather', air: 'brief_weather', alerts: 'brief_alerts', alert: 'brief_alerts', todo: 'brief_alerts', trends: 'brief_trends', news: 'brief_trends', namu: 'brief_trends' }[given];
    if (alias) return alias;
    const label = String((item && item.label) || '');
    if (/날씨|기온|미세먼지|대기|강수/.test(label)) return 'brief_weather';
    if (/확인|알림|할 ?일|체크/.test(label)) return 'brief_alerts';
    if (/실검|뉴스|트렌드/.test(label)) return 'brief_trends';
    return BRIEF_POPUP_KINDS[index] || '';
  }

  function popupFor(item, cat, index) {
    return carePopupFor(item, cat, index) || schedulePopupFor(item, cat, index)
      || briefPopupFor(item, cat, index) || earnPopupFor(item, cat, index) || investPopupFor(item, cat, index) || moneyPopupFor(item, cat, index);
  }

  // 👶 육아 탭 배너 4장 (이유식·분유 · 아기 수면 · 첫째 아이 성장 · 둘째 아이)
  const CARE_POPUP_KINDS = ['care_feeding', 'care_sleep', 'care_prep', 'care_growth', 'care_dubok'];
  const CARE_BANNER_KINDS = ['care_feeding', 'care_sleep', 'care_growth', 'care_dubok']; // v7.4 — 배너 자리 순서
  const isCarePopup = (kind) => CARE_POPUP_KINDS.includes(kind);

  function carePopupFor(item, cat, index) {
    if (cat !== 'care') return '';
    const given = String((item && item.popup) || '');
    if (CARE_POPUP_KINDS.includes(given)) return given;
    const alias = { feeding: 'care_feeding', meal: 'care_feeding', milk: 'care_feeding', sleep: 'care_sleep', nap: 'care_sleep', wake: 'care_sleep', prep: 'care_prep', cook: 'care_prep', growth: 'care_growth', size: 'care_growth', dubok: 'care_dubok', second: 'care_dubok', pregnancy: 'care_dubok', pregnant: 'care_dubok', baby2: 'care_dubok' }[given];
    if (alias) return alias;
    const label = String((item && item.label) || '');
    if (/둘째 아이|둘째|임신|출산 ?예정|배냇/.test(label)) return 'care_dubok';
    if (/수면|낮잠|잠들|기상|잠\b/.test(label)) return 'care_sleep';
    if (/이유식|분유|수유|식사|기록/.test(label)) return 'care_feeding';
    if (/제작|D-?day|밥|반찬|준비/i.test(label)) return 'care_prep';
    if (/성장|키|몸무게|체중|백분위|약/.test(label)) return 'care_growth';
    return CARE_BANNER_KINDS[index] || '';
  }

  // 📅 일정 탭 배너 3장 (다가오는 일정 · 여행 · 이번 주 근무)
  const SCHEDULE_POPUP_KINDS = ['schedule_upcoming', 'schedule_trips', 'schedule_duty'];
  const isSchedulePopup = (kind) => SCHEDULE_POPUP_KINDS.includes(kind);

  function schedulePopupFor(item, cat, index) {
    if (cat !== 'schedule') return '';
    const given = String((item && item.popup) || '');
    if (SCHEDULE_POPUP_KINDS.includes(given)) return given;
    const alias = { upcoming: 'schedule_upcoming', events: 'schedule_upcoming', trips: 'schedule_trips', trip: 'schedule_trips', travel: 'schedule_trips', duty: 'schedule_duty', work: 'schedule_duty', shift: 'schedule_duty' }[given];
    if (alias) return alias;
    const label = String((item && item.label) || '');
    if (/여행|숙소|항공|트립|나들이/.test(label)) return 'schedule_trips';
    if (/근무|당직|비번|일근|출근|교대/.test(label)) return 'schedule_duty';
    if (/일정|약속|스케줄|캘린더/.test(label)) return 'schedule_upcoming';
    return SCHEDULE_POPUP_KINDS[index] || '';
  }

  // 앱테크 배너를 누르면 열리는 상세 팝업 3종 (적립 내역 · 응모 현황 · 피붕이 루틴)
  const EARN_POPUP_KINDS = ['earn_npay', 'earn_entries', 'earn_routine'];
  const isEarnPopup = (kind) => EARN_POPUP_KINDS.includes(kind);

  // 피드가 popup 필드를 빼먹어도 앱테크 배너 3장은 눌리게 — 라벨을 먼저 보고, 모르면 순서로 정한다
  function earnPopupFor(item, cat, index) {
    if (cat !== 'earn') return '';
    const given = String((item && item.popup) || '');
    if (EARN_POPUP_KINDS.includes(given)) return given;
    const alias = { npay: 'earn_npay', pay: 'earn_npay', points: 'earn_npay', entries: 'earn_entries', entry: 'earn_entries', event: 'earn_entries', routine: 'earn_routine' }[given];
    if (alias) return alias;
    const label = String((item && item.label) || '');
    if (/네이버|페이|적립|포인트/.test(label)) return 'earn_npay';
    if (/응모|이벤트|당첨|발표|공모/.test(label)) return 'earn_entries';
    if (/루틴|피붕이|자동|출근/.test(label)) return 'earn_routine';
    return EARN_POPUP_KINDS[index] || '';
  }

  // 🔔 '확인 필요' 배너는 팝업을 열지 않아도 상태가 보이게 — 체크한 알림 수를 빼고 다시 그린다
  function briefAlertKpiPatch(list) {
    if (!board.brief) return list;
    const target = list.find((k) => k.popup === 'brief_alerts') || list[1];
    if (!target) return list;
    const pending = board.brief.alerts.filter((a) => !briefAlertChecked(a.id));
    target.popup = 'brief_alerts';
    target.placeholder = false;
    if (pending.length) {
      target.icon = '🔔';
      target.label = '확인 필요';
      target.value = `${pending.length}건`;
      target.tone = 'peach';
      target.note = pending[0].title;
    } else {
      target.icon = '✅';
      target.label = '확인 완료';
      target.value = '0건';
      target.tone = 'mint';
      target.note = '모두 확인했어요';
    }
    return list;
  }

  // 🍼 둘째 아이 배너는 피드에 적힌 값을 그대로 쓰지 않고 오늘 날짜로 주수·D-day를 다시 계산한다
  //    (기준일만 피드에 두면 날이 지나도 20주 0일에서 멈춰 있기 때문)
  function careDubokKpiPatch(list) {
    const target = list.find((k) => k.popup === 'care_dubok') || (list.length >= 4 ? list[3] : null);
    if (!target) return list;
    const info = dubokInfo(board.care && board.care.dubok);
    target.popup = 'care_dubok';
    target.placeholder = false;
    target.icon = '🍼';
    target.label = '둘째 아이';
    target.value = `${info.weeks}주 ${info.days}일`;
    target.note = `${dubokDdayShort(info)} · 예정 ${info.dueShort}`;
    target.tone = 'pink';
    return list;
  }

  // 📏 첫째 아이 성장 배너 — v7.6 영유아 건강검진 시기 알약 + 생후 일수 다시 세기
  function careGrowthKpiPatch(list) {
    const target = list.find((k) => k.popup === 'care_growth') || (list.length >= 3 ? list[2] : null);
    if (!target) return list;
    target.popup = 'care_growth';
    target.placeholder = false;
    const g = board.care && board.care.growth;
    const days = baby1DaysOld();
    if (days > 0) target.value = `생후 ${days}일`;
    if (g) {
      const w = cgMeasure(g.weight).big;
      const h = cgMeasure(g.height).big;
      const age = baby1AgeLabel(days);
      const measures = [w, h].filter((v) => v && v !== '—').join(' · ');
      if (measures) target.note = `${measures}${age ? ` (${age})` : ''}`;
    }
    target.noteClass = 'is-care-note';
    const ck = baby1CheckupInfo();
    if (ck.current) target.extra = `영유아검진 ${ck.current.n}차 (~${baby1YmdShort(ck.current.to)})`;
    else if (ck.next) target.extra = `영유아검진 ${ck.next.n}차 (${baby1YmdShort(ck.next.from)}~)`;
    return list;
  }

  /* ---- v7.6 — 🏥 영유아 건강검진 (국민건강보험공단 1~8차)
     검진 시기는 생년월일에서 계산한다 — 날짜를 상수로 두지 않아 해가 바뀌어도 그대로 맞는다.
     생년월일은 **피드의 `careDetails.growth.daysOld`**(기준일의 생후 일수)에서 거꾸로 계산한다.
     그래야 코드에는 개인 생년월일이 남지 않고, 배너 숫자·검진 시기도 실제 아이 기준으로 맞는다.
     피드에 값이 없을 때만 아래 예시값(일반 placeholder)을 쓴다. */
  const BABY1_BIRTH = '2025-11-01';
  const BABY1_PAD = (n) => String(n).padStart(2, '0');
  function baby1Add(ymd, months, days) {
    const m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1 + (months || 0), Number(m[3]) + (days || 0)));
    return `${d.getUTCFullYear()}-${BABY1_PAD(d.getUTCMonth() + 1)}-${BABY1_PAD(d.getUTCDate())}`;
  }
  const BABY1_CHECKUP_TERMS = [
    { n: 1, when: '생후 14~35일', fromM: 0, fromD: 14, toM: 0, toD: 35 },
    { n: 2, when: '4~6개월', fromM: 4, fromD: 0, toM: 6, toD: -1 },
    { n: 3, when: '9~12개월', fromM: 9, fromD: 0, toM: 12, toD: -1 },
    { n: 4, when: '18~24개월', fromM: 18, fromD: 0, toM: 24, toD: -1 },
    { n: 5, when: '30~36개월', fromM: 30, fromD: 0, toM: 36, toD: -1 },
    { n: 6, when: '42~48개월', fromM: 42, fromD: 0, toM: 48, toD: -1 },
    { n: 7, when: '54~60개월', fromM: 54, fromD: 0, toM: 60, toD: -1 },
    { n: 8, when: '66~71개월', fromM: 66, fromD: 0, toM: 71, toD: -1 }
  ];

  // 생년월일 — 피드의 생후 일수(daysOld)를 피드 기준일에서 거꾸로 세어 구한다
  function baby1BirthYmd() {
    const g = board.care && board.care.growth;
    const days = g ? Number(g.daysOld) : NaN;
    if (!Number.isFinite(days) || days <= 0 || days > 3650) return BABY1_BIRTH;
    const stamp = feedStampInfo(board.care && board.care.asOf);
    const refNo = dubokDayNo(stamp ? stamp.ymd : dubokTodayYmd());
    if (!Number.isFinite(refNo)) return BABY1_BIRTH;
    return dubokYmdFromNo(refNo - Math.round(days));
  }

  function baby1Checkups(birth) {
    const base = birth || BABY1_BIRTH;
    return BABY1_CHECKUP_TERMS.map((t) => ({
      n: t.n,
      when: t.when,
      from: baby1Add(base, t.fromM, t.fromD),
      to: baby1Add(base, t.toM, t.toD)
    }));
  }

  function baby1YmdShort(ymd) {
    return String(ymd || '').slice(2).replace(/-/g, '.');
  }

  // 생후 일수 (생년월일 = 0일)
  function baby1DaysOld(ymd) {
    const base = dubokDayNo(baby1BirthYmd());
    const day = dubokDayNo(ymd || dubokTodayYmd());
    return Number.isFinite(base) && Number.isFinite(day) ? day - base : 0;
  }

  // 만 10개월 10일 — 단위별로 넘어간다 (생년월일에서 오늘까지 일수를 개월·일로 나눈다)
  function baby1AgeLabel(days) {
    const d = Math.max(0, Math.round(Number(days) || 0));
    if (!d) return '';
    const months = Math.floor(d / 30.4375);
    if (months < 1) return `생후 ${d}일`;
    const rest = d - Math.round(months * 30.4375);
    return rest > 0 ? `만 ${months}개월 ${rest}일` : `만 ${months}개월`;
  }

  function baby1CheckupInfo(ymd) {
    const today = dubokDayNo(ymd || dubokTodayYmd());
    const list = baby1Checkups(baby1BirthYmd()).map((c) => {
      const from = dubokDayNo(c.from);
      const to = dubokDayNo(c.to);
      const status = today > to ? 'past' : (today >= from ? 'now' : 'next');
      const dDay = status === 'now' ? to - today : (status === 'next' ? from - today : 0);
      return { ...c, status, dDay };
    });
    return {
      list,
      current: list.find((c) => c.status === 'now') || null,
      next: list.find((c) => c.status === 'next') || null
    };
  }

  function baby1CheckupWhen(c) {
    if (c.status === 'now') return c.dDay === 0 ? '오늘까지' : `마감 D-${c.dDay}`;
    if (c.status === 'next') return `시작 D-${c.dDay}`;
    return '기간 지남';
  }

  function baby1CheckupHtml() {
    const ck = baby1CheckupInfo();
    const head = ck.current
      ? `${ck.current.n}차 진행 중 · ${baby1CheckupWhen(ck.current)}`
      : ck.next ? `다음 ${ck.next.n}차 · ${baby1CheckupWhen(ck.next)}` : '1~8차 모두 지나갔어요';
    const rows = ck.list.map((c) => `
      <li class="dubok-chk is-${c.status}"${c.status === 'now' ? ' aria-current="true"' : ''}>
        <div class="dubok-chk-top">
          <span class="dubok-chk-weeks">${c.n}차</span>
          <b class="dubok-chk-name">${escapeHtml(c.when)} 검진</b>
          <span class="dubok-chk-when">${escapeHtml(c.status === 'now' ? `${baby1YmdShort(c.from)}~${baby1YmdShort(c.to)} · ${baby1CheckupWhen(c)}` : baby1CheckupWhen(c))}</span>
        </div>
        <p class="dubok-chk-note">${escapeHtml(`${c.from.replace(/-/g, '.')} ~ ${c.to.replace(/-/g, '.')}`)}${c.status === 'now' ? ' · 지금 다녀오면 되는 검진이에요' : ''}</p>
      </li>`).join('');
    return `
      <section class="cg-block cg-chk">
        <div class="cg-chk-head">
          <h3>🏥 영유아 건강검진</h3>
          <span class="cg-chk-now${ck.current ? ' is-now' : ''}">${escapeHtml(head)}</span>
        </div>
        <ul class="dubok-chk-list">${rows}</ul>
        <p class="cg-tip">생년월일(${baby1BirthYmd().replace(/-/g, '.')}) 기준 국민건강보험공단 1~8차 시기예요. 지난 차수는 날짜가 지나면 자동으로 표시가 바뀌고, 검진일은 병원 예약이 정해지면 알려 주세요.</p>
      </section>`;
  }

  // 😴 아기 수면 배너 (v7.4) — 두 번째 자리. 1분마다 큰 글씨·부제를 새로 센다
  function careSleepKpiPatch(list) {
    const target = list[1] || list.find((k) => k.popup === 'care_sleep');
    if (!target) return list;
    const b = sleepBannerText();
    target.popup = 'care_sleep';
    target.placeholder = false;
    target.icon = '😴';
    target.label = '아기 수면';
    target.tone = 'lav';
    target.valueClass = 'is-care-big is-sleep-big';
    target.valueHtml = b.valueHtml;
    target.value = b.plain;
    target.note = b.note;
    target.noteHtml = b.noteHtml;
    target.noteClass = 'is-care-note is-sleep-note';
    target.noteLive = 'sleep-note';
    target.live = 'sleep-value';
    target.extra = ''; // v7.8 — '낮잠기록 · 부부 동기화' 알약 줄 삭제
    return list;
  }

  // 🥣 이유식·분유 배너 (v7.4) — 마지막 식사부터 지난 시간을 큰 글씨로 ('5시간 36분 전')
  //    1시간이 안 되면 '36분 전'. 시간은 1분마다 careLiveTick 이 다시 적는다.
  function careFeedKpiPatch(list) {
    const target = list.find((k) => k.popup === 'care_feeding') || list[0];
    if (!target) return list;
    const care = careView();
    const info = feedStampInfo(care && care.lastFeedAt) || feedStampInfo(care && care.lastRecordDate);
    target.popup = 'care_feeding';
    target.label = '이유식·분유';
    target.valueClass = 'is-care-big';
    // v6.6 — 섭취 규칙대로 고른 '다음 이유식 추천'을 배너에도 한 줄 적는다
    const rec = proteinRecommend(care);
    if (rec && rec.kind && care && care.dailyFeeding && care.dailyFeeding.length) target.extra = `다음 추천 · ${rec.kind}`;
    const sinceMs = feedSinceMs(care);
    if (sinceMs != null) {
      target.placeholder = false;
      target.value = feedSinceLabel(sinceMs);
      // v7.4 QA — 부제는 두 줄로 딱 떨어지게: '마지막 18:24' / '오늘 이유식 180g · 분유 240ml'
      target.note = feedBannerNote(care, info);
      target.noteHtml = feedBannerNoteHtml(care, info);
      target.noteClass = 'is-care-note';
      target.live = 'feed-since';
      return list;
    }
    if (!info) return list;
    target.placeholder = false;
    target.value = feedWhenLabel(info);
    const amount = feedAmountLabel(care, info);
    if (amount) target.note = amount;
    return list;
  }

  function kpisFor(cat) {
    const list = kpisBaseFor(cat);
    if (cat === 'brief') return briefAlertKpiPatch(list);
    if (cat === 'money') return moneySpendKpiPatch(list);
    if (cat === 'memo') return memoKpiPatch(list); // v7.8 — ⏳ 🔁 📝 실제 개수 + 필터 배너
    if (cat === 'care') return careDubokKpiPatch(careSleepKpiPatch(careGrowthKpiPatch(careFeedKpiPatch(list))));
    return list;
  }

  function kpisBaseFor(cat) {
    const feed = board.kpis && board.kpis[cat];
    if (Array.isArray(feed) && feed.length) {
      const max = cat === 'care' ? 4 : 3; // v6.4 — 육아 탭은 둘째 아이까지 4장
      return feed.slice(0, max).map((k, i) => {
        const item = (k && typeof k === 'object') ? k : {};
        // v7.1 — 아이콘은 자리(index)가 아니라 라벨로 맞춘다 (피드의 '카드 실적'이 지갑 아이콘을 받지 않게)
        const byLabel = (CATEGORIES[cat].placeholders || []).find((p) => p.label === item.label);
        return {
          icon: clip(item.icon || (byLabel || CATEGORIES[cat].placeholders[i] || {}).icon || '✨', 4),
          label: clip(item.label || CATEGORIES[cat].placeholders[i].label, 22),
          value: clip(item.value != null ? item.value : '—', 24),
          note: clip(item.note || '', 60),
          tone: KPI_TONES.includes(item.tone) ? item.tone : KPI_TONES[i % 3],
          popup: popupFor(item, cat, i)
        };
      });
    }
    // 투자처럼 샘플 대신 중립 폴백이 맞는 탭
    if (DEFAULT_KPIS[cat]) return DEFAULT_KPIS[cat].map((k, i) => ({ ...k, popup: popupFor(k, cat, i) }));
    if (board.sampleKpis) {
      const sample = SAMPLE_KPIS[cat] || [];
      return sample.map((k, i) => ({ ...k, popup: popupFor(k, cat, i) }));
    }
    return CATEGORIES[cat].placeholders.map((p, i) => ({
      icon: p.icon, label: p.label, value: '—', note: '⚙️ 설정에서 피드를 연결하면 채워져요', tone: 'lav', placeholder: true, popup: popupFor(p, cat, i)
    }));
  }

  function renderKpis() {
    const list = kpisFor(currentCat);
    if (els.boardKpis) els.boardKpis.classList.toggle('is-four', list.length >= 4); // v6.4 — 육아 탭 4장은 2×2
    els.boardKpis.innerHTML = list.map((k) => {
      const popup = k.popup || '';
      const tone = escapeHtml(k.tone || 'peach');
      const filterKey = k.memoFilter || '';
      const filterOn = !!filterKey && memoFilter === filterKey;
      const popTag = k.badge
        ? `<span class="kpi-badge is-${escapeHtml(k.badge.level || 'good')}">${escapeHtml(k.badge.icon || '')} ${escapeHtml(k.badge.label || '')}</span>`
        : (filterKey
          ? `<span class="kpi-pop-tag${filterOn ? ' is-on' : ''}" aria-hidden="true">${filterOn ? '보는 중' : '보기'}</span>`
          : (popup ? '<span class="kpi-pop-tag" aria-hidden="true">자세히 ›</span>' : ''));
      const inner = `
        ${popTag}
        <span class="kpi-icon" aria-hidden="true">${escapeHtml(k.icon || '✨')}</span>
        <span class="kpi-label">${escapeHtml(k.label || '')}</span>
        <strong class="kpi-value${k.valueClass ? ` ${escapeHtml(k.valueClass)}` : ''}"${k.live ? ` data-live="${escapeHtml(k.live)}"` : ''}>${k.valueHtml || hlPnl(k.value || '—')}</strong>
        <span class="kpi-note${k.placeholder ? ' is-placeholder' : ''}${k.noteClass ? ` ${escapeHtml(k.noteClass)}` : ''}"${k.noteLive ? ` data-live="${escapeHtml(k.noteLive)}"` : ''}>${k.noteHtml || hlPnl(k.note || '')}</span>
        ${k.extra ? `<span class="kpi-extra">${escapeHtml(k.extra)}</span>` : ''}`;
      if (filterKey) {
        return `<button class="kpi kpi-${tone} is-pop is-memo-filter${filterOn ? ' is-on' : ''}" type="button" data-memo-filter="${escapeHtml(filterKey)}" aria-pressed="${filterOn}" aria-label="${escapeHtml(k.label || '메모')} 전환">${inner}</button>`;
      }
      if (!popup) return `<article class="kpi kpi-${tone}">${inner}</article>`;
      return `<button class="kpi kpi-${tone} is-pop" type="button" data-popup="${escapeHtml(popup)}" aria-haspopup="dialog" aria-label="${escapeHtml(k.label || '가계부')} 상세 보기">${inner}</button>`;
    }).join('');
    els.boardKpis.querySelectorAll('[data-memo-filter]').forEach((el) => {
      el.addEventListener('click', () => setMemoFilter(el.dataset.memoFilter));
    });
    els.boardKpis.querySelectorAll('[data-popup]').forEach((el) => {
      const kind = el.dataset.popup;
      el.addEventListener('click', () => {
        if (isCarePopup(kind)) openCareModal(kind, el);
        else if (isSchedulePopup(kind)) openScheduleModal(kind, el);
        else if (isBriefPopup(kind)) openBriefModal(kind, el);
        else if (isEarnPopup(kind)) openEarnModal(kind, el);
        else if (isInvestPopup(kind)) openInvestModal(kind, el);
        else openMoneyModal(kind, el);
      });
    });
  }

  /* ---- v7.5 — 📅 오늘·내일 육아 일정 카드 (배너 아래 · 이유식 표 위)
     피드의 careDetails.upcomingCareEvents 에서 **조회 시점 한국 날짜 기준 오늘·내일**만 골라 보여 준다.
     날짜가 지나면 자동으로 빠지고, 자정을 넘겨도 1분 틱이 다시 골라 낸다. */
  let careEventsDay = '';

  function careEventsToday(list) {
    const todayNo = dubokDayNo(dubokTodayYmd());
    return (Array.isArray(list) ? list : [])
      .map((e) => ({ e, off: dubokDayNo(e && e.date) - todayNo }))
      .filter((x) => x.off === 0 || x.off === 1)
      .sort((a, b) => careEventKey(a.e) - careEventKey(b.e))
      .map((x) => ({ ...x.e, dayOffset: x.off }));
  }

  const CARE_EVENT_TARGET_CLASS = { '첫째 아이': 'is-first', '둘째 아이': 'is-second', '공통': 'is-both' };

  function renderCareEvents() {
    const box = els.careEvents;
    if (!box) return;
    const on = currentCat === 'care';
    box.hidden = !on;
    if (!on) { box.innerHTML = ''; return; }
    careEventsDay = dubokTodayYmd();
    const list = careEventsToday(board.care && board.care.upcomingCareEvents);
    const head = `<div class="ce-head">
        <h3 id="careEventsTitle"><span aria-hidden="true">📅</span> 오늘·내일 육아 일정</h3>
        ${list.length ? `<span class="ce-count">${list.length}건</span>` : ''}
      </div>`;
    if (!list.length) {
      box.innerHTML = `${head}<p class="ce-empty">오늘·내일 등록된 육아 일정이 없어요. <span>(배우자 피클로 일정 말씀하시면 바로 올라와요!)</span></p>`;
      return;
    }
    const rows = list.map((e) => {
      const sub = [e.place, e.note].filter(Boolean).join(' · ');
      const tag = e.target
        ? `<em class="ce-target ${CARE_EVENT_TARGET_CLASS[e.target] || ''}">${escapeHtml(e.target)}</em>`
        : '';
      return `
        <li class="ce-row${e.dayOffset === 0 ? ' is-today' : ''}">
          <span class="ce-when">
            <b class="ce-day${e.dayOffset === 0 ? ' is-today' : ' is-tomorrow'}">${e.dayOffset === 0 ? '오늘' : '내일'}</b>
            <span class="ce-time${e.time ? '' : ' is-allday'}">${escapeHtml(e.time || '종일')}</span>
          </span>
          <span class="ce-body">
            <span class="ce-title">${tag}${escapeHtml(e.title)}</span>
            ${sub ? `<span class="ce-sub">${escapeHtml(sub)}</span>` : ''}
          </span>
        </li>`;
    }).join('');
    box.innerHTML = `${head}<ul class="ce-rows">${rows}</ul>`;
  }

  // 👶 육아 탭 본문 — 팝업을 안 열어도 최근 일주일 이유식·분유가 바로 보이는 요약 카드
  function renderCareInline() {
    const box = els.careInline;
    if (!box) return;
    const data = careView();
    const on = currentCat === 'care' && data && data.dailyFeeding.length;
    box.hidden = !on;
    if (!on) { box.innerHTML = ''; return; }
    const days = data.dailyFeeding.slice(0, 7);
    const cell = (label, raw) => {
      const v = cfMeal(raw);
      if (v.empty) return `<span class="cf-inline-cell is-empty"><b class="cf-inline-food is-none" aria-hidden="true">—</b></span>`;
      // 재료는 '·' 앞에서만 줄을 바꾸고, 재료 이름 중간에서는 끊기지 않게
      const foodHtml = v.food.length
        ? `<b class="cf-inline-food">${v.food.map((t) => `<span>${escapeHtml(t)}</span>`).join('<em aria-hidden="true">·</em>')}</b>`
        : `<b class="cf-inline-food">${escapeHtml(v.amount || '—')}</b>`;
      return `<span class="cf-inline-cell">
        ${foodHtml}
        ${v.food.length && v.amount ? `<i class="cf-inline-amt">${escapeHtml(v.amount)}</i>` : ''}
      </span>`;
    };
    const rows = days.map((d) => `
      <li>
        <span class="cf-inline-date"><b>${escapeHtml(d.date)}</b>${d.dow ? `<em>${escapeHtml(d.dow)}</em>` : ''}</span>
        ${cell('아침', d.morning)}${cell('점심', d.lunch)}${cell('저녁', d.dinner)}
        <span class="cf-inline-cell is-milk${d.milkMl ? '' : ' is-empty'}">
          <b class="cf-inline-amt is-milk">${d.milkMl ? `${d.milkMl}ml` : '—'}</b>
          <i class="cf-inline-amt-sub">${d.milkCount ? `${d.milkCount}회` : ''}</i>
        </span>
      </li>`).join('');
    box.innerHTML = `
      <div class="cf-inline-head">
        <h3><span aria-hidden="true">🥣</span> 최근 일주일 이유식 기록</h3>
        <button class="btn btn-tiny cf-inline-more" type="button" aria-haspopup="dialog">그래프·상세 보기 ›</button>
      </div>
      <div class="cf-inline-cols" aria-hidden="true"><span>날짜</span><span>아침</span><span>점심</span><span>저녁</span><span>분유</span></div>
      <ul class="cf-inline-rows">${rows}</ul>
      <p class="cf-inline-note">최근 ${days.length}건 · 하루 권장 이유식 ${data.recommended.mealG}g · 분유 ${data.recommended.milkMl}ml</p>`;
    const more = box.querySelector('.cf-inline-more');
    if (more) more.addEventListener('click', () => openCareModal('care_feeding', more));
  }

  const PNL_ANY = /[+-]\s?\d[\d,]*(?:\.\d+)?\s?(?:억원|만원|억|만|원|%)/;

  function metricsHtml(metrics) {
    const list = normalizeMetrics(metrics);
    if (!list.length) return '';
    // v6.2 — '−120,000원 (−2.9%)' 처럼 긴 손익은 잘리지 않게 두 줄로 감싼다
    return `<div class="report-metrics">${list.map((m) => `
      <div class="m"><span>${escapeHtml(m.label)}</span><strong${PNL_ANY.test(m.value) ? ' class="is-pnl"' : ''}>${hlPnl(m.value)}</strong></div>`).join('')}</div>`;
  }

  /* ---- v6.1 — 리포트 본문의 파이프(|) 표를 HTML 표로 ---- */

  // "구분 | 원금 | 평가액" → ['구분', '원금', '평가액']
  function pipeCells(line) {
    let s = String(line == null ? '' : line).trim();
    if (s.startsWith('|')) s = s.slice(1);
    if (s.endsWith('|')) s = s.slice(0, -1);
    return s.split('|').map((c) => c.trim());
  }

  function isPipeRow(line) {
    const raw = String(line == null ? '' : line);
    if (raw.indexOf('|') < 0) return false;
    const cells = pipeCells(raw);
    return cells.length >= 2 && cells.some((c) => c !== '');
  }

  // 마크다운 표의 구분줄(| --- | :--: |) — 있어도 없어도 표로 본다
  function isPipeRule(line) {
    if (String(line == null ? '' : line).indexOf('|') < 0) return false;
    const cells = pipeCells(line);
    return cells.length >= 1 && cells.every((c) => c === '' || /^:?-{2,}:?$/.test(c));
  }

  // 숫자·금액 칸은 오른쪽으로 붙여 읽기 편하게
  function isNumCell(text) {
    const s = String(text == null ? '' : text).replace(/\s/g, '');
    if (!s) return false;
    return /^[-+]?[₩$]?[\d,]+(\.\d+)?(원|만원|억원|%|건|개|회|일|명|ml|g|kg|점)?(\([^()]*\))?$/.test(s);
  }

  function pipeTableHtml(rows) {
    const dataRows = rows.map((line) => ({ rule: isPipeRule(line), cells: pipeCells(line) }))
      .filter((r) => !r.rule);
    if (dataRows.length < 2) return ''; // 헤더 + 최소 한 줄이 있어야 표
    const cols = dataRows.reduce((n, r) => Math.max(n, r.cells.length), 1);
    const fit = (cells) => {
      const out = cells.slice(0, cols);
      while (out.length < cols) out.push('');
      return out;
    };
    const cellHtml = (tag) => (c) => `<${tag}${isNumCell(c) ? ' class="is-num"' : ''}>${hlPnl(c)}</${tag}>`;
    const th = fit(dataRows[0].cells).map(cellHtml('th')).join('');
    const tb = dataRows.slice(1)
      .map((r) => `<tr>${fit(r.cells).map(cellHtml('td')).join('')}</tr>`)
      .join('');
    return `<div class="rm-table-wrap"><table class="rm-table">
      <thead><tr>${th}</tr></thead>
      <tbody>${tb}</tbody>
    </table></div>`;
  }

  /* ---- v6.3 — 리포트 본문의 주제·소제목을 한눈에 (볼드 · 밑줄 · 포인트 색) ----
     브리핑 리포트는 [날씨 · 미세먼지] 같은 대괄호 주제, 📌 이모지 주제,
     '메일 · 보안 · 알림' 같은 줄 제목, '1. [TV] ...' 같은 번호 목록으로 쓰인다.
     이런 줄을 굵고 따뜻한 색 + 밑줄로 세워 일반 문장과 섞여 보이지 않게 한다. */

  // 한 줄 안의 **강조** · [카테고리] · 손익 숫자를 색으로 (hlPnl 이 escape 를 겸한다)
  function rmInline(text) {
    let out = hlPnl(text);
    out = out.replace(/\*\*([^*<>]{1,80})\*\*/g, '<strong class="rm-em">$1</strong>');
    out = out.replace(/\[([^\[\]<>]{1,24})\]/g, '<em class="rm-tag">[$1]</em>');
    return out;
  }

  // 대괄호만으로 된 주제 · 이모지로 시작하는 주제
  function rmHeadingOf(line) {
    const s = String(line || '').trim();
    if (!s) return null;
    const bracket = s.match(/^\[([^\[\]]{1,40})\]$/);
    if (bracket) return { icon: '', text: bracket[1] };
    const emoji = s.match(/^([\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]+)\s*(.{2,44})$/u);
    if (emoji && !/[.?!]$/.test(emoji[2])) return { icon: emoji[1], text: emoji[2] };
    return null;
  }

  // 이모지·대괄호 없는 '메일 · 보안 · 알림' · '나무위키 실검 TOP 5 (07:17 기준)' 같은 줄 제목
  function rmIsSection(line, next) {
    const s = String(line || '').trim();
    if (!s || s.length > 34) return false;
    if (/^[•·\-–—*]\s*/.test(s) || /^\d{1,2}[.)]\s+/.test(s)) return false;
    if (/[.?!]$/.test(s) || /(다|요|죠|함|음|까)$/.test(s)) return false;
    if (/\*\*/.test(s)) return false;
    const n = String(next || '').trim();
    return /^[•·\-–—*]\s*/.test(n) || /^\d{1,2}[.)]\s+/.test(n) || /^\[[^\[\]]{1,40}\]$/.test(n);
  }

  function rmHeadingHtml(icon, inner) {
    return `<p class="rm-h">${icon ? `<span class="rm-h-ico" aria-hidden="true">${escapeHtml(icon)}</span>` : ''}<span class="rm-h-t">${inner}</span></p>`;
  }

  // 줄글 블록 → HTML (제목 · 번호 목록 · 불릿 · 문단)
  function rmTextHtml(lines) {
    const out = [];
    let para = [];
    const flushPara = () => {
      if (!para.length) return;
      out.push(`<p class="rm-p">${para.join('<br>')}</p>`);
      para = [];
    };
    lines.forEach((raw, i) => {
      const s = String(raw == null ? '' : raw).trim();
      if (!s) { flushPara(); return; }
      const head = rmHeadingOf(s);
      if (head) { flushPara(); out.push(rmHeadingHtml(head.icon, rmInline(head.text))); return; }
      if (rmIsSection(s, lines[i + 1])) { flushPara(); out.push(rmHeadingHtml('', rmInline(s))); return; }
      const num = s.match(/^(\d{1,2})[.)]\s+(.*)$/);
      if (num) {
        flushPara();
        out.push(`<p class="rm-li rm-li-num"><span class="rm-li-k" aria-hidden="true">${escapeHtml(num[1])}</span><span class="rm-li-t">${rmInline(num[2])}</span></p>`);
        return;
      }
      const bul = s.match(/^[•·\-–—*]\s*(.*)$/);
      if (bul) {
        flushPara();
        out.push(`<p class="rm-li"><span class="rm-li-dot" aria-hidden="true"></span><span class="rm-li-t">${rmInline(bul[1])}</span></p>`);
        return;
      }
      para.push(rmInline(s));
    });
    flushPara();
    return out.join('');
  }

  // 본문 문자열 → 안전한 HTML (표 + 제목/줄글). 셀·줄글 모두 escape 한다.
  function reportBodyHtml(text) {
    const lines = String(text == null ? '' : text).replace(/\r/g, '').split('\n');
    const out = [];
    let buf = [];
    const flushText = () => {
      if (!buf.length) return;
      const rows = buf.filter((l, idx) => !(idx === 0 && !String(l).trim()) && !(idx === buf.length - 1 && !String(l).trim()));
      if (rows.some((l) => String(l).trim())) out.push(`<div class="rm-text">${rmTextHtml(rows)}</div>`);
      buf = [];
    };
    let i = 0;
    while (i < lines.length) {
      if (isPipeRow(lines[i])) {
        let j = i;
        while (j < lines.length && isPipeRow(lines[j])) j += 1;
        const table = (j - i) >= 2 ? pipeTableHtml(lines.slice(i, j)) : '';
        if (table) { flushText(); out.push(table); i = j; continue; }
      }
      buf.push(lines[i]);
      i += 1;
    }
    flushText();
    return out.join('');
  }

  // 리포트를 끌끌이(피클 채팅)에게 이어 물어볼 수 있게 깔끔한 글로 만든다
  function reportToText(r) {
    const label = CATEGORIES[r.cat] ? CATEGORIES[r.cat].label : '리포트';
    const summary = (Array.isArray(r.summary) && r.summary.length) ? r.summary.join('\n') : '';
    const body = String(r.body || '').trim();
    return [`[${label} · ${r.title}]`, summary, body].filter(Boolean).join('\n');
  }

  // 모바일 WebView·구형 브라우저는 execCommand 로 대신 복사한다
  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  function copyReportText(text) {
    const done = (ok) => toast(ok
      ? '📋 복사 완료! 피클 채팅창에 붙여넣어 이어서 이야기하세요.'
      : '복사를 못 했어요. 리포트 내용을 길게 눌러 복사해 주세요.');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => done(true))
        .catch(() => done(legacyCopy(text)));
      return;
    }
    done(legacyCopy(text));
  }

  function reportCard(r) {
    const a = byId(r.agent) || byId(CATEGORIES[r.cat].agent) || agents[0];
    const tone = r.tone || CATEGORIES[r.cat].tone;
    const el = document.createElement('article');
    el.className = 'report';
    el.innerHTML = `
      <div class="report-art">
        <img src="${SPRITE_DIR}${a.id}.png" alt="" width="192" height="192" loading="lazy" decoding="async" />
        <span class="report-tag tag-${escapeHtml(tone)}">${escapeHtml(r.tag || CATEGORIES[r.cat].label)}</span>
      </div>
      <div class="report-main">
        <h4 class="report-title">${escapeHtml(r.title)}</h4>
        <p class="report-date">🗓 ${escapeHtml(formatStamp(r.at))}${r.sample ? '<span class="report-sample">샘플</span>' : ''}</p>
        <p class="report-sum">${r.summary.map((l) => `<span>${hlPnl(l)}</span>`).join('')}</p>
        ${metricsHtml(r.metrics)}
        <button class="report-copy" type="button" aria-label="${escapeHtml(r.title)} 리포트를 복사해 끌끌이에게 묻기" title="복사해서 끌끌이에게 묻기">💬 복사해서 끌끌이에게 묻기</button>
      </div>
      <button class="report-hit" type="button" aria-label="${escapeHtml(r.title)} 상세 보기"></button>
      <button class="report-del" type="button" aria-label="${escapeHtml(r.title)} 삭제" title="삭제">🗑</button>
      <span class="report-chevron" aria-hidden="true">›</span>`;
    el.querySelector('.report-hit').addEventListener('click', () => openDetail(r.id));
    el.querySelector('.report-del').addEventListener('click', () => deleteReport(r.id));
    el.querySelector('.report-copy').addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      copyReportText(reportToText(r));
    });
    return el;
  }

  // 💳 가계부 탭 본문 — 팝업을 안 열어도 최근 지출 5건이 바로 보이는 요약 카드
  function moneyTxnIcon(t) {
    const s = `${t.merchant} ${t.category}`;
    if (/GS25|CU|세븐|이마트24|편의점/.test(s)) return { icon: '🏪', tone: 'mint' };
    if (/약국|병원|의원|치과/.test(s)) return { icon: '💊', tone: 'sky' };
    if (/카페|커피|빽다방|스타벅스|투썸|메가/.test(s)) return { icon: '☕', tone: 'peach' };
    if (/택시|버스|지하철|주유|코레일|SRT|티머니/.test(s)) return { icon: '🚕', tone: 'lav' };
    if (/마트|쿠팡|G마켓|지마켓|네이버|쇼핑|홈플러스/.test(s)) return { icon: '🛒', tone: 'lav' };
    if (/구글|넷플릭스|유튜브|구독|클라우드/.test(s)) return { icon: '💳', tone: 'sky' };
    if (/식비|음식|면옥|김밥|분식|식당|배달/.test(s)) return { icon: '🍚', tone: 'peach' };
    if (/생활/.test(s)) return { icon: '🧴', tone: 'mint' };
    return { icon: '🧾', tone: 'peach' };
  }

  // 오늘 지출은 시각, 지난 지출은 '11/29' — 406px 한 줄에 들어가게
  function moneyTxnWhen(t) {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (t.date === today && t.time) return t.time;
    if (t.date) return `${Number(t.date.slice(5, 7))}/${Number(t.date.slice(8, 10))}`;
    return t.time || '—';
  }

  function renderMoneyInline() {
    const box = els.moneyInline;
    if (!box) return;
    const data = moneyDetailsFor().data;
    const list = data && Array.isArray(data.recentTransactions) ? data.recentTransactions.slice(0, 5) : [];
    const on = currentCat === 'money' && list.length > 0;
    box.hidden = !on;
    if (!on) { box.innerHTML = ''; return; }
    const pace = moneyPace(data);
    const rows = list.map((t) => {
      const look = moneyTxnIcon(t);
      return `
        <li class="mi-row">
          <span class="mi-ico tone-${look.tone}" aria-hidden="true">${look.icon}</span>
          <span class="mi-when">${escapeHtml(moneyTxnWhen(t))}</span>
          <span class="mi-what"><b class="mi-name">${escapeHtml(t.merchant)}</b>${t.card ? `<em class="mi-cardname">· ${escapeHtml(t.card)}</em>` : ''}</span>
          <span class="mi-amt">${mmWon(t.amount)}<i>원</i></span>
        </li>`;
    }).join('');
    box.innerHTML = `
      <div class="mi-card">
        <div class="mi-head">
          <p class="mi-title"><span aria-hidden="true">🧾</span> 최근 지출 내역</p>
          ${pace ? `<button class="mi-more" type="button">이번 달 ${mmMan(pace.total)} 전체 ›</button>` : ''}
        </div>
        <ul class="mi-list">${rows}</ul>
      </div>`;
    const more = box.querySelector('.mi-more');
    if (more) more.addEventListener('click', () => openMoneyModal('spending', more));
  }

  /* ---- v7.8 — 📝 메모 탭 대개편 (v7.9 에서 배너 전환 구조로 다듬음)
     한 화면에 네 구역: ⚡ 한 줄 빠른 메모 입력 · ⏳ 밀린 일·확인 대기 · 🔁 맡겨 둔 루틴 · 📝 저장된 빠른 메모.
     위 3배너(⏳ 확인 대기 · 🔁 맡겨 둔 루틴 · 📝 빠른 메모) 중 하나를 누르면 그 구역 1개만 보인다(기본 '⏳').
     이 폰 값은 localStorage(secretariat.memo.v1) 에 먼저 저장하고, 피드가 있으면
     careSharedState.dubokState.quickMemos · memoTasks · memoChecks · routineOverrides 로 배우자 폰과도 맞춘다. */

  const MEMO_STORE = 'secretariat.memo.v1';
  const MEMO_TAGS = ['할일', '끌끌이에게', '메모'];
  const MEMO_FILTERS = [
    { key: 'pending', icon: '⏳', label: '확인 대기', tone: 'peach' },
    { key: 'routines', icon: '🔁', label: '맡겨 둔 루틴', tone: 'mint' },
    { key: 'quick', icon: '📝', label: '빠른 메모', tone: 'lav' }
  ];
  let memoFilter = 'pending'; // v7.9 — 항상 'pending' | 'routines' | 'quick' 중 하나만 보는 중 (전체 펼침 없음)
  let memoTabTag = '할일';    // 한 줄 메모 입력 바의 태그 칩
  let memoDeletedOpen = false; // '🗑 삭제된 루틴 (N)' 접이식을 펼쳐 둔 상태 (다시 그려도 유지)

  const MEMO_ROUTINE_STATUS = ['active', 'paused', 'deleted'];

  function normalizeMemoRoutineOverrides(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    Object.keys(raw).slice(0, 60).forEach((id) => {
      const it = raw[id];
      if (!it || typeof it !== 'object') return;
      const at = memoIso(it.at);
      if (!at) return;
      out[String(id).slice(0, 40)] = {
        status: MEMO_ROUTINE_STATUS.includes(it.status) ? it.status : 'active',
        at
      };
    });
    return out;
  }

  function memoText(v, max) {
    return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 120);
  }

  function memoIso(v) {
    const t = typeof v === 'number' ? v : Date.parse(String(v || ''));
    return Number.isFinite(t) && t > 0 ? new Date(t).toISOString() : '';
  }

  function normalizeMemoChecks(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    Object.keys(raw).slice(0, 160).forEach((id) => {
      const it = raw[id];
      if (!it || typeof it !== 'object') return;
      const at = memoIso(it.at);
      if (!at) return;
      out[String(id).slice(0, 40)] = { done: !!it.done, at };
    });
    return out;
  }

  function normalizeMemoQuick(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.slice(0, 40).map((m, i) => {
      const o = (m && typeof m === 'object') ? m : {};
      const text = memoText(o.text, 120);
      if (!text) return null;
      return { id: String(o.id || `q${i}`).slice(0, 40), text, at: memoIso(o.at) || '1970-01-01T00:00:00.000Z' };
    }).filter(Boolean);
  }

  function normalizeMemoTasks(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.slice(0, 40).map((t, i) => {
      const o = (t && typeof t === 'object') ? t : {};
      const title = memoText(o.title, 120);
      if (!title) return null;
      return {
        id: String(o.id || `t${i}`).slice(0, 40),
        title,
        tag: MEMO_TAGS.includes(o.tag) && o.tag !== '메모' ? o.tag : '할일',
        note: memoText(o.note, 60),
        at: memoIso(o.at) || '1970-01-01T00:00:00.000Z'
      };
    }).filter(Boolean);
  }

  function normalizeMemoRemoved(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    Object.keys(raw).slice(0, 160).forEach((id) => {
      const at = memoIso(raw[id]);
      if (at) out[String(id).slice(0, 40)] = at;
    });
    return out;
  }

  function memoState() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(MEMO_STORE) || 'null'); } catch (e) { saved = null; }
    const o = (saved && typeof saved === 'object') ? saved : {};
    return {
      quickMemos: normalizeMemoQuick(o.quickMemos),
      tasks: normalizeMemoTasks(o.tasks),
      checks: normalizeMemoChecks(o.checks),
      removed: normalizeMemoRemoved(o.removed),
      routineOverrides: normalizeMemoRoutineOverrides(o.routineOverrides)
    };
  }

  function saveMemoState(next) {
    const st = {
      quickMemos: normalizeMemoQuick(next && next.quickMemos),
      tasks: normalizeMemoTasks(next && next.tasks),
      checks: normalizeMemoChecks(next && next.checks),
      removed: normalizeMemoRemoved(next && next.removed),
      routineOverrides: normalizeMemoRoutineOverrides(next && next.routineOverrides)
    };
    try { localStorage.setItem(MEMO_STORE, JSON.stringify(st)); } catch (e) { /* 저장소 차단 환경 */ }
    careSharedTouch(); // 부부 동기화 — 배우자 폰과 나누는 값
    return st;
  }

  // 화면에 쓸 값 한 묶음 — 피드의 확인 대기 + 직접 적은 할일, 루틴, 빠른 메모
  function memoData() {
    const d = board.memo || null;
    const st = memoState();
    const checkOf = (id) => st.checks[id] || null;
    const isDone = (it) => !!(checkOf(it.id) && checkOf(it.id).done);
    const pending = [];
    ((d && d.pendingItems) || []).forEach((it) => pending.push({ ...it, source: 'feed' }));
    st.tasks.forEach((it) => pending.push({ ...it, source: 'local' }));
    const open = pending.filter((it) => !isDone(it));
    const done = pending.filter((it) => isDone(it));
    const quick = st.quickMemos.slice().sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));
    // v7.9 — 루틴마다 이 폰의 상태값(활성·일시중지·삭제)을 엮어 준다
    const routines = ((d && d.routines) || []).map((r) => {
      const ov = st.routineOverrides[r.id];
      const status = ov && MEMO_ROUTINE_STATUS.includes(ov.status) ? ov.status : 'active';
      return { ...r, status };
    });
    const liveRoutines = routines.filter((r) => r.status !== 'deleted');
    const pausedRoutines = liveRoutines.filter((r) => r.status === 'paused');
    const deletedRoutines = routines.filter((r) => r.status === 'deleted');
    return {
      pending, open, done, quick, isDone, checkOf, hasFeed: !!d,
      routines, liveRoutines, pausedRoutines, deletedRoutines
    };
  }

  // 빠른 메모 카드의 시각 — '오늘 09:12' / '어제 21:30' / '11/28'
  function memoWhen(iso) {
    const hm = sleepHm(iso);
    if (!hm) return '';
    const ymd = sleepKstYmd(iso);
    const diff = dubokDayNo(dubokTodayYmd()) - dubokDayNo(ymd);
    if (diff === 0) return `오늘 ${hm}`;
    if (diff === 1) return `어제 ${hm}`;
    return `${Number(ymd.slice(5, 7))}/${Number(ymd.slice(8, 10))}`;
  }

  // ⏳ 🔁 📝 상단 배너 3장 — 피드 값이 아니라 지금 목록에서 센다
  function memoKpiPatch(list) {
    const d = memoData();
    return MEMO_FILTERS.map((f) => {
      const card = {
        icon: f.icon, label: f.label, tone: f.tone,
        memoFilter: f.key, popup: '', noteClass: '', valueClass: ''
      };
      if (f.key === 'pending') {
        card.value = `${d.open.length}건`;
        card.note = d.open.length ? d.open[0].title : '밀린 일이 없어요';
      } else if (f.key === 'routines') {
        card.value = `${d.liveRoutines.length}건`;
        const pausedN = d.pausedRoutines.length;
        const activeN = d.liveRoutines.length - pausedN;
        if (!d.liveRoutines.length) card.note = '아직 맡긴 루틴이 없어요';
        // 406px 배너 칸에서는 한 줄로 끝나야 해서 일시중지 건수만 적는다
        else if (pausedN) card.note = `일시중지 ${pausedN}건`;
        else {
          card.note = `${d.liveRoutines[0].badge || d.liveRoutines[0].title}`;
          if (activeN > 1) card.note = `${card.note} 외 ${activeN - 1}건`;
        }
      } else {
        card.value = `${d.quick.length}개`;
        card.note = d.quick.length ? d.quick[0].text : '한 줄 메모를 적어 보세요';
      }
      return card;
    });
  }

  // v7.9 — 배너를 누르면 그 구역 하나로 전환한다 (한 번 더 눌러도 전체 펼침으로 돌아가지 않음)
  function setMemoFilter(key) {
    memoFilter = MEMO_FILTERS.some((f) => f.key === key) ? key : 'pending';
    renderKpis();
    renderMemoPanel();
  }

  function memoAddFromBar(text, tag) {
    const body = memoText(text, 120);
    if (!body) { toast('한 줄 메모를 먼저 적어 주세요'); return false; }
    const useTag = MEMO_TAGS.includes(tag) ? tag : '할일';
    const st = memoState();
    const at = new Date().toISOString();
    const id = `${useTag === '메모' ? 'q' : 't'}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
    if (useTag === '메모') {
      st.quickMemos = [{ id, text: body, at }, ...st.quickMemos].slice(0, 40);
    } else {
      st.tasks = [{ id, title: body, tag: useTag, note: '직접 적은 할일', at }, ...st.tasks].slice(0, 40);
    }
    saveMemoState(st);
    const input = els.memoBlocks ? els.memoBlocks.querySelector('[data-memo-input]') : null;
    if (input) input.value = ''; // 방금 적은 글은 입력칸에서 지운다 (다시 그릴 때 되살아나지 않게)
    renderKpis();
    renderMemoPanel();
    toast(useTag === '메모' ? '📝 빠른 메모에 저장했어요' : `⏳ 확인 대기에 올렸어요 · ${useTag}`);
    return true;
  }

  function memoToggleCheck(id, done) {
    const st = memoState();
    st.checks[id] = { done: !!done, at: new Date().toISOString() };
    saveMemoState(st);
    renderKpis();
    renderMemoPanel();
  }

  function memoRemove(id, kind) {
    const st = memoState();
    if (kind === 'task') {
      const before = st.tasks.length;
      st.tasks = st.tasks.filter((t) => t.id !== id);
      if (st.tasks.length === before) return;
    } else {
      const before = st.quickMemos.length;
      st.quickMemos = st.quickMemos.filter((m) => m.id !== id);
      if (st.quickMemos.length === before) return;
    }
    st.removed[id] = new Date().toISOString(); // 상대 폰·피드에서도 다시 나타나지 않게
    saveMemoState(st);
    renderKpis();
    renderMemoPanel();
    toast(kind === 'task' ? '🗑 할일을 지웠어요' : '🗑 메모를 지웠어요');
  }

  // v7.9 — 맡겨 둔 루틴의 일시중지 · 재개 · 삭제 · 되살리기
  //   피드(routines)는 고치지 않고, 이 폰의 override(id 별 status·at)만 바꿔 기억한다.
  function setMemoRoutineStatus(id, status) {
    const key = String(id || '').slice(0, 40);
    if (!key || !MEMO_ROUTINE_STATUS.includes(status)) return;
    const st = memoState();
    st.routineOverrides[key] = { status, at: new Date().toISOString() };
    saveMemoState(st); // localStorage + careSharedTouch (부부 동기화)
    renderKpis();
    renderMemoPanel();
    if (status === 'paused') toast('⏸ 루틴을 잠시 멈췄어요 · 재개하면 다시 챙겨요');
    else if (status === 'deleted') toast('🗑 루틴을 삭제했어요 · 맨 아래 🗑 삭제된 루틴에서 되살릴 수 있어요');
    else toast('▶ 루틴을 다시 켰어요');
  }

  // 구역 하나를 그리는 조각들
  function memoCheckRow(it, d) {
    const done = d.isDone(it);
    return `
      <li class="memo-check${done ? ' is-done' : ''}">
        <label>
          <input type="checkbox" data-memo-check="${escapeHtml(it.id)}"${done ? ' checked' : ''} />
          <span class="mc-body">
            <b>${escapeHtml(it.title)}</b>
            <em><i class="mc-tag">${escapeHtml(it.tag || '할일')}</i>${it.note ? escapeHtml(it.note) : ''}</em>
          </span>
        </label>
        ${it.source === 'local' ? `<button class="mc-del" type="button" data-memo-del-task="${escapeHtml(it.id)}" aria-label="할일 삭제">✕</button>` : ''}
      </li>`;
  }

  function renderMemoPanel() {
    const box = els.memoBlocks;
    const panel = els.memoPanel;
    if (!box || !panel) return;
    const on = currentCat === 'memo' && currentTab !== 'office';
    panel.hidden = !on;
    if (!on) { box.innerHTML = ''; return; }

    // 다시 그려도 입력 중인 한 줄 메모가 사라지지 않게 값을 들고 간다
    const prevInput = box.querySelector('[data-memo-input]');
    const draft = prevInput ? prevInput.value : '';
    const hadFocus = !!prevInput && document.activeElement === prevInput;
    const caret = hadFocus ? (prevInput.selectionStart || draft.length) : 0;

    const d = memoData();
    const cur = MEMO_FILTERS.some((f) => f.key === memoFilter) ? memoFilter : 'pending';
    const show = (key) => (cur === key);
    const tagChips = MEMO_TAGS.map((t) => `<button class="memo-tag${memoTabTag === t ? ' is-on' : ''}" type="button" data-memo-tag="${escapeHtml(t)}" aria-pressed="${memoTabTag === t}">${escapeHtml(t)}</button>`).join('');

    const pendingBlock = `
      <section class="memo-block" data-memo-block="pending"${show('pending') ? '' : ' hidden'}>
        <div class="memo-block-head">
          <h3><span aria-hidden="true">⏳</span> 밀린 일 · 확인 대기</h3>
          <span class="memo-count">${d.open.length}건</span>
        </div>
        ${d.open.length
          ? `<ul class="memo-check-list">${d.open.map((it) => memoCheckRow(it, d)).join('')}</ul>`
          : '<p class="memo-empty">밀린 일이 없어요. 한 줄 메모에 <b>할일</b> 로 적으면 여기에 쌓여요.</p>'}
        ${d.done.length
          ? `<details class="memo-done"><summary>완료됨 (${d.done.length})</summary>
               <ul class="memo-check-list">${d.done.map((it) => memoCheckRow(it, d)).join('')}</ul>
             </details>`
          : ''}
      </section>`;

    // v7.9 — 루틴 카드: 활성이면 [일시중지]·[삭제], 일시중지면 배지·흐림 + [재개]·[삭제]
    const routineCard = (r) => {
      const paused = r.status === 'paused';
      const badge = paused
        ? '<span class="mr-badge is-paused">일시중지</span>'
        : (r.badge ? `<span class="mr-badge">${escapeHtml(r.badge)}</span>` : '');
      return `
        <li class="memo-routine tone-${escapeHtml(r.tone || 'lav')}${paused ? ' is-paused' : ''}">
          <span class="mr-icon" aria-hidden="true">${escapeHtml(r.icon || '🔁')}</span>
          <div class="mr-body">
            <b>${escapeHtml(r.title)}</b>
            ${r.desc ? `<em>${escapeHtml(r.desc)}</em>` : ''}
          </div>
          ${badge}
          <div class="mr-actions">
            ${paused
              ? `<button class="mr-btn is-resume" type="button" data-routine-resume="${escapeHtml(r.id)}">재개</button>`
              : `<button class="mr-btn" type="button" data-routine-pause="${escapeHtml(r.id)}">일시중지</button>`}
            <button class="mr-btn is-del" type="button" data-routine-del="${escapeHtml(r.id)}">삭제</button>
          </div>
        </li>`;
    };

    const deletedBlock = d.deletedRoutines.length
      ? `<details class="memo-deleted" data-memo-deleted${memoDeletedOpen ? ' open' : ''}>
           <summary>🗑 삭제된 루틴 (${d.deletedRoutines.length})</summary>
           <ul class="memo-deleted-list">${d.deletedRoutines.map((r) => `
             <li>
               <span class="md-icon" aria-hidden="true">${escapeHtml(r.icon || '🔁')}</span>
               <span class="md-title">${escapeHtml(r.title)}</span>
               <button class="mr-btn is-resume" type="button" data-routine-restore="${escapeHtml(r.id)}">되살리기</button>
             </li>`).join('')}</ul>
         </details>`
      : '';

    const routineBlock = `
      <section class="memo-block" data-memo-block="routines"${show('routines') ? '' : ' hidden'}>
        <div class="memo-block-head">
          <h3><span aria-hidden="true">🔁</span> 맡겨 둔 루틴 · 감시 현황</h3>
          <span class="memo-count">${d.liveRoutines.length}건</span>
        </div>
        ${d.liveRoutines.length
          ? `<ul class="memo-routine-list">${d.liveRoutines.map(routineCard).join('')}</ul>`
          : '<p class="memo-empty">지금은 켜 둔 루틴이 없어요. 반복해서 챙길 일을 알려 주시면 여기에 걸어 둘게요.</p>'}
        ${deletedBlock}
      </section>`;

    const quickBlock = `
      <section class="memo-block" data-memo-block="quick"${show('quick') ? '' : ' hidden'}>
        <div class="memo-block-head">
          <h3><span aria-hidden="true">📝</span> 저장된 빠른 메모</h3>
          <span class="memo-count">${d.quick.length}개</span>
        </div>
        ${d.quick.length
          ? `<ul class="memo-quick-list">${d.quick.map((m) => `
              <li class="memo-quick">
                <span class="mq-text">${escapeHtml(m.text)}</span>
                <span class="mq-when">${escapeHtml(memoWhen(m.at))}</span>
                <button class="mq-del" type="button" data-memo-del="${escapeHtml(m.id)}" aria-label="메모 삭제">✕</button>
              </li>`).join('')}</ul>`
          : '<p class="memo-empty">아직 저장한 빠른 메모가 없어요. 위 한 줄 입력에 <b>메모</b> 로 적어 보세요.</p>'}
      </section>`;

    box.innerHTML = `
      <form class="memo-bar" data-memo-form autocomplete="off">
        <div class="memo-bar-row">
          <input class="memo-input" data-memo-input type="text" enterkeyhint="done" maxlength="120"
                 placeholder="생각난 일 한 줄 메모..." value="${escapeHtml(draft)}" aria-label="한 줄 빠른 메모" />
          <button class="memo-add" type="submit">＋ 추가</button>
        </div>
        <div class="memo-tags" role="group" aria-label="메모 태그">${tagChips}</div>
      </form>
      ${pendingBlock}
      ${routineBlock}
      ${quickBlock}`;

    if (hadFocus) {
      const input = box.querySelector('[data-memo-input]');
      if (input) { input.focus(); try { input.setSelectionRange(caret, caret); } catch (e) { /* noop */ } }
    }
  }

  function wireMemoPanel() {
    const box = els.memoBlocks;
    if (!box) return;
    box.addEventListener('submit', (ev) => {
      const form = ev.target.closest('[data-memo-form]');
      if (!form) return;
      ev.preventDefault();
      const input = form.querySelector('[data-memo-input]');
      memoAddFromBar(input ? input.value : '', memoTabTag);
    });
    box.addEventListener('click', (ev) => {
      const tag = ev.target.closest('[data-memo-tag]');
      if (tag) {
        memoTabTag = MEMO_TAGS.includes(tag.dataset.memoTag) ? tag.dataset.memoTag : '할일';
        box.querySelectorAll('[data-memo-tag]').forEach((b) => {
          const on = b.dataset.memoTag === memoTabTag;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        return;
      }
      const delQuick = ev.target.closest('[data-memo-del]');
      if (delQuick) { memoRemove(delQuick.dataset.memoDel, 'quick'); return; }
      const delTask = ev.target.closest('[data-memo-del-task]');
      if (delTask) { memoRemove(delTask.dataset.memoDelTask, 'task'); return; }
      // v7.9 — 맡겨 둔 루틴 상태 제어
      const pauseR = ev.target.closest('[data-routine-pause]');
      if (pauseR) { setMemoRoutineStatus(pauseR.dataset.routinePause, 'paused'); return; }
      const resumeR = ev.target.closest('[data-routine-resume]');
      if (resumeR) { setMemoRoutineStatus(resumeR.dataset.routineResume, 'active'); return; }
      const delR = ev.target.closest('[data-routine-del]');
      if (delR) { setMemoRoutineStatus(delR.dataset.routineDel, 'deleted'); return; }
      const backR = ev.target.closest('[data-routine-restore]');
      if (backR) { setMemoRoutineStatus(backR.dataset.routineRestore, 'active'); return; }
    });
    // '삭제된 루틴' 접이식을 펼쳐 둔 상태를 기억한다 (toggle 은 버블링하지 않아서 capture 로 받는다)
    box.addEventListener('toggle', (ev) => {
      const det = ev.target && ev.target.closest ? ev.target.closest('details[data-memo-deleted]') : null;
      if (det) memoDeletedOpen = !!det.open;
    }, true);
    box.addEventListener('change', (ev) => {
      const cb = ev.target.closest('[data-memo-check]');
      if (!cb) return;
      memoToggleCheck(cb.dataset.memoCheck, cb.checked);
    });
  }

  function renderReports() {
    const list = board.reports
      .filter((r) => r.cat === currentCat)
      .sort((p, q) => new Date(q.at) - new Date(p.at));
    els.reportList.innerHTML = '';
    if (!list.length) {
      const cat = CATEGORIES[currentCat];
      // 투자 탭은 현황 카드가 주인공 — 빈 리포트는 오류가 아니라 자연스러운 안내 한 줄로
      if (currentCat === 'invest') {
        const calm = document.createElement('p');
        calm.className = 'report-calm';
        calm.innerHTML = '<span aria-hidden="true">📈</span> 현재는 계좌별 총액과 손익 현황만 보여드리고 있어요.';
        els.reportList.appendChild(calm);
        return;
      }
      const empty = document.createElement('div');
      empty.className = 'report-empty';
      const emptyMsg = currentCat === 'memo'
        ? '아직 저장된 메모 리포트가 없어요.<br>대화에서 <b>📌 보드에 저장</b>을 누르면 여기에 쌓여요.'
        : '아직 이 탭에 저장된 리포트가 없어요.<br><b>오피스 채팅에서 📌 보드에 저장</b>을 눌러 담아 보세요.';
      empty.innerHTML = `
        <span class="big" aria-hidden="true">🗂️</span>
        <div>${emptyMsg}</div>
        <button class="btn btn-soft" type="button">@${escapeHtml(agentName(cat.agent))}에게 물어보기</button>`;
      empty.querySelector('button').addEventListener('click', askAgentNow);
      els.reportList.appendChild(empty);
      return;
    }
    list.forEach((r) => els.reportList.appendChild(reportCard(r)));
  }

  function agentName(id) {
    const a = byId(id);
    return a ? a.name : '캘리';
  }

  function renderBoard() {
    const cat = CATEGORIES[currentCat] || CATEGORIES.brief;
    els.boardIcon.textContent = cat.icon;
    els.boardName.textContent = cat.label;
    els.boardDesc.textContent = cat.desc;
    els.sampleChip.hidden = !hasSamples();
    renderKpis();
    renderCareEvents();
    renderCareInline();
    renderMoneyInline();
    renderMemoPanel();
    renderReports();
    const a = byId(cat.agent);
    els.askAgent.textContent = `@${a ? a.name : '캘리'}에게 물어보기`;
    els.ctaTitle.textContent = `${cat.label} 담당 ${a ? a.name : '캘리'}에게 바로 물어보기`;
    els.ctaSub.textContent = '오피스 탭으로 돌아가 질문을 이어가면 돼요.';
    // 리포트는 비서가 쓰는 것 — 메모 탭에서만 직접 쓰기를 남긴다
    if (els.addReport) {
      const manual = currentCat === 'memo';
      els.addReport.textContent = manual ? '＋ 새 메모' : '✨ 리포트 요청';
      els.addReport.classList.toggle('btn-request', !manual);
      els.addReport.setAttribute('aria-label', manual
        ? '메모를 직접 추가'
        : `${cat.label} 담당 ${a ? a.name : '캘리'}에게 리포트를 요청`);
    }
    const sub = $('#reportsSub');
    const count = board.reports.filter((r) => r.cat === currentCat).length;
    const isMemo = currentCat === 'memo';
    // v6.1 — 📝 메모 탭은 '사용자와 끌끌이가 하기로 한 일'을 잊지 않게 모아 두는 곳
    const head = $('#reportsTitle');
    if (head) head.textContent = isMemo ? '📄 메모 리포트' : '세션 리포트';
    if (sub) {
      if (isMemo) sub.textContent = count ? `대화에서 담아 둔 메모 ${count}개` : '대화에서 📌 보드에 저장한 기록';
      else if (count) sub.textContent = `${cat.label} 탭에 ${count}개의 리포트`;
      else sub.textContent = currentCat === 'invest' ? '계좌별 현황 요약' : 'AI 비서와 함께 정리한 결과물';
    }
  }

  /* ---- v7.0 — 배우자 전용 육아 앱 모드 ----
     care.html 은 같은 화면 구조·같은 app.js 를 쓰되, 탭바를 감추고 육아 탭만 보여 준다.
     헤더는 '우리 아이 육아' + 새로고침(동기화) + 설정만 남긴다. */
  function applyCareMode() {
    if (!IS_CARE_APP) return;
    document.body.classList.add('is-care-only');
    const h1 = document.querySelector('.brand-text h1');
    if (h1) h1.textContent = '우리 아이 육아';
    const badge = document.querySelector('.brand-badge');
    if (badge) badge.textContent = '👶';
    if (els.careSyncBtn) els.careSyncBtn.hidden = false;
    if (els.recall) els.recall.hidden = true;      // 전체 호출은 오피스 채팅용
    if (els.onlineChip) els.onlineChip.hidden = true;
    const foot = document.querySelector('.footer span:last-child');
    if (foot) foot.textContent = `우리 아이 육아 · v${CARE_APP_VERSION}`;
    if (els.copyCareLink) els.copyCareLink.hidden = true; // 링크 복사는 본 앱에서만
    document.title = '👶 우리 아이 육아';
    updateCareConnectBanner(); // v7.2 — 피드 주소가 비어 있으면 첫 연결 배너
  }

  function scrollTabIntoView(btn) {
    const bar = els.tabScroll;
    const barRect = bar.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const delta = (bRect.left - barRect.left) - (bar.clientWidth - btn.offsetWidth) / 2;
    if (Math.abs(delta) > 4) bar.scrollTo({ left: Math.max(0, bar.scrollLeft + delta), behavior: 'smooth' });
  }

  // v6.1 — 오른쪽에 더 볼 탭이 있을 때만 은은한 페이드 힌트를 켠다
  //   · 끝까지 스크롤했거나 가로 스크롤이 필요 없는 넓은 화면에서는 끔
  function updateTabFade() {
    const bar = els.tabScroll;
    const wrap = els.tabbar;
    if (!bar || !wrap) return;
    const max = Math.max(0, bar.scrollWidth - bar.clientWidth);
    wrap.classList.toggle('has-more-right', max > 2 && bar.scrollLeft < max - 2);
  }

  // 활성 탭이 페이드나 오른쪽 끝에 가리지 않게 꼭 보이는 자리로 데려온다
  //   (글꼴이 늦게 도착해 탭 폭이 커지면 마지막 탭이 잘리곤 했다)
  function ensureActiveTabVisible() {
    const bar = els.tabScroll;
    if (!bar) return;
    const btn = bar.querySelector('.tab.is-active');
    if (!btn) return;
    const barRect = bar.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const pad = 6;
    let dx = 0;
    if (bRect.right > barRect.right - pad) dx = bRect.right - (barRect.right - pad);
    else if (bRect.left < barRect.left + pad) dx = bRect.left - (barRect.left + pad);
    if (Math.abs(dx) > 1) {
      // 작은 보정은 애니메이션 없이 바로 맞춰 부드러운 스크롤과 엉키지 않게
      bar.scrollTo({ left: bar.scrollLeft + dx, behavior: Math.abs(dx) > 60 ? 'smooth' : 'auto' });
    }
  }

  function refreshTabBar() {
    ensureActiveTabVisible();
    updateTabFade();
  }

  function setTab(id, opts) {
    if (IS_CARE_APP) id = 'care'; // 육아 전용 앱에는 다른 탭이 없다
    const tab = id === 'office' ? 'office' : (CATEGORIES[id] ? id : 'brief');
    currentTab = tab;
    const isOffice = tab === 'office';
    els.officeView.hidden = !isOffice;
    els.boardView.hidden = isOffice;
    els.boardView.setAttribute('aria-labelledby', `tab-${isOffice ? 'brief' : tab}`);
    els.tabList.querySelectorAll('.tab').forEach((btn) => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
      if (on) {
        // 스와이프로 넘어왔을 때는 활성 탭을 화면 가운데로 부드럽게 데려온다
        if (opts && opts.fromSwipe) {
          try {
            btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
          } catch (e) { scrollTabIntoView(btn); }
        } else {
          scrollTabIntoView(btn);
        }
      }
    });
    if (!isOffice) {
      currentCat = tab;
      renderBoard();
    } else {
      requestAnimationFrame(() => resizeCanvas());
      // v6.3 — 오피스로 돌아오면 채팅은 늘 최근 대화(맨 아래)에서 시작
      requestAnimationFrame(pinChatBottom);
    }
    try { localStorage.setItem(TAB_STORE, tab); } catch (e) { /* noop */ }
    if (!(opts && opts.keepScroll)) window.scrollTo({ top: 0, behavior: 'smooth' });
    // 탭을 옮기며 줄이 움직인 뒤 페이드 힌트를 다시 계산 (부드러운 스크롤이 끝난 뒤 한 번 더)
    requestAnimationFrame(refreshTabBar);
    window.clearTimeout(setTab.timer);
    setTab.timer = window.setTimeout(refreshTabBar, 360);
  }

  /* ---- v5.5 좌우 스와이프로 세션(탭) 전환 ---- */

  // 탭 순서: 오피스 → 브리핑 → 가계부 → 투자 → 앱테크 → 육아·여행 → 메모
  const TAB_SEQUENCE = ['office'].concat(CAT_ORDER);

  const SWIPE = {
    minDistance: 55,   // 가로로 이만큼은 움직여야 전환 (px)
    slope: 1.4,        // |dx| > |dy| * 1.4 — 대각선·세로 스크롤 구분
    maxDuration: 700,  // 너무 느린 드래그는 전환하지 않음 (ms)
    lockMs: 320        // 전환 직후 연속 입력 방지
  };

  let swipeStart = null;
  let swipeLockUntil = 0;

  // 열려 있는 팝업/모달이 있으면 스와이프 전환 금지
  function anyModalOpen() {
    return !!document.querySelector('.modal:not([hidden])');
  }

  // 스와이프로 넘기면 안 되는 곳에서 시작한 터치인지 (기존 인터랙션과 충돌 방지)
  function isSwipeExcluded(node) {
    const el0 = node && node.nodeType === 1 ? node : (node && node.parentElement);
    if (!el0 || !el0.closest) return true;
    // 헤더·탭바(가로 스크롤) · 모달 · 푸터 · 토스트
    if (el0.closest('.top-stack, .tabbar, .tab-scroll, .modal, .toast, .footer')) return true;
    // 입력·선택·캔버스(오피스 방 도면, 차트) 위에서는 원래 동작을 지킨다
    if (el0.closest('input, textarea, select, canvas, [contenteditable="true"], [role="slider"], [role="tablist"]')) return true;
    // 가로 스크롤이 실제로 있는 요소(넘치는 카드 줄 등) 위에서 시작한 터치는 제외
    let el = el0;
    for (let i = 0; el && el !== document.body && i < 8; i++) {
      const st = window.getComputedStyle(el);
      const ox = st.overflowX;
      if ((ox === 'auto' || ox === 'scroll') && el.scrollWidth > el.clientWidth + 4) return true;
      el = el.parentElement;
    }
    return false;
  }

  // 전환된 화면에 짧은 fade + slide 애니메이션 (과하지 않게 190ms)
  function playSwipeIn(view, step) {
    if (!view) return;
    view.classList.remove('swipe-in');
    view.style.setProperty('--swipe-from', step > 0 ? '18px' : '-18px');
    void view.offsetWidth; // 애니메이션 재시작
    view.classList.add('swipe-in');
    window.setTimeout(() => view.classList.remove('swipe-in'), 280);
  }

  function onSwipeStart(e) {
    swipeStart = null;
    if (e.touches && e.touches.length !== 1) return;
    if (Date.now() < swipeLockUntil) return;
    if (anyModalOpen()) return;
    if (isSwipeExcluded(e.target)) return;
    const t = e.touches[0];
    swipeStart = { x: t.clientX, y: t.clientY, at: Date.now(), vertical: false };
  }

  function onSwipeMove(e) {
    if (!swipeStart || swipeStart.vertical) return;
    if (!e.touches || e.touches.length !== 1) { swipeStart = null; return; }
    const t = e.touches[0];
    const dx = t.clientX - swipeStart.x;
    const dy = t.clientY - swipeStart.y;
    // 세로로 더 크게 움직이면 그 순간 스크롤로 확정 — 손을 떼도 전환하지 않는다
    if (Math.abs(dy) > 12 && Math.abs(dy) >= Math.abs(dx)) swipeStart.vertical = true;
  }

  function onSwipeEnd(e) {
    const s = swipeStart;
    swipeStart = null;
    if (!s || s.vertical) return;
    if (anyModalOpen()) return;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    const elapsed = Date.now() - s.at;
    if (elapsed > SWIPE.maxDuration) return;                       // 너무 느린 드래그
    if (Math.abs(dx) < SWIPE.minDistance) return;                  // 짧은 탭·미세 이동
    if (Math.abs(dx) <= Math.abs(dy) * SWIPE.slope) return;        // 대각선·세로 스크롤

    const step = dx < 0 ? 1 : -1;   // 왼쪽으로 밀면 다음 탭, 오른쪽으로 밀면 이전 탭
    const idx = TAB_SEQUENCE.indexOf(currentTab);
    const nextIdx = idx + step;
    if (idx < 0 || nextIdx < 0 || nextIdx >= TAB_SEQUENCE.length) return; // 양 끝에서는 그대로

    swipeLockUntil = Date.now() + SWIPE.lockMs;
    const nextTab = TAB_SEQUENCE[nextIdx];
    setTab(nextTab, { fromSwipe: step });
    playSwipeIn(nextTab === 'office' ? els.officeView : els.boardView, step);
  }

  function bindSwipeEvents() {
    if (IS_CARE_APP) return; // 육아 전용 앱은 넘길 탭이 없다
    document.addEventListener('touchstart', onSwipeStart, { passive: true });
    document.addEventListener('touchmove', onSwipeMove, { passive: true });
    document.addEventListener('touchend', onSwipeEnd, { passive: true });
    document.addEventListener('touchcancel', () => { swipeStart = null; }, { passive: true });
  }

  function askAgentNow() {
    const cat = CATEGORIES[currentCat] || CATEGORIES.brief;
    const a = byId(cat.agent);
    setTab('office', { keepScroll: true });
    insertMention(a ? a.name : '캘리');
    if (els.chatCard) els.chatCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      els.input.focus({ preventScroll: true });
      scrollChat();
    }, 160);
  }

  // ✨ 리포트 요청 — 보드 탭에서 오피스로 돌아가 담당 비서에게 리포트를 부탁하는 문장을 채운다
  function requestReport() {
    const cat = CATEGORIES[currentCat] || CATEGORIES.brief;
    const a = byId(cat.agent);
    const name = a ? a.name : '캘리';
    const phrase = `@${name} 리포트 만들어줘: `;
    setTab('office', { keepScroll: true });
    const draft = els.input.value.trim();
    els.input.value = draft ? `${draft} ${phrase}` : phrase;
    els.input.focus({ preventScroll: true });
    const pos = els.input.value.length;
    try { els.input.setSelectionRange(pos, pos); } catch (e) { /* noop */ }
    els.stageTip.classList.add('hide');
    if (els.chatCard) els.chatCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast(`✍️ ${name}에게 ${cat.label} 리포트를 부탁할 준비를 했어요`);
  }

  /* ---- v6.3 — 팝업 히스토리 · 바탕 화면 스크롤 잠금 ----------------
     안드로이드·모바일 PWA 에서 팝업이 열린 채 뒤로가기를 누르면 앱이 통째로 닫히던 문제.
       · 팝업을 열면 history.pushState 로 엔트리를 하나 쌓고,
       · popstate(뒤로가기)가 오면 앱을 닫지 않고 지금 열린 팝업만 닫는다.
       · ✕·배경 딤·Esc·탭 이동으로 닫을 때는 history.go(-n) 으로 쌓은 엔트리를 함께 걷어내
         다음 뒤로가기가 '한 번'에 앱을 나갈 수 있게 한다(두 번 눌러야 하던 문제 방지).
     같은 시기에 팝업이 열린 동안 html·body 스크롤을 잠그고, 닫으면 원래 위치로 되돌린다. */

  const popupStack = [];        // [{ key, close }] — 열린 순서대로
  let popupSeq = 0;
  let popupHistoryPending = 0;  // 우리가 UI로 닫으며 부른 히스토리 이동 수(그 popstate 는 무시)
  let popupClosingFromHistory = false;

  function pushPopupLayer(key, close) {
    if (!key || popupStack.some((l) => l.key === key)) return;
    popupStack.push({ key, close });
    popupSeq += 1;
    try {
      history.pushState({ secPopup: popupSeq, key }, '');
    } catch (e) { /* file:// 미리보기 등 히스토리를 못 쓰는 환경 */ }
    updateBodyScrollLock();
  }

  // UI로 닫을 때 — 이 팝업과 그 위에 쌓인 레이어의 히스토리 엔트리를 함께 걷어낸다
  function releasePopupLayer(key) {
    if (popupClosingFromHistory) return;
    const at = popupStack.findIndex((l) => l.key === key);
    if (at < 0) return;
    const removed = popupStack.length - at;
    popupStack.length = at;
    if (removed > 0) {
      popupHistoryPending += 1; // history.go(-n) 은 popstate 를 한 번만 보낸다
      try {
        history.go(-removed);
      } catch (e) {
        popupHistoryPending = Math.max(0, popupHistoryPending - 1);
      }
    }
    updateBodyScrollLock();
  }

  function popupLayerCount() { return popupStack.length; }

  window.addEventListener('popstate', () => {
    if (popupHistoryPending > 0) { popupHistoryPending -= 1; return; }
    if (!popupStack.length) return; // 열린 팝업이 없으면 브라우저 기본 동작(앱 나가기)에 맡긴다
    const layer = popupStack.pop();
    popupClosingFromHistory = true;
    try {
      if (layer && typeof layer.close === 'function') layer.close();
    } finally {
      popupClosingFromHistory = false;
    }
    updateBodyScrollLock();
  });

  /* ---- 바탕 화면 스크롤 잠금 ----
     body 를 position:fixed 로 붙잡고(top:-scrollY) 잠그면 모바일 터치 스크롤이
     팝업 뒤 배경으로 번지지 않는다. 닫을 때는 잠그기 전 위치로 정확히 되돌린다. */

  let bodyScrollLock = null;

  function lockBodyScroll() {
    if (bodyScrollLock) return;
    const y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    bodyScrollLock = { y };
    document.documentElement.classList.add('is-modal-open');
    document.body.classList.add('is-modal-open');
    document.body.style.top = `-${y}px`;
  }

  function unlockBodyScroll() {
    if (!bodyScrollLock) return;
    const y = bodyScrollLock.y || 0;
    bodyScrollLock = null;
    document.body.classList.remove('is-modal-open');
    document.documentElement.classList.remove('is-modal-open');
    document.body.style.top = '';
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    html.style.scrollBehavior = prev;
  }

  function updateBodyScrollLock() {
    if (popupStack.length) lockBodyScroll();
    else unlockBodyScroll();
  }

  /* ---- 가계부 상세 팝업 (카드 실적 · 분야별 지출 · 출금 예정) ---- */

  const MONEY_KIND_META = {
    cards: { icon: '💳', title: '카드 실적 & 추천' },
    spending: { icon: '👛', title: '이번 달 지출 추이' },
    debits: { icon: '📅', title: '다가오는 출금' }
  };

  // 피드가 없을 때(샘플 보드) 보여 줄 가상의 가계부 상세 — 전부 샘플
  const MONEY_DEMO = {
    monthLabel: '샘플 · 이번 달',
    totalSpending: 1248500,
    cards: [
      {
        name: 'KB국민 KNP 복지카드', used: 2320000, tier: '샘플 데이터',
        limits: [
          { area: '음식점·카페 (10%)', used: 120000, capSpend: 150000, maxDiscount: 15000, status: '한도 임박' },
          { area: '쇼핑·마트 (10%)', used: 75000, capSpend: 150000, maxDiscount: 15000, status: '여유 있음' }
        ]
      }
    ],
    categories: [
      { name: '식비', amount: 420000 },
      { name: '공과금', amount: 310000 },
      { name: '쇼핑', amount: 268500 },
      { name: '카페', amount: 95000 },
      { name: '구독', amount: 99000 },
      { name: '교통', amount: 56000 }
    ],
    upcomingDebits: [
      { date: '2026-12-14', title: 'KB국민카드 결제예정', amount: 812000, note: '샘플 · 정기 결제일' },
      { date: '2026-12-25', title: '보험료 자동이체', amount: 221750, note: '샘플 · 현대해상' }
    ]
  };

  // 샘플 보드에서도 새 가계부 화면(페이스 배지 · 추이 그래프 · 최근 지출)이 보이게 가상의 흐름을 채운다
  const MONEY_DEMO_FLOW = [0, 35000, 35000, 128000, 210000, 320000, 355000, 420000, 455000, 520000, 610000, 660000, 720000, 810000, 860000, 960000, 1120000, 1248500];
  MONEY_DEMO.monthlyBudget = 2000000;
  MONEY_DEMO.totalDays = 31;
  MONEY_DEMO.elapsedDay = MONEY_DEMO_FLOW.length;
  MONEY_DEMO.projectedTotal = Math.round((1248500 / MONEY_DEMO_FLOW.length) * 31);
  MONEY_DEMO.dailyCumulative = MONEY_DEMO_FLOW.map((cum, i) => ({ day: i + 1, cum }));
  MONEY_DEMO.prevDailyCumulative = MONEY_DEMO.dailyCumulative.map((p) => ({ day: p.day, cum: Math.round(p.cum * 0.88) }));
  MONEY_DEMO.recentTransactions = [
    { date: '', time: '21:10', merchant: '동네마트', card: 'KB국민', category: '식비', amount: 28400 },
    { date: '', time: '19:02', merchant: '온라인쇼핑', card: '삼성 마일리지', category: '쇼핑', amount: 39800 },
    { date: '', time: '13:24', merchant: '카페 온도', card: 'KB국민', category: '카페', amount: 4500 },
    { date: '', time: '10:05', merchant: '약국', card: 'KB국민', category: '의료', amount: 6300 },
    { date: '', time: '08:12', merchant: '편의점', card: '삼성 마일리지', category: '식비', amount: 3200 }
  ];

  const mmNumber = (v) => {
    if (typeof v === 'number' && Number.isFinite(v)) return Math.round(v);
    const n = Number(String(v == null ? '' : v).replace(/[^\d.-]/g, ''));
    return Number.isFinite(n) ? Math.round(n) : 0;
  };
  const mmWon = (n) => `${mmNumber(n).toLocaleString('ko-KR')}`;
  const MM_TONES = ['peach', 'lav', 'mint', 'sky', 'pink'];

  function normalizeMoneyDetails(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const cards = (Array.isArray(raw.cards) ? raw.cards : []).slice(0, 4).map((c) => {
      const card = (c && typeof c === 'object') ? c : {};
      return {
        name: clip(card.name || '', 40),
        used: mmNumber(card.used),
        tier: clip(card.tier || '', 60),
        limits: (Array.isArray(card.limits) ? card.limits : []).slice(0, 8).map((l) => {
          const lim = (l && typeof l === 'object') ? l : {};
          return {
            area: clip(lim.area || '기타', 40),
            used: mmNumber(lim.used),
            capSpend: mmNumber(lim.capSpend),
            maxDiscount: mmNumber(lim.maxDiscount),
            status: clip(lim.status || '', 30)
          };
        })
      };
    }).filter((c) => c.name);
    const categories = (Array.isArray(raw.categories) ? raw.categories : []).slice(0, 12).map((c) => {
      const item = (c && typeof c === 'object') ? c : {};
      return { name: clip(item.name || '기타', 20), amount: mmNumber(item.amount) };
    }).filter((c) => c.amount > 0).sort((a, b) => b.amount - a.amount);
    const upcomingDebits = (Array.isArray(raw.upcomingDebits) ? raw.upcomingDebits : []).slice(0, 12).map((d) => {
      const item = (d && typeof d === 'object') ? d : {};
      const day = clip(item.date || '', 24).slice(0, 10);
      return {
        date: /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : '',
        title: clip(item.title || item.name || '', 40),
        amount: item.amount == null || item.amount === '' ? null : mmNumber(item.amount),
        note: clip(item.note || '', 60)
      };
    }).filter((d) => d.title).sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
    const sum = categories.reduce((s, c) => s + c.amount, 0);
    const totalSpending = mmNumber(raw.totalSpending) || sum;
    // v7.1 — 일별 누적 지출(이번 달 · 지난 달) · 최근 지출 5건 · 목표 예산
    const daySeries = (list) => {
      if (!Array.isArray(list)) return [];
      const out = list.map((item, i) => {
        if (item && typeof item === 'object') {
          const day = mmNumber(item.day) || (i + 1);
          const cumVal = item.cum != null ? item.cum : (item.total != null ? item.total : item.amount);
          return { day, cum: mmNumber(cumVal) };
        }
        return { day: i + 1, cum: mmNumber(item) };
      }).filter((p) => p.day >= 1 && p.day <= 31 && p.cum >= 0);
      out.sort((a, b) => a.day - b.day);
      const seen = new Set();
      return out.filter((p) => (seen.has(p.day) ? false : (seen.add(p.day), true)));
    };
    const dailyCumulative = daySeries(raw.dailyCumulative);
    const prevDailyCumulative = daySeries(raw.prevDailyCumulative);
    const recentTransactions = (Array.isArray(raw.recentTransactions) ? raw.recentTransactions : []).slice(0, 6).map((t) => {
      const item = (t && typeof t === 'object') ? t : {};
      const day = clip(item.date || '', 24).slice(0, 10);
      const time = clip(item.time || '', 8);
      return {
        date: /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : '',
        time: /^\d{1,2}:\d{2}$/.test(time) ? time.padStart(5, '0') : '',
        merchant: clip(item.merchant || item.name || item.title || '', 30),
        card: clip(item.card || '', 14),
        category: clip(item.category || '', 12),
        amount: mmNumber(item.amount)
      };
    }).filter((t) => t.merchant && t.amount > 0);
    const monthlyBudget = mmNumber(raw.monthlyBudget);
    const totalDays = Math.min(31, mmNumber(raw.totalDays) || 0);
    const elapsedDay = Math.min(totalDays || 31, mmNumber(raw.elapsedDay) || 0);
    const projectedTotal = mmNumber(raw.projectedTotal) || 0;
    if (!cards.length && !categories.length && !upcomingDebits.length && !dailyCumulative.length && !recentTransactions.length) return null;
    return {
      monthLabel: clip(raw.monthLabel || '', 40), totalSpending, cards, categories, upcomingDebits,
      dailyCumulative, prevDailyCumulative, recentTransactions,
      monthlyBudget, totalDays, elapsedDay, projectedTotal,
      salaryDeposit: mmNumber(raw.salaryDeposit), budgetSource: clip(raw.budgetSource || '', 80)
    };
  }

  /* ---- 투자 추이 스냅샷 (매일 피드에 쌓이는 investHistory) ---- */

  const INVEST_ACCOUNTS = ['total', 'brokerage', 'pension'];

  const invNumber = (v) => {
    if (v == null || v === '') return null;
    if (typeof v === 'number' && Number.isFinite(v)) return Math.round(v);
    const n = Number(String(v).replace(/[^\d.-]/g, ''));
    return Number.isFinite(n) ? Math.round(n) : null;
  };

  // v7.3 — 손익률은 소수점을 살려야 해서 원 단위와 따로 읽는다 ('-2.95%' → -2.95)
  const invPctValue = (v) => {
    if (v == null || v === '') return null;
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    const n = Number(String(v).replace(/[^\d.-]/g, ''));
    return Number.isFinite(n) ? n : null;
  };

  // 하루치 스냅샷 — 계좌별 { 원금, 총액, 평가손익 } 로 다듬는다 (손익이 없으면 총액-원금)
  function normalizeInvestSnapshot(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const day = String(raw.date || raw.at || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
    const snap = { date: day };
    let has = false;
    INVEST_ACCOUNTS.forEach((key) => {
      const src = raw[key];
      if (!src || typeof src !== 'object') return;
      // v7.3 — totalEval·profitLoss 표기로 와도 같은 값으로 읽는다
      const principal = invNumber(src.principal != null ? src.principal : (src.invested != null ? src.invested : src.principalAmount));
      const value = invNumber(src.value != null ? src.value : (src.totalEval != null ? src.totalEval : src.evalAmount));
      if (principal == null && value == null) return;
      const p = principal == null ? 0 : principal;
      const v = value == null ? 0 : value;
      const pl = invNumber(src.pl != null ? src.pl : (src.profitLoss != null ? src.profitLoss : src.plAmount));
      // 손익률은 피드가 주면 그대로(returnPct · rate), 없으면 그리지 않고 표에서 계산한다
      const rate = invPctValue(src.returnPct != null ? src.returnPct : src.rate);
      snap[key] = { principal: p, value: v, pl: pl == null ? v - p : pl };
      if (rate != null) snap[key].rate = rate;
      has = true;
    });
    return has ? snap : null;
  }

  function normalizeInvestHistory(raw) {
    if (!Array.isArray(raw)) return [];
    const byDate = new Map();
    raw.forEach((item) => {
      const snap = normalizeInvestSnapshot(item);
      if (snap) byDate.set(snap.date, snap);
    });
    return Array.from(byDate.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-400);
  }

  /* ---- 앱테크 상세 (네이버페이 · 응모 현황 · 피붕이 루틴) ---- */

  const EARN_TONES = ['peach', 'lav', 'mint', 'sky', 'pink'];

  function normalizeEarnDetails(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const asOf = clip(raw.asOf || '', 40);

    const npayRaw = (raw.npay && typeof raw.npay === 'object') ? raw.npay : null;
    const npay = npayRaw ? (() => {
      const history = (Array.isArray(npayRaw.history) ? npayRaw.history : []).slice(0, 20).map((h) => {
        const item = (h && typeof h === 'object') ? h : {};
        return {
          date: clip(item.date || '', 24),
          title: clip(item.title || item.name || '', 60),
          amount: mmNumber(item.amount),
          note: clip(item.note || '', 60)
        };
      }).filter((h) => h.title);
      const points = mmNumber(npayRaw.points);
      const money = mmNumber(npayRaw.money);
      const totalBalance = npayRaw.totalBalance == null ? points + money : mmNumber(npayRaw.totalBalance);
      const monthEarned = npayRaw.monthEarned == null ? 0 : mmNumber(npayRaw.monthEarned);
      return { totalBalance, points, money, monthEarned, history };
    })() : null;

    const entriesRaw = (raw.entries && typeof raw.entries === 'object') ? raw.entries : null;
    const entries = entriesRaw ? (() => {
      const items = (Array.isArray(entriesRaw.items) ? entriesRaw.items : []).slice(0, 20).map((e) => {
        const item = (e && typeof e === 'object') ? e : {};
        return {
          date: clip(item.date || '', 12),
          weekday: clip(item.weekday || '', 2),
          title: clip(item.title || item.name || '', 60),
          prize: clip(item.prize || item.org || '', 60),
          appliedAt: clip(item.appliedAt || item.applied || '', 24)
        };
      }).filter((e) => e.title);
      const totalCount = entriesRaw.totalCount == null ? items.length : mmNumber(entriesRaw.totalCount);
      return { totalCount, items };
    })() : null;

    const routineRaw = (raw.routine && typeof raw.routine === 'object') ? raw.routine : null;
    const routine = routineRaw ? {
      status: clip(routineRaw.status || '', 20),
      schedule: clip(routineRaw.schedule || '', 60),
      phone: clip(routineRaw.phone || '', 40),
      results: (Array.isArray(routineRaw.results) ? routineRaw.results : []).slice(0, 10).map((r, i) => {
        const item = (r && typeof r === 'object') ? r : {};
        return {
          label: clip(item.label || '항목', 30),
          value: clip(item.value || '', 80),
          tone: EARN_TONES.includes(item.tone) ? item.tone : EARN_TONES[i % EARN_TONES.length]
        };
      }).filter((r) => r.value)
    } : null;

    if (!npay && !entries && !routine) return null;
    return { asOf, npay, entries, routine };
  }

  function earnDetailsFor() {
    return board.earn || null;
  }

  /* ---- v7.8 — 📝 메모 탭이 받는 피드 상세 (memoDetails)
     · pendingItems: 확인 대기·결정 대기·할일 체크박스 목록 (피드가 정해 주는 고정 목록)
     · routines: 맡겨 둔 루틴·감시 현황 카드 (아이콘 · 루틴명 · 상태 배지 · 한 줄 설명) */
  function normalizeMemoDetails(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const pendingItems = (Array.isArray(raw.pendingItems) ? raw.pendingItems : []).slice(0, 40).map((p, i) => {
      const o = (p && typeof p === 'object') ? p : {};
      const title = memoText(o.title || o.label, 90);
      if (!title) return null;
      return {
        id: String(o.id || `p${i}`).slice(0, 40),
        title,
        tag: memoText(o.tag, 12) || '할일',
        note: memoText(o.note, 80)
      };
    }).filter(Boolean);
    const routines = (Array.isArray(raw.routines) ? raw.routines : []).slice(0, 20).map((r, i) => {
      const o = (r && typeof r === 'object') ? r : {};
      const title = memoText(o.title || o.label, 60);
      if (!title) return null;
      return {
        id: String(o.id || `rt${i}`).slice(0, 30),
        icon: memoText(o.icon, 4) || '🔁',
        title,
        badge: memoText(o.badge, 16),
        tone: KPI_TONES.includes(o.tone) ? o.tone : KPI_TONES[i % KPI_TONES.length],
        desc: memoText(o.desc, 90)
      };
    }).filter(Boolean);
    if (!pendingItems.length && !routines.length) return null;
    return { pendingItems, routines };
  }
  // 실제 피드 → 저장된 값 → (샘플 보드일 때) 예시 순으로 고른다
  function moneyDetailsFor() {
    if (board.money) return { data: board.money, sample: false };
    if (board.sampleKpis) return { data: normalizeMoneyDetails(MONEY_DEMO), sample: true };
    return { data: null, sample: false };
  }

  /* ---- v7.1 가계부 페이스 · 만원 표기 ---- */

  const mmMan = (n) => {
    const man = mmNumber(n) / 10000;
    return `${man.toFixed(1).replace(/\.0$/, '')}만`;
  };

  const moneySpent = (m) => (m && m.totalSpending)
    || (m && Array.isArray(m.categories) ? m.categories.reduce((s, c) => s + c.amount, 0) : 0);

  // 목표 월 지출(급여 입금액 − 100만원) 대비 지금 속도 — 🟢 순항 / 🟠 주의 / 🔴 초과
  function moneyPace(m) {
    if (!m) return null;
    const total = moneySpent(m);
    const budget = mmNumber(m.monthlyBudget);
    if (!budget) return null;
    const days = m.totalDays || 30;
    const elapsed = Math.max(1, Math.min(days, m.elapsedDay || days));
    const ratio = total / budget;
    const pace = ratio / (elapsed / days);
    let level = 'good';
    let label = '순항';
    let icon = '🟢';
    if (ratio >= 1) { level = 'over'; label = '초과'; icon = '🔴'; }
    else if (pace > 1.03) { level = 'warn'; label = '주의'; icon = '🟠'; }
    const projected = mmNumber(m.projectedTotal) || Math.round((total / elapsed) * days);
    return { total, budget, ratio, pct: ratio * 100, pace, level, label, icon, projected, days, elapsed, left: budget - total };
  }

  // 가계부 '이번 달 지출' 배너 — 우상단 페이스 배지 + 하단 목표 대비 %
  function moneySpendKpiPatch(list) {
    const picked = moneyDetailsFor();
    const pace = moneyPace(picked.data);
    if (!pace) return list;
    const target = list.find((k) => k.popup === 'spending') || list[1];
    if (!target) return list;
    target.popup = 'spending';
    target.placeholder = false;
    target.badge = { icon: pace.icon, label: pace.label, level: pace.level };
    target.note = `목표 ${mmMan(pace.budget)} 대비 ${pace.pct.toFixed(1)}%`;
    return list;
  }

  let lastMoneyTrigger = null;

  function openMoneyModal(kind, trigger) {
    const key = MONEY_POPUP_KINDS.includes(kind) ? kind : 'cards';
    const meta = MONEY_KIND_META[key] || MONEY_KIND_META.cards;
    const picked = moneyDetailsFor();
    const data = picked.data;
    const now = new Date();
    const todayLabel = `${now.getMonth() + 1}/${now.getDate()}`;
    const lead = key === 'debits'
      ? `오늘(${todayLabel}) 기준 날짜순 · D-day 포함`
      : `${data && data.monthLabel ? data.monthLabel : '이번 달'} 기준`;
    els.moneyModalTitle.textContent = `${meta.icon} ${meta.title}`;
    els.moneyModalBody.innerHTML = data
      ? `${picked.sample ? '<p class="mm-sample">샘플 데이터로 보여 드려요. ⚙️ 설정에서 피드를 연결하면 실제 가계부가 채워져요.</p>' : ''}
         <p class="mm-lead">${escapeHtml(lead)}</p>
         ${key === 'cards' ? moneyCardsHtml(data) : key === 'spending' ? moneySpendingHtml(data) : moneyDebitsHtml(data)}`
      : moneyEmptyHtml();
    lastMoneyTrigger = trigger || null;
    if (els.earnModal && !els.earnModal.hidden) closeEarnModal();
    if (els.briefModal && !els.briefModal.hidden) closeBriefModal();
    els.moneyModal.hidden = false;
    pushPopupLayer('money', closeMoneyModal);
    if (els.moneyModalClose) els.moneyModalClose.focus({ preventScroll: true });
  }

  function closeMoneyModal() {
    els.moneyModal.hidden = true;
    releasePopupLayer('money');
    els.moneyModalBody.innerHTML = '';
    const back = lastMoneyTrigger;
    lastMoneyTrigger = null;
    if (back && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
  }

  // 상세 데이터가 없을 때 — 오류처럼 보이지 않게, 지금 보이는 요약만 짚어 준다
  function moneyEmptyHtml() {
    const list = kpisFor('money');
    return `
      <div class="mm-empty">
        <span class="mm-empty-ico" aria-hidden="true">🧾</span>
        <p><b>아직 상세 가계부가 없어요.</b><br>⚙️ 설정 → 실제 데이터 피드에 <code>moneyDetails</code>를 넣으면 카드별 한도·분야별 지출·출금 예정표가 채워져요.</p>
        ${list.length ? `<ul class="mm-empty-kpis">${list.map((k) => `<li><span>${escapeHtml(k.icon || '')} ${escapeHtml(k.label || '')}</span><b>${escapeHtml(k.value || '—')}</b></li>`).join('')}</ul>` : ''}
      </div>`;
  }

  function mmGaugeTone(ratio, unlimited) {
    if (unlimited) return 'mint';
    if (ratio >= 1) return 'peach';
    if (ratio >= 0.7) return 'lav';
    return 'mint';
  }

  function moneyCardsHtml(m) {
    if (!m.cards.length) return '<p class="mm-empty-line">카드 실적 데이터가 아직 없어요.</p>';
    const pick = moneyCardPick(m);
    const pickHtml = pick ? `
      <section class="mc-pick is-${pick.level}">
        <span class="mc-pick-ico" aria-hidden="true">💡</span>
        <div class="mc-pick-body">
          <p class="mc-pick-title">지금 추천 · <b>${escapeHtml(pick.short)}</b></p>
          <p class="mc-pick-reason">${escapeHtml(pick.reason)}</p>
        </div>
      </section>` : '';
    return `${pickHtml}<div class="mm-cards">${m.cards.map((c) => {
      let earned = 0;
      let possible = 0;
      let hasDiscount = false;
      const rows = c.limits.map((lim) => {
        // 사용액·기준액은 항상 원 — 마일은 할인 한도(특별 적립)에만 쓰인다
        const milesArea = /마일|MILEAGE|마일리지/i.test(lim.area);
        const unlimited = !lim.capSpend;
        const ratio = unlimited ? 0 : Math.min(1, lim.used / lim.capSpend);
        const pct = Math.round(ratio * 100);
        const tone = mmGaugeTone(ratio, unlimited);
        let footExtra = '';
        if (!unlimited && lim.maxDiscount && !milesArea) {
          const rateHits = lim.area.match(/(\d+(?:\.\d+)?)\s*%/);
          const rate = rateHits ? Number(rateHits[1]) / 100 : 0;
          const got = rate ? Math.min(lim.maxDiscount, Math.round(lim.used * rate)) : (ratio >= 1 ? lim.maxDiscount : 0);
          const left = Math.max(0, lim.maxDiscount - got);
          earned += got;
          possible += lim.maxDiscount;
          hasDiscount = true;
          footExtra = `<span>예상 할인 ${mmWon(got)}원</span><span class="mm-remain${left ? '' : ' is-zero'}">남은 한도 ${mmWon(left)}원</span>`;
        }
        const amountText = unlimited
          ? `누적 ${mmWon(lim.used)}원`
          : `사용 ${mmWon(lim.used)}원 / ${mmWon(lim.capSpend)}원`;
        return `
          <li class="mm-limit">
            <div class="mm-limit-head">
              <span class="mm-area">${escapeHtml(lim.area)}</span>
              ${lim.status ? `<span class="mm-badge is-${tone}">${escapeHtml(lim.status)}</span>` : ''}
            </div>
            ${unlimited ? '' : `<div class="mm-gauge" role="img" aria-label="${escapeHtml(lim.area)} ${pct}% 사용"><i class="mm-gauge-fill tone-${tone}" style="width:${pct}%"></i></div>`}
            <p class="mm-limit-foot"><span>${amountText}${unlimited ? '' : ` (${pct}%)`}</span>${footExtra}</p>
          </li>`;
      }).join('');
      const leftAll = Math.max(0, possible - earned);
      return `
        <section class="mm-card">
          <header class="mm-card-head">
            <span class="mm-card-name">${escapeHtml(c.name)}</span>
            ${c.tier ? `<span class="mm-tier">${escapeHtml(c.tier)}</span>` : ''}
          </header>
          <p class="mm-card-total"><span>누적 사용</span><strong>${mmWon(c.used)}원</strong></p>
          ${hasDiscount ? `<p class="mm-card-disc">예상 할인 ${mmWon(earned)}원 · 남은 할인 한도 ${mmWon(leftAll)}원</p>` : ''}
          <ul class="mm-limits">${rows}</ul>
        </section>`;
    }).join('')}</div>
    <p class="mm-foot-note">* 실적은 카드사 기준에 따라 달라질 수 있어요.</p>`;
  }

  // v7.1 — 지금 쓰기 유리한 카드 한 장 (복지형 120만 구간 · 마일리지 카드)
  function moneyCardPick(m) {
    const cards = (m && m.cards) || [];
    const knp = cards.find((c) => /KNP|국민/i.test(c.name));
    const sam = cards.find((c) => /삼성|MILEAGE/i.test(c.name));
    const TIER = 1200000;
    if (knp && knp.used < TIER) {
      const left = TIER - knp.used;
      return {
        short: 'KB국민 KNP',
        reason: `120만 구간까지 ${mmWon(left)}원 · 남은 결제는 KNP로 채우면 최고 구간`,
        level: 'knp'
      };
    }
    if (sam) {
      return {
        short: '삼성 마일리지',
        reason: knp ? 'KNP 120만+ 구간 달성 · 마일리지 적립은 삼성 카드가 유리' : '실적 조건 없이 마일리지 적립',
        level: 'sam'
      };
    }
    if (knp) {
      return { short: 'KB국민 KNP', reason: '영역별 10% 할인 한도가 남았는지 확인해 보세요', level: 'knp' };
    }
    return null;
  }

  // 📊 이번 달 지출 추이 — 일별 누적 실선 · 지난 달 점선 · 목표선(파랑 점선) · 월말 예상
  function moneyTrendHtml(m) {
    const series = Array.isArray(m.dailyCumulative) ? m.dailyCumulative : [];
    if (!series.length) return '';
    const pace = moneyPace(m);
    const total = pace ? pace.total : series[series.length - 1].cum;
    const budget = mmNumber(m.monthlyBudget);
    const days = m.totalDays || series[series.length - 1].day || 30;
    const prev = (Array.isArray(m.prevDailyCumulative) ? m.prevDailyCumulative : []).filter((p) => p.day <= days);

    const W = 320;
    const H = 186;
    const L = 40;
    const R = 12;
    const T = 18;
    const B = 26;
    const plotW = W - L - R;
    const plotH = H - T - B;
    const peak = Math.max(total, budget, ...prev.map((p) => p.cum), 0);
    const step = peak > 3000000 ? 1000000 : 500000;
    const yMax = Math.max(step, Math.ceil(peak / step) * step);
    const xAt = (day) => L + (plotW * (Math.min(days, Math.max(1, day)) - 1)) / Math.max(1, days - 1);
    const yAt = (v) => T + plotH - (Math.max(0, Math.min(v, yMax)) / yMax) * plotH;

    let grid = '';
    for (let v = 0; v <= yMax + 1; v += step) {
      const y = yAt(v).toFixed(1);
      grid += `<line x1="${L}" y1="${y}" x2="${(W - R).toFixed(1)}" y2="${y}" class="mmc-grid" />`
        + `<text x="${L - 6}" y="${(Number(y) + 3).toFixed(1)}" class="mmc-axis" text-anchor="end">${Math.round(v / 10000)}</text>`;
    }
    const toPath = (list) => list.map((p, i) => `${i ? 'L' : 'M'}${xAt(p.day).toFixed(1)},${yAt(p.cum).toFixed(1)}`).join(' ');
    const last = series[series.length - 1];
    const area = `${toPath(series)} L${xAt(last.day).toFixed(1)},${(T + plotH).toFixed(1)} L${xAt(series[0].day).toFixed(1)},${(T + plotH).toFixed(1)} Z`;
    const target = budget
      ? `<line x1="${L}" y1="${yAt(budget).toFixed(1)}" x2="${(W - R).toFixed(1)}" y2="${yAt(budget).toFixed(1)}" class="mmc-target" />`
        + `<text x="${(W - R).toFixed(1)}" y="${(yAt(budget) - 5).toFixed(1)}" class="mmc-target-label" text-anchor="end">목표 ${escapeHtml(mmMan(budget))}</text>`
      : '';
    const prevLine = prev.length ? `<path d="${toPath(prev)}" class="mmc-prev" />` : '';
    const ticks = [1, 5, 10, 15, 20, 25, 30].filter((d) => d <= days);
    if (ticks[ticks.length - 1] !== days) ticks.push(days);
    const xLabels = ticks.map((d) => {
      const anchor = d === 1 ? 'start' : (d === days ? 'end' : 'middle');
      return `<text x="${xAt(d).toFixed(1)}" y="${H - 8}" class="mmc-x" text-anchor="${anchor}">${d}일</text>`;
    }).join('');

    const legend = `<div class="mc-legend">
        <span><i class="mc-key is-cur" aria-hidden="true"></i>이번 달</span>
        ${prev.length ? '<span><i class="mc-key is-prev" aria-hidden="true"></i>지난 달</span>' : ''}
        ${budget ? `<span><i class="mc-key is-target" aria-hidden="true"></i>목표 ${escapeHtml(mmMan(budget))}</span>` : ''}
      </div>`;
    const paceBox = pace ? `
      <div class="mc-pace is-${pace.level}">
        <span class="mc-pace-label">월말 예상</span>
        <strong class="mc-pace-value">${escapeHtml(mmMan(pace.projected))}<small>원</small></strong>
        <span class="mc-pace-tag">${pace.icon} ${escapeHtml(pace.label)}</span>
      </div>` : '';
    const foot = pace ? `
      <div class="mc-foot">
        <div><span>오늘까지 누적</span><b>${mmWon(pace.total)}<i>원</i></b></div>
        <div><span>${pace.left >= 0 ? '목표까지 남음' : '목표 초과'}</span><b class="${pace.left >= 0 ? 'is-under' : 'is-over'}">${pace.left >= 0 ? '' : '+'}${mmWon(Math.abs(pace.left))}<i>원</i></b></div>
      </div>` : '';

    return `
      <section class="mc-chart">
        <div class="mc-chart-head">
          ${legend}
          ${paceBox}
        </div>
        <svg class="mc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="이달 일별 누적 지출 추이 그래프">
          <defs>
            <linearGradient id="mmAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#F3C4AC" stop-opacity="0.55" />
              <stop offset="100%" stop-color="#FDF1E7" stop-opacity="0.04" />
            </linearGradient>
          </defs>
          <text x="2" y="11" class="mmc-unit">(만원)</text>
          ${grid}
          <path d="${area}" fill="url(#mmAreaGrad)" stroke="none" />
          ${prevLine}
          ${target}
          <path d="${toPath(series)}" class="mmc-cur" />
          <circle cx="${xAt(last.day).toFixed(1)}" cy="${yAt(last.cum).toFixed(1)}" r="3.8" class="mmc-dot" />
          ${xLabels}
        </svg>
        ${foot}
      </section>`;
  }

  function moneySpendingHtml(m) {
    if (!m.categories.length && !m.dailyCumulative.length) return '<p class="mm-empty-line">분야별 지출 데이터가 아직 없어요.</p>';
    const trend = moneyTrendHtml(m);
    if (!m.categories.length) return trend;
    const total = m.totalSpending || m.categories.reduce((s, c) => s + c.amount, 0);
    const max = Math.max(...m.categories.map((c) => c.amount)) || 1;
    const top = m.categories[0];
    const topPct = total ? Math.round((top.amount / total) * 100) : 0;
    const strip = m.categories.map((c, i) => `<i class="mm-strip-seg tone-${MM_TONES[i % MM_TONES.length]}" style="flex:${c.amount}"></i>`).join('');
    const bars = m.categories.map((c, i) => {
      const tone = MM_TONES[i % MM_TONES.length];
      const pct = total ? (c.amount / total) * 100 : 0;
      const width = Math.max(5, Math.round((c.amount / max) * 100));
      return `
        <li class="mm-bar">
          <div class="mm-bar-head">
            <span class="mm-bar-name"><i class="mm-dot tone-${tone}" aria-hidden="true"></i>${escapeHtml(c.name)}</span>
            <span class="mm-bar-val"><b>${mmWon(c.amount)}원</b><em>${pct.toFixed(1)}%</em></span>
          </div>
          <div class="mm-track"><i class="mm-fill tone-${tone}" style="width:${width}%"></i></div>
        </li>`;
    }).join('');
    return `
      ${trend}
      <div class="mm-total-hero">
        <span class="mm-total-label">👛 ${escapeHtml(m.monthLabel || '이번 달')} 총 지출</span>
        <strong class="mm-total-value">${mmWon(total)}<small>원</small></strong>
        <span class="mm-total-note">${m.categories.length}개 분야 · 가장 큰 지출은 ${escapeHtml(top.name)} ${topPct}%</span>
      </div>
      <div class="mm-strip" aria-hidden="true">${strip}</div>
      <ul class="mm-bars">${bars}</ul>`;
  }

  function moneyDebitsHtml(m) {
    if (!m.upcomingDebits.length) return '<p class="mm-empty-line">예정된 출금이 아직 없어요.</p>';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const WD = ['일', '월', '화', '수', '목', '금', '토'];
    let fixed = 0;
    let pending = 0;
    const rows = m.upcomingDebits.map((d) => {
      const when = d.date ? new Date(`${d.date}T00:00:00`) : null;
      const valid = !!when && !Number.isNaN(when.getTime());
      const days = valid ? Math.round((when.getTime() - today.getTime()) / 86400000) : null;
      const label = valid ? `${when.getMonth() + 1}/${when.getDate()}` : '—';
      const sub = valid ? `(${WD[when.getDay()]})` : '';
      const tag = days == null ? '' : (days === 0 ? '오늘' : days > 0 ? `D-${days}` : `D+${-days}`);
      if (d.amount == null) pending += 1; else fixed += d.amount;
      return `
        <li class="mm-debit">
          <div class="mm-dday"><span class="mm-dday-num">${label}</span><span class="mm-dday-tag">${sub}${tag ? ` ${tag}` : ''}</span></div>
          <div class="mm-debit-main"><b>${escapeHtml(d.title)}</b>${d.note ? `<span>${escapeHtml(d.note)}</span>` : ''}</div>
          <div class="mm-debit-amt">${d.amount == null ? '<em>확정 전</em>' : `${mmWon(d.amount)}원`}</div>
        </li>`;
    }).join('');
    return `
      <div class="mm-total-hero mm-hero-mint">
        <span class="mm-total-label">📅 예정 ${m.upcomingDebits.length}건 · 확정 금액 합계</span>
        <strong class="mm-total-value">${mmWon(fixed)}<small>원</small></strong>
        <span class="mm-total-note">${pending ? `금액 미정 ${pending}건은 청구 확정 뒤 채워져요` : '모든 금액이 확정됐어요'}</span>
      </div>
      <ul class="mm-debits">${rows}</ul>`;
  }

  /* ---- 투자 추이 팝업 (원금 · 총액 그래프) ---- */

  const INVEST_KIND_META = {
    invest_total: { icon: '📈', title: '총 투자현황', key: 'total' },
    invest_brokerage: { icon: '📊', title: '기본계좌', key: 'brokerage' },
    invest_pension: { icon: '🏦', title: '연금저축', key: 'pension' }
  };

  let lastInvestTrigger = null;

  // 금액·수익률 표기 — 부호는 손익에만 붙인다
  const invWonText = (n, signed) => {
    const v = mmNumber(n);
    const abs = Math.abs(v).toLocaleString('ko-KR');
    if (v < 0) return `-${abs}원`;
    return `${signed && v > 0 ? '+' : ''}${abs}원`;
  };
  const invRateText = (pl, principal, signed) => {
    const r = principal ? (mmNumber(pl) / mmNumber(principal)) * 100 : 0;
    const fixed = Math.abs(r) < 0.05 ? 0 : r;
    return `${fixed > 0 && signed ? '+' : ''}${fixed.toFixed(1)}%`;
  };
  // v7.3 — 일자별 손익률 두 자리 (+1.42% / -2.95%): 피드의 rate·returnPct 가 있으면 그대로
  const invPctText = (s) => {
    const given = invPctValue(s && s.rate);
    const principal = mmNumber(s && s.principal);
    const pl = mmNumber(s && s.pl);
    const pct = given != null ? given : (principal ? (pl / principal) * 100 : 0);
    const sign = pct > 0 ? '+' : (pct < 0 ? '-' : '');
    return `${sign}${Math.abs(pct).toFixed(2)}%`;
  };
  const invCompact = (n) => {
    const v = Math.round(n);
    const abs = Math.abs(v);
    const sign = v < 0 ? '-' : '';
    if (abs >= 1e8) return `${sign}${(abs / 1e8).toFixed(abs >= 1e9 ? 0 : 1)}억`;
    if (abs >= 1e4) return `${sign}${Math.round(abs / 1e4).toLocaleString('ko-KR')}만`;
    return `${sign}${abs.toLocaleString('ko-KR')}`;
  };
  const invDayLabel = (date) => `${String(date).slice(5, 7)}/${String(date).slice(8, 10)}`;

  function investSeries(key) {
    const list = Array.isArray(board.investHistory) ? board.investHistory : [];
    return list
      .filter((s) => s && s[key])
      .map((s) => ({ date: s.date, principal: s[key].principal, value: s[key].value, pl: s[key].pl, rate: s[key].rate }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  function investLegendHtml(loss) {
    return `<div class="iv-legend">
      <span><i class="iv-key is-principal" aria-hidden="true"></i>원금</span>
      <span><i class="iv-key is-total ${loss ? 'is-loss' : 'is-gain'}" aria-hidden="true"></i>총액</span>
    </div>`;
  }

  // 하루치는 비교(기준선 + 점 2개), 2일 이상은 꺾은선 추이
  function investChartHtml(series, loss) {
    const W = 320;
    const H = 176;
    const L = 46;
    const R = 14;
    const T = 16;
    const B = 26;
    const plotW = W - L - R;
    const plotH = H - T - B;
    const vals = [];
    series.forEach((p) => { vals.push(p.principal, p.value); });
    let min = Math.min(...vals);
    let max = Math.max(...vals);
    if (min === max) { min -= 5000; max += 5000; }
    const pad = Math.max(1000, (max - min) * 0.16);
    min -= pad;
    max += pad;
    const xAt = (i) => (series.length === 1 ? L + plotW / 2 : L + (plotW * i) / (series.length - 1));
    const yAt = (v) => T + plotH - ((v - min) / (max - min)) * plotH;
    const grid = [0, 0.5, 1].map((f) => {
      const y = T + plotH * f;
      const v = max - (max - min) * f;
      return `<line x1="${L}" y1="${y.toFixed(1)}" x2="${(W - R).toFixed(1)}" y2="${y.toFixed(1)}" class="iv-grid" />`
        + `<text x="${L - 7}" y="${(y + 3.2).toFixed(1)}" class="iv-axis" text-anchor="end">${escapeHtml(invCompact(v))}</text>`;
    }).join('');
    const tickIdx = (() => {
      const n = series.length;
      if (n === 1) return [0];
      const count = Math.min(n, 4);
      const out = [];
      for (let k = 0; k < count; k += 1) out.push(Math.round((k * (n - 1)) / (count - 1)));
      return Array.from(new Set(out)).sort((a, b) => a - b);
    })();
    const xLabels = tickIdx.map((i) => {
      const anchor = series.length === 1 ? 'middle' : (i === 0 ? 'start' : (i === series.length - 1 ? 'end' : 'middle'));
      return `<text x="${xAt(i).toFixed(1)}" y="${H - 8}" class="iv-axis" text-anchor="${anchor}">${escapeHtml(invDayLabel(series[i].date))}</text>`;
    }).join('');
    const tone = loss ? 'is-loss' : 'is-gain';

    if (series.length === 1) {
      const p = series[0];
      const x = xAt(0);
      const yp = yAt(p.principal);
      const yv = yAt(p.value);
      const valueAbove = yv <= yp;
      return `<svg class="iv-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(invDayLabel(p.date))} 기준 원금 ${invWonText(p.principal)} 총액 ${invWonText(p.value)} 비교">
        ${grid}
        <line x1="${L}" y1="${yp.toFixed(1)}" x2="${(W - R).toFixed(1)}" y2="${yp.toFixed(1)}" class="iv-line-principal" />
        <line x1="${x.toFixed(1)}" y1="${yp.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yv.toFixed(1)}" class="iv-connector" />
        <circle cx="${x.toFixed(1)}" cy="${yp.toFixed(1)}" r="4.2" class="iv-dot-principal" />
        <circle cx="${x.toFixed(1)}" cy="${yv.toFixed(1)}" r="5.6" class="iv-dot-total ${tone}" />
        <text x="${(x + 11).toFixed(1)}" y="${(yp + (valueAbove ? 12 : -7)).toFixed(1)}" class="iv-pt-label">원금</text>
        <text x="${(x + 11).toFixed(1)}" y="${(yv + (valueAbove ? -8 : 14)).toFixed(1)}" class="iv-pt-label ${tone}">총액</text>
        ${xLabels}
      </svg>`;
    }

    const path = (key) => series.map((p, i) => `${i ? 'L' : 'M'}${xAt(i).toFixed(1)},${yAt(p[key]).toFixed(1)}`).join(' ');
    const area = `${path('value')} L${xAt(series.length - 1).toFixed(1)},${(T + plotH).toFixed(1)} L${xAt(0).toFixed(1)},${(T + plotH).toFixed(1)} Z`;
    const dots = series.map((p, i) => {
      const last = i === series.length - 1;
      return `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.value).toFixed(1)}" r="${last ? 4.1 : 2.5}" class="iv-dot-total ${tone}" />`;
    }).join('');
    return `<svg class="iv-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="원금·총액 추이 ${series.length}일 그래프">
      <defs>
        <linearGradient id="ivAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${loss ? '#BEDBEE' : '#F6D8C8'}" stop-opacity="0.55" />
          <stop offset="100%" stop-color="${loss ? '#DFF0FA' : '#FBF0E4'}" stop-opacity="0.04" />
        </linearGradient>
        <linearGradient id="ivStrokeGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="${loss ? '#93C1DE' : '#EFB79A'}" />
          <stop offset="100%" stop-color="${loss ? '#6E9CC9' : '#7FC3A6'}" />
        </linearGradient>
      </defs>
      ${grid}
      <path d="${area}" fill="url(#ivAreaGrad)" stroke="none" />
      <path d="${path('principal')}" class="iv-line-principal" fill="none" />
      <path d="${path('value')}" class="iv-line-total" fill="none" stroke="url(#ivStrokeGrad)" />
      ${dots}
      ${xLabels}
    </svg>`;
  }

  function investSummaryHtml(series) {
    const p = series[series.length - 1];
    const tone = p.pl < 0 ? 'is-loss' : (p.pl > 0 ? 'is-gain' : '');
    return `<section class="iv-sum ${tone}">
      <div class="iv-sum-top">
        <span class="iv-sum-label">현재 총액 · ${escapeHtml(invDayLabel(p.date))} 기준</span>
        <strong class="iv-sum-value">${mmWon(p.value)}<small>원</small></strong>
      </div>
      <div class="iv-sum-grid">
        <div><span>투입 원금</span><b>${mmWon(p.principal)}<em>원</em></b></div>
        <div><span>평가손익</span><b class="${tone}">${invWonText(p.pl, true)}</b></div>
        <div><span>수익률</span><b class="${tone}">${invPctText(p)}</b></div>
      </div>
    </section>`;
  }

  function investTableHtml(series) {
    const rows = series.slice(-10).reverse();
    // v7.3 — 손익 금액 옆에 손익률(%)도 같이 (없으면 원금 대비로 계산)
    const cells = rows.map((p, i) => {
      const tone = p.pl < 0 ? 'is-loss' : (p.pl > 0 ? 'is-gain' : '');
      return `<tr${i === 0 ? ' class="is-latest"' : ''}>
        <td class="iv-date">${escapeHtml(invDayLabel(p.date))}</td>
        <td>${mmWon(p.principal)}</td>
        <td>${mmWon(p.value)}</td>
        <td class="${tone}">${p.pl > 0 ? '+' : ''}${mmWon(p.pl)}<span class="iv-pct">${escapeHtml(invPctText(p))}</span></td>
      </tr>`;
    }).join('');
    const more = series.length > rows.length
      ? `<p class="iv-note">최근 ${rows.length}일만 보여 드려요 · 전체 ${series.length}일 기록</p>`
      : '';
    return `<section class="iv-records">
      <h3 class="iv-sub">일자별 기록 <em>단위: 원 · 손익률 %</em></h3>
      <div class="iv-table-scroll">
        <table class="iv-table">
          <thead><tr><th>날짜</th><th>원금</th><th>총액</th><th>손익 · 손익률</th></tr></thead>
          <tbody>${cells}</tbody>
        </table>
      </div>
      ${more}
    </section>`;
  }

  function investEmptyHtml() {
    const list = kpisFor('invest');
    return `<div class="mm-empty">
      <span class="mm-empty-ico" aria-hidden="true">📈</span>
      <p><b>아직 쌓인 추이 스냅샷이 없어요.</b><br>피드의 <code>investHistory</code>에 하루치 기록이 들어오면 여기서 원금·총액 그래프로 바로 보여 드려요.</p>
      ${list.length ? `<ul class="mm-empty-kpis">${list.map((k) => `<li><span>${escapeHtml(k.icon || '')} ${escapeHtml(k.label || '')}</span><b>${escapeHtml(k.value || '—')}</b></li>`).join('')}</ul>` : ''}
    </div>`;
  }

  function openInvestModal(kind, trigger) {
    const meta = INVEST_KIND_META[isInvestPopup(kind) ? kind : 'invest_total'];
    const series = investSeries(meta.key);
    if (els.moneyModal && !els.moneyModal.hidden) closeMoneyModal();
    if (els.briefModal && !els.briefModal.hidden) closeBriefModal();
    els.investModalTitle.textContent = `${meta.icon} ${meta.title}`;
    if (!series.length) {
      els.investModalBody.innerHTML = investEmptyHtml();
    } else {
      const last = series[series.length - 1];
      const loss = last.pl < 0;
      const only = series.length === 1;
      const lead = only
        ? `원금 · 총액 비교 · ${invDayLabel(last.date)} 기준`
        : `원금 · 총액 추이 · ${series.length}일 기록 (${invDayLabel(series[0].date)} ~ ${invDayLabel(last.date)})`;
      els.investModalBody.innerHTML = `
        <p class="mm-lead">${escapeHtml(lead)}</p>
        ${investSummaryHtml(series)}
        <section class="iv-chart-card">
          <div class="iv-chart-head">
            ${investLegendHtml(loss)}
            <span class="iv-chart-tag ${loss ? 'is-loss' : 'is-gain'}">${loss ? '평가손실' : (last.pl > 0 ? '평가이익' : '원금과 같음')}</span>
          </div>
          ${investChartHtml(series, loss)}
        </section>
        ${only ? '<p class="iv-guide"><span aria-hidden="true">🌱</span> 오늘부터 매일 스냅샷이 쌓여 추이 그래프로 이어져요. 내일 기록이 들어오면 두 점이 꺾은선으로 연결돼요.</p>' : ''}
        ${investTableHtml(series)}`;
    }
    lastInvestTrigger = trigger || null;
    if (els.earnModal && !els.earnModal.hidden) closeEarnModal();
    els.investModal.hidden = false;
    pushPopupLayer('invest', closeInvestModal);
    if (els.investModalClose) els.investModalClose.focus({ preventScroll: true });
  }

  function closeInvestModal() {
    if (!els.investModal) return;
    els.investModal.hidden = true;
    releasePopupLayer('invest');
    els.investModalBody.innerHTML = '';
    const back = lastInvestTrigger;
    lastInvestTrigger = null;
    if (back && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
  }

  /* ---- 앱테크 상세 팝업 (네이버페이 적립 · 응모 현황 · 피붕이 루틴) ---- */

  const EARN_KIND_META = {
    earn_npay: { icon: '🪙', title: '네이버페이 적립 내역' },
    earn_entries: { icon: '🎯', title: '응모 현황 · 발표일 D-day' },
    earn_routine: { icon: '🤖', title: '피붕이 오늘 루틴' }
  };

  let lastEarnTrigger = null;

  // '12/03' 같은 월/일 표기를 오늘 기준 날짜로 — 반년 넘게 지났으면 내년으로 본다
  function earnMonthDay(text) {
    const m = String(text || '').match(/(\d{1,2})\s*[\/일.\-]\s*(\d{1,2})/);
    if (!m) return null;
    const month = Number(m[1]);
    const day = Number(m[2]);
    if (!(month >= 1 && month <= 12) || !(day >= 1 && day <= 31)) return null;
    return { month, day };
  }

  function earnDday(target, today) {
    if (!target) return null;
    let when = new Date(today.getFullYear(), target.month - 1, target.day);
    if (when.getTime() < today.getTime() - 182 * 86400000) {
      when = new Date(today.getFullYear() + 1, target.month - 1, target.day);
    }
    const days = Math.round((when.getTime() - today.getTime()) / 86400000);
    return { when, days, label: days === 0 ? '오늘' : (days > 0 ? `D-${days}` : `D+${-days}`) };
  }

  const eaToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const eaAmt = (n) => {
    const v = mmNumber(n);
    const abs = Math.abs(v).toLocaleString('ko-KR');
    return `${v < 0 ? '-' : '+'}${abs}원`;
  };

  function openEarnModal(kind, trigger) {
    const key = isEarnPopup(kind) ? kind : 'earn_npay';
    const meta = EARN_KIND_META[key];
    const data = earnDetailsFor();
    if (els.moneyModal && !els.moneyModal.hidden) closeMoneyModal();
    if (els.investModal && !els.investModal.hidden) closeInvestModal();
    if (els.briefModal && !els.briefModal.hidden) closeBriefModal();
    els.earnModalTitle.textContent = `${meta.icon} ${meta.title}`;
    els.earnModalBody.innerHTML = data
      ? `<p class="mm-lead">${escapeHtml(data.asOf || '최근 기준')}</p>${key === 'earn_npay'
        ? earnNpayHtml(data.npay)
        : key === 'earn_entries' ? earnEntriesHtml(data.entries) : earnRoutineHtml(data.routine)}`
      : earnEmptyHtml();
    lastEarnTrigger = trigger || null;
    els.earnModal.hidden = false;
    pushPopupLayer('earn', closeEarnModal);
    if (els.earnModalClose) els.earnModalClose.focus({ preventScroll: true });
  }

  function closeEarnModal() {
    if (!els.earnModal) return;
    els.earnModal.hidden = true;
    releasePopupLayer('earn');
    els.earnModalBody.innerHTML = '';
    const back = lastEarnTrigger;
    lastEarnTrigger = null;
    if (back && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
  }

  function earnEmptyHtml() {
    const list = kpisFor('earn');
    return `
      <div class="mm-empty">
        <span class="mm-empty-ico" aria-hidden="true">🪙</span>
        <p><b>아직 앱테크 상세가 없어요.</b><br>⚙️ 설정 → 실제 데이터 피드에 <code>earnDetails</code>를 넣으면 적립 내역·응모 발표일·피붕이 루틴이 채워져요.</p>
        ${list.length ? `<ul class="mm-empty-kpis">${list.map((k) => `<li><span>${escapeHtml(k.icon || '')} ${escapeHtml(k.label || '')}</span><b>${escapeHtml(k.value || '—')}</b></li>`).join('')}</ul>` : ''}
      </div>`;
  }

  // 🪙 네이버페이 적립 내역 — 합산 잔액 히어로 + 날짜별 적립 리스트
  function earnNpayHtml(n) {
    if (!n) return '<p class="mm-empty-line">네이버페이 적립 내역이 아직 없어요.</p>';
    const rows = n.history.map((h) => {
      const parts = String(h.date || '').trim().split(/\s+/);
      const day = parts[0] || '—';
      const time = parts.slice(1).join(' ');
      return `
        <li class="ea-row">
          <div class="ea-row-when"><span>${escapeHtml(day)}</span>${time ? `<em>${escapeHtml(time)}</em>` : ''}</div>
          <div class="ea-row-main"><b>${escapeHtml(h.title)}</b>${h.note ? `<span>${escapeHtml(h.note)}</span>` : ''}</div>
          <div class="ea-row-amt${h.amount < 0 ? ' is-minus' : ''}">${eaAmt(h.amount)}</div>
        </li>`;
    }).join('');
    return `
      <div class="mm-total-hero ea-hero-npay">
        <span class="mm-total-label">🪙 네이버페이 합산 잔액</span>
        <strong class="mm-total-value">${mmWon(n.totalBalance)}<small>원</small></strong>
        <div class="ea-split">
          <div><span>포인트</span><b>${mmWon(n.points)}원</b></div>
          <div><span>머니</span><b>${mmWon(n.money)}원</b></div>
          <div><span>이번 달 적립</span><b class="is-gain">+${mmWon(n.monthEarned)}원</b></div>
        </div>
      </div>
      ${rows ? `<ul class="ea-rows">${rows}</ul>` : '<p class="mm-empty-line">아직 적립 내역이 비어 있어요.</p>'}`;
  }

  // 🎯 응모 현황 — 총 건수 히어로 + 날짜순 발표 일정 (출금 팝업과 같은 D-day 뱃지)
  function earnEntriesHtml(e) {
    if (!e) return '<p class="mm-empty-line">응모 현황이 아직 없어요.</p>';
    if (!e.items.length) return '<p class="mm-empty-line">아직 응모한 이벤트가 없어요.</p>';
    const today = eaToday();
    const dated = e.items.map((item) => {
      const md = earnMonthDay(item.date);
      const dd = earnDday(md, today);
      return { ...item, md, dd };
    }).sort((a, b) => {
      const at = a.dd ? a.dd.when.getTime() : Infinity;
      const bt = b.dd ? b.dd.when.getTime() : Infinity;
      return at - bt;
    });
    const fastest = dated.find((d) => d.dd && d.dd.days >= 0) || dated.find((d) => d.dd) || null;
    const rows = dated.map((d) => `
      <li class="mm-debit">
        <div class="mm-dday"><span class="mm-dday-num">${escapeHtml(d.date || '—')}</span><span class="mm-dday-tag">${d.weekday ? `(${escapeHtml(d.weekday)}) ` : ''}${d.dd ? escapeHtml(d.dd.label) : ''}</span></div>
        <div class="mm-debit-main"><b>${escapeHtml(d.title)}</b>${d.prize ? `<span>${escapeHtml(d.prize)}</span>` : ''}</div>
        <div class="mm-debit-amt">${d.appliedAt ? `<em>${escapeHtml(d.appliedAt)}</em>` : ''}</div>
      </li>`).join('');
    return `
      <div class="mm-total-hero ea-hero-entry">
        <span class="mm-total-label">🎯 총 ${mmWon(e.totalCount)}건 응모 완료</span>
        <strong class="mm-total-value">${fastest && fastest.dd ? escapeHtml(fastest.dd.label) : '—'}<small>${fastest ? ` ${escapeHtml(fastest.date)}` : ''}</small></strong>
        <span class="mm-total-note">${fastest ? `가장 빠른 발표 · ${escapeHtml(fastest.title)}` : '발표일이 잡힌 응모가 아직 없어요'}</span>
      </div>
      <ul class="mm-debits">${rows}</ul>`;
  }

  // 🤖 피붕이 오늘 루틴 — 출근 상태 히어로 + 항목별 결과 카드
  function earnRoutineHtml(r) {
    if (!r) return '<p class="mm-empty-line">피붕이 루틴 기록이 아직 없어요.</p>';
    // '010-0000-0000 (경품 발송용)' 처럼 괄호 설명이 붙어 오면 번호만 남긴다
    const phone = String(r.phone || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
    const statusTone = /완료|성공|정상/.test(r.status) ? 'mint' : (/실패|오류|중단/.test(r.status) ? 'peach' : 'lav');
    const cards = r.results.map((item) => {
      // '값 (설명)' 형태는 앞부분을 파스텔 뱃지로, 괄호 안을 설명으로 나눈다
      const hit = String(item.value || '').match(/^(.{1,12}?)\s*\((.*)\)\s*$/);
      const head = hit ? hit[1] : '';
      const body = hit ? hit[2] : item.value;
      return `
        <li class="ea-result tone-${escapeHtml(item.tone)}">
          <div class="ea-result-head">
            <b>${escapeHtml(item.label)}</b>
            ${head ? `<span class="mm-badge is-${escapeHtml(item.tone)}">${escapeHtml(head)}</span>` : ''}
          </div>
          ${body ? `<p>${escapeHtml(body)}</p>` : ''}
        </li>`;
    }).join('');
    return `
      <div class="mm-total-hero ea-hero-routine">
        <div class="ea-status-top">
          <span class="mm-total-label">🤖 피붕이 출근 상태</span>
          ${r.status ? `<span class="mm-badge is-${statusTone}">${escapeHtml(r.status)}</span>` : ''}
        </div>
        <strong class="mm-total-value">${r.schedule ? escapeHtml(r.schedule) : '오늘 루틴 기록'}</strong>
        ${phone ? `<span class="mm-total-note">경품 발송 번호 · ${escapeHtml(phone)}</span>` : ''}
      </div>
      ${cards ? `<ul class="ea-results">${cards}</ul>` : '<p class="mm-empty-line">오늘 실행한 항목이 아직 없어요.</p>'}`;
  }

  /* ---- 브리핑 상세 팝업 (날씨·미세먼지 · 확인 필요 · 실검·뉴스) ---- */

  const briefText = (v, max) => clip(String(v == null ? '' : v).replace(/\s+/g, ' ').trim(), max);
  const ALERT_ID_RE = /^[\w-]{1,48}$/;

  function normalizeBriefDetails(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const w = (raw.weather && typeof raw.weather === 'object') ? raw.weather : {};
    const weather = {
      area: briefText(w.area, 40),
      tempSummary: briefText(w.tempSummary, 40),
      rain: briefText(w.rain, 40),
      commute: briefText(w.commute, 90),
      outfit: briefText(w.outfit, 60),
      airLabel: briefText(w.airLabel, 40),
      pm10: briefText(w.pm10, 50),
      pm25: briefText(w.pm25, 50)
    };
    const alerts = (Array.isArray(raw.alerts) ? raw.alerts : []).slice(0, 20).map((a, i) => {
      const item = (a && typeof a === 'object') ? a : {};
      const title = briefText(item.title, 60);
      if (!title) return null;
      return {
        id: (typeof item.id === 'string' && ALERT_ID_RE.test(item.id)) ? item.id : `alert-${i + 1}`,
        title,
        detail: briefText(item.detail, 130),
        tag: briefText(item.tag, 16),
        tone: KPI_TONES.includes(item.tone) ? item.tone : 'peach'
      };
    }).filter(Boolean);
    const trendsRaw = (raw.trends && typeof raw.trends === 'object') ? raw.trends : {};
    const namu = (Array.isArray(trendsRaw.namu) ? trendsRaw.namu : []).slice(0, 12).map((t, i) => {
      const item = (t && typeof t === 'object') ? t : {};
      const keyword = briefText(item.keyword, 60);
      if (!keyword) return null;
      const rank = Number(item.rank);
      return {
        rank: Number.isFinite(rank) && rank > 0 ? Math.round(rank) : i + 1,
        cat: briefText(item.cat, 10),
        keyword,
        reason: briefText(item.reason, 90),
        url: safeHttpUrl(item.url || item.link)
      };
    }).filter(Boolean);
    // news는 문자열(예전 피드)과 {title, url} 객체를 모두 받는다
    const news = (Array.isArray(trendsRaw.news) ? trendsRaw.news : []).map((n) => {
      const item = (typeof n === 'string') ? { title: n } : ((n && typeof n === 'object') ? n : {});
      const title = briefText(item.title != null ? item.title : item.text, 130);
      if (!title) return null;
      return { title, url: safeHttpUrl(item.url || item.link) };
    }).filter(Boolean).slice(0, 12);
    const anyWeather = Object.keys(weather).some((k) => weather[k]);
    if (!anyWeather && !alerts.length && !namu.length && !news.length) return null;
    return { asOf: briefText(raw.asOf, 30), weather, alerts, trends: { namu, news } };
  }

  function normalizeCheckedAlerts(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach((k) => {
      if (ALERT_ID_RE.test(k) && raw[k]) out[k] = true;
    });
    return out;
  }

  function briefAlertChecked(id) {
    return !!(board.checkedAlerts && board.checkedAlerts[id]);
  }

  const BRIEF_KIND_META = {
    brief_weather: { icon: '🌤️', title: '날씨 · 미세먼지' },
    brief_alerts: { icon: '🔔', title: '확인 필요 알림' },
    brief_trends: { icon: '🌳', title: '실검 · 주요 뉴스' }
  };

  let lastBriefTrigger = null;

  function openBriefModal(kind, trigger) {
    if (!els.briefModal) return;
    const key = isBriefPopup(kind) ? kind : 'brief_weather';
    const meta = BRIEF_KIND_META[key];
    const brief = board.brief;
    if (els.moneyModal && !els.moneyModal.hidden) closeMoneyModal();
    if (els.investModal && !els.investModal.hidden) closeInvestModal();
    if (els.earnModal && !els.earnModal.hidden) closeEarnModal();
    els.briefModalTitle.textContent = `${meta.icon} ${meta.title}`;
    els.briefModalBody.innerHTML = brief
      ? `<p class="mm-lead">${escapeHtml(brief.asOf || '최근 기준')}</p>${key === 'brief_weather'
        ? briefWeatherHtml(brief.weather)
        : key === 'brief_alerts' ? briefAlertsHtml(brief) : briefTrendsHtml(brief.trends)}`
      : briefEmptyHtml();
    lastBriefTrigger = trigger || null;
    els.briefModal.hidden = false;
    pushPopupLayer('brief', closeBriefModal);
    if (key === 'brief_alerts') wireBriefAlerts();
    if (els.briefModalClose) els.briefModalClose.focus({ preventScroll: true });
  }

  function closeBriefModal() {
    if (!els.briefModal) return;
    els.briefModal.hidden = true;
    releasePopupLayer('brief');
    els.briefModalBody.innerHTML = '';
    const back = lastBriefTrigger;
    lastBriefTrigger = null;
    if (back && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
  }

  function briefEmptyHtml() {
    const list = kpisFor('brief');
    return `
      <div class="mm-empty">
        <span class="mm-empty-ico" aria-hidden="true">☀️</span>
        <p><b>아직 브리핑 상세가 없어요.</b><br>⚙️ 설정 → 실제 데이터 피드에 <code>briefDetails</code>를 넣으면 날씨·미세먼지·확인할 알림·실검·뉴스가 채워져요.</p>
        ${list.length ? `<ul class="mm-empty-kpis">${list.map((k) => `<li><span>${escapeHtml(k.icon || '')} ${escapeHtml(k.label || '')}</span><b>${escapeHtml(k.value || '—')}</b></li>`).join('')}</ul>` : ''}
      </div>`;
  }

  function briefAirTone(text) {
    if (/매우\s*나쁨|최악/.test(text)) return 'peach';
    if (/나쁨/.test(text)) return 'peach';
    if (/보통/.test(text)) return 'lav';
    if (/좋음/.test(text)) return 'mint';
    return 'sky';
  }

  // 🌤️ 날씨 · 미세먼지 — 지역·기온 히어로 + 출퇴근 기온·옷차림 카드 + 미세먼지 카드
  function briefWeatherHtml(w) {
    const commute = String(w.commute || '').split(/\s*·\s*/).map((s) => s.trim()).filter(Boolean);
    const airTone = briefAirTone(`${w.airLabel || ''} ${w.pm10 || ''}`);
    return `
      <div class="mm-total-hero bw-hero">
        <span class="mm-total-label">📍 ${escapeHtml(w.area || '대전')}</span>
        <strong class="mm-total-value">${escapeHtml(w.tempSummary || '—')}</strong>
        ${w.rain ? `<span class="mm-total-note">${escapeHtml(w.rain)}</span>` : ''}
      </div>
      <div class="bw-grid">
        <section class="bw-card">
          <header><span aria-hidden="true">🌡️</span><b>출퇴근 기온</b></header>
          <ul class="bw-lines">${commute.length ? commute.map((l) => `<li>${escapeHtml(l)}</li>`).join('') : '<li>—</li>'}</ul>
        </section>
        <section class="bw-card">
          <header><span aria-hidden="true">🧥</span><b>옷차림</b></header>
          <p class="bw-outfit">${escapeHtml(w.outfit || '—')}</p>
        </section>
      </div>
      <section class="bw-card bw-air">
        <header>
          <span aria-hidden="true">😷</span><b>미세먼지</b>
          ${w.airLabel ? `<em class="bw-air-badge tone-${airTone}">${escapeHtml(w.airLabel)}</em>` : ''}
        </header>
        <ul class="bw-air-rows">
          <li><span>PM10</span><b>${escapeHtml(w.pm10 || '—')}</b></li>
          <li><span>PM2.5</span><b>${escapeHtml(w.pm25 || '—')}</b></li>
        </ul>
      </section>`;
  }

  // 🔔 확인 필요 알림 — 상태 요약 + 알림별 체크박스 (체크하면 뒤쪽 배너까지 바로 바뀐다)
  function briefAlertsHtml(brief) {
    const alerts = brief.alerts;
    if (!alerts.length) {
      return `
        <div class="mm-empty">
          <span class="mm-empty-ico" aria-hidden="true">✅</span>
          <p><b>확인할 알림이 없어요.</b><br>보안 로그인 알림처럼 챙겨야 할 소식이 생기면 여기에 모아 드릴게요.</p>
        </div>`;
    }
    const pending = alerts.filter((a) => !briefAlertChecked(a.id)).length;
    const cards = alerts.map((a) => {
      const done = briefAlertChecked(a.id);
      return `
        <li class="ba-card tone-${escapeHtml(a.tone || 'peach')}${done ? ' is-checked' : ''}" data-alert-card="${escapeHtml(a.id)}">
          <div class="ba-main">
            <div class="ba-head">
              ${a.tag ? `<span class="ba-tag">${escapeHtml(a.tag)}</span>` : ''}
              <b class="ba-title">${escapeHtml(a.title)}</b>
            </div>
            ${a.detail ? `<p class="ba-detail">${escapeHtml(a.detail)}</p>` : ''}
          </div>
          <button class="ba-check${done ? ' is-checked' : ''}" type="button" role="checkbox" aria-checked="${done ? 'true' : 'false'}" data-alert-toggle="${escapeHtml(a.id)}" aria-label="${escapeHtml(a.title)} 확인 완료 표시">
            <span class="ba-box" aria-hidden="true">${done ? '✓' : ''}</span>
            <span class="ba-check-label">${done ? '확인 완료' : '체크'}</span>
          </button>
        </li>`;
    }).join('');
    return `
      <div class="ba-summary ${pending ? 'is-pending' : 'is-done'}" data-alert-summary>
        <span class="ba-summary-ico" aria-hidden="true">${pending ? '🔔' : '✅'}</span>
        <b class="ba-summary-title">${pending ? `미확인 ${pending}건` : '모두 확인 완료'}</b>
        <span class="ba-summary-note">${pending ? '체크하면 위쪽 배너도 바로 바뀌어요' : '오늘 챙길 알림을 모두 확인했어요'}</span>
      </div>
      <ul class="ba-list">${cards}</ul>`;
  }

  function wireBriefAlerts() {
    if (!els.briefModalBody) return;
    els.briefModalBody.querySelectorAll('[data-alert-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.alertToggle;
        const nowOn = !briefAlertChecked(id);
        if (nowOn) board.checkedAlerts[id] = true;
        else delete board.checkedAlerts[id];
        saveBoard();
        const card = btn.closest('[data-alert-card]');
        if (card) card.classList.toggle('is-checked', nowOn);
        btn.classList.toggle('is-checked', nowOn);
        btn.setAttribute('aria-checked', nowOn ? 'true' : 'false');
        const box = btn.querySelector('.ba-box');
        if (box) box.textContent = nowOn ? '✓' : '';
        const lbl = btn.querySelector('.ba-check-label');
        if (lbl) lbl.textContent = nowOn ? '확인 완료' : '체크';
        updateBriefAlertSummary();
        renderKpis(); // 팝업 뒤쪽 상단 배너까지 실시간 반영
      });
    });
  }

  function updateBriefAlertSummary() {
    const box = els.briefModalBody && els.briefModalBody.querySelector('[data-alert-summary]');
    if (!box || !board.brief) return;
    const pending = board.brief.alerts.filter((a) => !briefAlertChecked(a.id)).length;
    box.classList.toggle('is-pending', pending > 0);
    box.classList.toggle('is-done', pending === 0);
    const ico = box.querySelector('.ba-summary-ico');
    if (ico) ico.textContent = pending ? '🔔' : '✅';
    const title = box.querySelector('.ba-summary-title');
    if (title) title.textContent = pending ? `미확인 ${pending}건` : '모두 확인 완료';
    const note = box.querySelector('.ba-summary-note');
    if (note) note.textContent = pending ? '체크하면 위쪽 배너도 바로 바뀌어요' : '오늘 챙길 알림을 모두 확인했어요';
  }

  // 🌳 실검 · 주요 뉴스 — 나무위키 TOP 순위 배지 + 제미나이 뉴스 리스트
  // 항목에 url이 있으면 그 원문으로, 없으면 제목·키워드 구글 검색으로 새 탭에서 연다
  const trendSearchUrl = (text, isNews) => `https://www.google.com/search?q=${encodeURIComponent(String(text || '').slice(0, 110))}${isNews ? '&tbm=nws' : ''}`;
  const trendOpenBadge = (href) => (href
    ? '<span class="bt-open" aria-hidden="true">↗</span>'
    : '<span class="bt-open is-search" aria-hidden="true">검색</span>');

  function briefTrendsHtml(trends) {
    const namu = (trends && trends.namu) || [];
    const news = (trends && trends.news) || [];
    const namuRows = namu.map((t) => {
      const cat = t.cat ? `<span class="bt-cat">[${escapeHtml(t.cat)}]</span> ` : '';
      const href = t.url || trendSearchUrl(t.keyword, false);
      const label = `${t.rank}위 ${t.keyword}${t.url ? '' : ' 검색 결과'} — 새 탭에서 열기`;
      return `
        <li class="bt-rank-item">
          <a class="bt-rank bt-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}">
            <span class="bt-num${t.rank <= 3 ? ' is-hot' : ''}">${escapeHtml(String(t.rank))}</span>
            <span class="bt-main">
              <span class="bt-key">${cat}<b>${escapeHtml(t.keyword)}</b></span>
              ${t.reason ? `<span class="bt-reason">${escapeHtml(t.reason)}</span>` : ''}
            </span>
            ${trendOpenBadge(t.url)}
          </a>
        </li>`;
    }).join('');
    const newsRows = news.map((n, i) => {
      const href = n.url || trendSearchUrl(n.title, true);
      const label = `${n.title}${n.url ? '' : ' 검색 결과'} — 새 탭에서 열기`;
      return `
        <li class="bt-news-item">
          <a class="bt-news bt-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}">
            <span class="bt-news-num">${i + 1}</span>
            <span class="bt-news-text">${escapeHtml(n.title)}</span>
            ${trendOpenBadge(n.url)}
          </a>
        </li>`;
    }).join('');
    if (!namu.length && !news.length) return '<p class="mm-empty-line">실검·뉴스가 아직 비어 있어요.</p>';
    return `
      ${namu.length ? `<section class="bw-card">
        <header><span aria-hidden="true">🌳</span><b>나무위키 실검 TOP ${namu.length}</b><em class="bw-src">실시간</em></header>
        <ul class="bt-ranks">${namuRows}</ul>
      </section>` : ''}
      ${news.length ? `<section class="bw-card">
        <header><span aria-hidden="true">📰</span><b>제미나이 주요 뉴스</b><em class="bw-src">검색</em></header>
        <ul class="bt-news-list">${newsRows}</ul>
      </section>` : ''}
      <p class="bt-hint">항목을 누르면 새 탭에서 열려요 · <span class="bt-open">↗</span> 원문 · <span class="bt-open is-search">검색</span> 구글</p>`;
  }

  /* ---- 육아 상세 (이유식·분유 · 제작 D-day · 첫째 아이 성장) ---- */

  const careInt = (v) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };

  // 📅 v7.5 — 오늘·내일 육아 일정의 한 줄. 날짜·제목이 제대로 없는 항목만 버리고 나머지는 그대로 살린다
  const CARE_EVENT_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  function careEventTarget(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (/공통|가족|둘 ?다|모두/.test(s)) return '공통';
    if (/둘째|태아|임신/.test(s)) return '둘째 아이';
    if (/첫째|아이|아기/.test(s)) return '첫째 아이';
    // 피드가 다른 이름을 보내면 그대로 작은 태그로만 보여 준다 (색은 기본값)
    return s ? s.slice(0, 10) : '';
  }
  // 같은 날 안에서 종일 일정이 먼저, 그 뒤 시각 순
  function careEventKey(e) {
    const no = dubokDayNo(e && e.date);
    const t = String((e && e.time) || '');
    const mins = /^\d{2}:\d{2}$/.test(t) ? Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5)) + 1 : 0;
    return (Number.isFinite(no) ? no : 0) * 10000 + mins;
  }

  // 피드의 careDetails를 화면용으로 정리한다 — 이상한 값·긴 글은 잘라 내고 숫자만 남긴다
  function normalizeCareDetails(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const rec = (raw.recommended && typeof raw.recommended === 'object') ? raw.recommended : {};
    // v7.4 — 시트의 목표량(targetBabyFoodG 540 · targetFormulaMl 480)을 먼저 쓰고, 없으면 recommended
    const mealG = careInt(raw.targetBabyFoodG) || careInt(rec.mealG) || 540;
    const milkMl = careInt(raw.targetFormulaMl) || careInt(rec.milkMl) || 480;
    const dailyFeeding = (Array.isArray(raw.dailyFeeding) ? raw.dailyFeeding : []).slice(0, 14).map((d) => {
      const item = (d && typeof d === 'object') ? d : {};
      const date = briefText(item.date, 16);
      if (!date) return null;
      return {
        date,
        dow: briefText(item.dow, 4),
        morning: briefText(item.morning, 60),
        lunch: briefText(item.lunch, 60),
        dinner: briefText(item.dinner, 60),
        mealTotalG: careInt(item.mealTotalG),
        milkMl: careInt(item.milkMl),
        milkCount: careInt(item.milkCount)
      };
    }).filter(Boolean);
    const prepSchedule = (Array.isArray(raw.prepSchedule) ? raw.prepSchedule : []).slice(0, 6).map((p) => {
      const item = (p && typeof p === 'object') ? p : {};
      const name = briefText(item.item, 30);
      if (!name) return null;
      return {
        item: name,
        cycle: briefText(item.cycle, 20),
        nextDate: briefText(item.nextDate, 30),
        dDay: briefText(item.dDay, 12),
        note: briefText(item.note, 60)
      };
    }).filter(Boolean);
    const g = (raw.growth && typeof raw.growth === 'object') ? raw.growth : null;
    const growth = g ? {
      daysOld: careInt(g.daysOld),
      ageLabel: briefText(g.ageLabel, 70),
      weight: briefText(g.weight, 60),
      height: briefText(g.height, 60),
      meds: briefText(g.meds, 130),
      tips: briefText(g.tips, 220)
    } : null;
    // 🍼 둘째 아이 — 기준일만 받아 두고 주수는 화면에서 오늘 날짜로 다시 센다
    const dk = (raw.dubok && typeof raw.dubok === 'object') ? raw.dubok : null;
    const dubok = dk ? {
      baseDate: DUBOK_DATE_RE.test(briefText(dk.baseDate, 10)) ? briefText(dk.baseDate, 10) : '',
      baseWeeks: careInt(dk.baseWeeks),
      baseDays: Math.max(0, Math.min(6, careInt(dk.baseDays))),
      dueDate: DUBOK_DATE_RE.test(briefText(dk.dueDate, 10)) ? briefText(dk.dueDate, 10) : '',
      nextCheckup: (dk.nextCheckup && typeof dk.nextCheckup === 'object') ? {
        name: briefText(dk.nextCheckup.name, 30),
        date: DUBOK_DATE_RE.test(briefText(dk.nextCheckup.date, 10)) ? briefText(dk.nextCheckup.date, 10) : '',
        memo: briefText(dk.nextCheckup.memo, 80)
      } : null,
      checkups: dubokCheckupList(dk)
    } : null;
    // 📅 v7.5 — 오늘·내일 육아 일정. 피드가 준 순서와 상관없이 날짜·시각순으로 다시 세운다
    const upcomingCareEvents = (Array.isArray(raw.upcomingCareEvents) ? raw.upcomingCareEvents : [])
      .slice(0, 40).map((e) => {
        const item = (e && typeof e === 'object') ? e : {};
        const date = briefText(item.date, 10);
        const title = briefText(item.title, 60);
        if (!CARE_EVENT_DATE_RE.test(date) || !title) return null;
        const tm = String(item.time == null ? '' : item.time).trim().match(/^(\d{1,2}):(\d{2})$/);
        const time = tm && Number(tm[1]) < 24 && Number(tm[2]) < 60 ? `${DUBOK_PAD(tm[1])}:${tm[2]}` : '';
        return {
          id: briefText(item.id, 24),
          date,
          time,
          target: careEventTarget(item.target),
          title,
          place: briefText(item.place, 40),
          note: briefText(item.note, 60),
          registeredBy: briefText(item.registeredBy, 16)
        };
      })
      .filter(Boolean)
      .sort((a, b) => careEventKey(a) - careEventKey(b));
    if (!dailyFeeding.length && !prepSchedule.length && !growth && !dubok && !upcomingCareEvents.length && !briefText(raw.lastFeedAt, 40)) return null;
    return {
      asOf: briefText(raw.updatedAt || raw.asOf, 30),
      lastRecordDate: briefText(raw.lastRecordDate, 16),
      // v6.5 — 마지막 수유 시각과 그때의 양. 배너는 이 값으로 '오늘 18시 24분'을 다시 적는다
      lastFeedAt: briefText(raw.lastFeedAt, 40),
      lastFeedMealG: careInt(raw.lastFeedMealG),
      lastFeedMilkMl: careInt(raw.lastFeedMilkMl),
      lastFeedLabel: briefText(raw.lastFeedLabel, 40),
      recommended: { mealG, milkMl },
      dailyFeeding,
      upcomingCareEvents,
      prepSchedule,
      growth,
      dubok
    };
  }

  const CARE_KIND_META = {
    care_feeding: { icon: '🥣', title: '이유식·분유' },
    care_sleep: { icon: '😴', title: '아기 수면' },
    care_prep: { icon: '🗓️', title: '제작 D-day' },
    care_growth: { icon: '📏', title: '첫째 아이 성장' },
    care_dubok: { icon: '🍼', title: '둘째 아이' }
  };

  let lastCareTrigger = null;
  let careModalKind = ''; // v7.0 — 열려 있는 육아 팝업 종류 (동기화 뒤 다시 그릴 때)

  function openCareModal(kind, trigger) {
    if (!els.careModal) return;
    const key = isCarePopup(kind) ? kind : 'care_feeding';
    careModalKind = key;
    sleepEditId = '';
    sleepAddOpen = false;
    const meta = CARE_KIND_META[key];
    const data = careView();
    if (els.moneyModal && !els.moneyModal.hidden) closeMoneyModal();
    if (els.investModal && !els.investModal.hidden) closeInvestModal();
    if (els.earnModal && !els.earnModal.hidden) closeEarnModal();
    if (els.briefModal && !els.briefModal.hidden) closeBriefModal();
    if (els.scheduleModal && !els.scheduleModal.hidden) closeScheduleModal();
    els.careModalTitle.textContent = `${meta.icon} ${meta.title}`;
    if (key === 'care_sleep') {
      els.careModalBody.innerHTML = careSleepHtml();
    } else if (key === 'care_dubok') {
      els.careModalBody.innerHTML = '';
    } else {
      els.careModalBody.innerHTML = data
        ? `<p class="mm-lead">${escapeHtml(data.asOf || '최근 기준')}</p>${key === 'care_feeding'
          ? careFeedingHtml(data)
          : key === 'care_prep' ? carePrepHtml(data) : careGrowthHtml(data.growth)}`
        : careEmptyHtml();
    }
    lastCareTrigger = trigger || null;
    const card = els.careModal.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
    els.careModal.hidden = false;
    pushPopupLayer('care', closeCareModal);
    if (key === 'care_dubok') renderCareDubok();
    else if (key === 'care_sleep') wireCareSleep();
    else if (data && key === 'care_feeding') { wireCareFeed(); wireCarePrep(); }
    else if (data) wireCarePrep();
    if (els.careModalClose) els.careModalClose.focus({ preventScroll: true });
  }

  function closeCareModal() {
    if (!els.careModal) return;
    els.careModal.hidden = true;
    releasePopupLayer('care');
    careModalKind = '';
    sleepEditId = '';
    sleepAddOpen = false;
    feedEditId = '';
    feedAddOpen = false;
    els.careModalBody.innerHTML = '';
    const back = lastCareTrigger;
    lastCareTrigger = null;
    if (back && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
  }

  function careEmptyHtml() {
    const list = kpisFor('care');
    return `
      <div class="mm-empty">
        <span class="mm-empty-ico" aria-hidden="true">👶</span>
        <p><b>아직 육아 상세가 없어요.</b><br>⚙️ 설정 → 실제 데이터 피드에 <code>careDetails</code>를 넣으면 이유식·분유 기록과 제작 일정·성장이 채워져요.</p>
        ${list.length ? `<ul class="mm-empty-kpis">${list.map((k) => `<li><span>${escapeHtml(k.icon || '')} ${escapeHtml(k.label || '')}</span><b>${escapeHtml(k.value || '—')}</b></li>`).join('')}</ul>` : ''}
      </div>`;
  }

  /* ---- v6.4 — 🍼 둘째 아이 (둘째 임신 주수 · 검진 일정 · 준비 체크리스트) ----
     피드에는 '기준일'만 넣고, 주수·D-day는 화면을 열 때마다 오늘 날짜로 다시 센다.
     그래야 날이 지나면 20주 0일 → 20주 1일 로 저절로 올라간다. */

  const DUBOK_BASE = { baseDate: '2026-11-30', baseWeeks: 20, baseDays: 0, dueDate: '2027-04-20' };
  const DUBOK_STORE = 'secretariat.care.dubok.v1';
  const DUBOK_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const DUBOK_PAD = (n) => String(n).padStart(2, '0');

  function dubokDayNo(ymd) {
    const m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return NaN;
    return Math.round(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000);
  }
  function dubokYmdFromNo(no) {
    const d = new Date(no * 86400000);
    return `${d.getUTCFullYear()}-${DUBOK_PAD(d.getUTCMonth() + 1)}-${DUBOK_PAD(d.getUTCDate())}`;
  }
  // 기기 시간대와 상관없이 한국 날짜로 센다 — 자정 근처에 하루가 밀리지 않게
  function dubokTodayYmd() {
    const d = new Date(Date.now() + 9 * 3600000);
    return `${d.getUTCFullYear()}-${DUBOK_PAD(d.getUTCMonth() + 1)}-${DUBOK_PAD(d.getUTCDate())}`;
  }
  const DUBOK_DOW = ['일', '월', '화', '수', '목', '금', '토'];
  function dubokDateLabel(ymd) {
    const m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return `${Number(m[1])}년 ${Number(m[2])}월 ${Number(m[3])}일 (${DUBOK_DOW[d.getUTCDay()]})`;
  }

  // 40주 0일 = 280일 기준. 기준일의 임신 일수에 오늘까지 지난 날을 더해 다시 센다
  function dubokInfo(raw) {
    const src = (raw && typeof raw === 'object') ? raw : {};
    const baseDate = DUBOK_DATE_RE.test(src.baseDate || '') ? src.baseDate : DUBOK_BASE.baseDate;
    const baseWeeks = Number.isFinite(Number(src.baseWeeks)) && Number(src.baseWeeks) >= 0
      ? Math.floor(Number(src.baseWeeks)) : DUBOK_BASE.baseWeeks;
    const baseDays = Number.isFinite(Number(src.baseDays))
      ? Math.max(0, Math.min(6, Math.floor(Number(src.baseDays)))) : DUBOK_BASE.baseDays;
    const baseTotal = baseWeeks * 7 + baseDays;
    const todayYmd = dubokTodayYmd();
    const diff = dubokDayNo(todayYmd) - dubokDayNo(baseDate);
    const totalDays = Math.max(1, Math.min(300, baseTotal + (Number.isFinite(diff) ? diff : 0)));
    const weeks = Math.floor(totalDays / 7);
    const days = totalDays % 7;
    const dueDate = DUBOK_DATE_RE.test(src.dueDate || '')
      ? src.dueDate
      : dubokYmdFromNo(dubokDayNo(baseDate) + (280 - baseTotal));
    const remain = dubokDayNo(dueDate) - dubokDayNo(todayYmd);
    const pct = Math.max(0, Math.min(100, Math.round((totalDays / 280) * 1000) / 10));
    const term = weeks < 14 ? '초기' : weeks < 28 ? '중기' : '후기';
    return {
      todayYmd, baseDate, totalDays, weeks, days, dueDate, remain, pct, term,
      weeksLabel: `${weeks}주 ${days}일`,
      dueShort: dueDate.slice(2).replace(/-/g, '.'),
      dueLabel: dubokDateLabel(dueDate)
    };
  }

  const dubokDdayShort = (info) => info.remain > 0 ? `D-${info.remain}` : info.remain === 0 ? 'D-DAY' : `D+${Math.abs(info.remain)}`;

  /* ---- v6.5 — 🥣 마지막 수유 시각을 '오늘 18시 24분' 으로 ----
     피드에는 `lastFeedAt: "2026-11-30T18:24:00+09:00"` 처럼 한 시각만 두고,
     오늘·어제·날짜 표기는 화면을 열 때마다 한국 날짜로 다시 센다. */
  function feedStampInfo(raw) {
    const s = String(raw || '').trim();
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{1,2}):(\d{2}))?/);
    if (!m) return null;
    let y = Number(m[1]);
    let mo = Number(m[2]);
    let d = Number(m[3]);
    let hh = m[4] != null ? Number(m[4]) : -1;
    let mi = m[5] != null ? Number(m[5]) : 0;
    // 시간대가 적혀 있으면 한국 시각으로 옮긴다 (+09:00 이면 그대로)
    const off = s.match(/(Z|[+-]\d{2}:?\d{2})$/);
    if (hh >= 0 && off) {
      const t = new Date(s).getTime();
      if (Number.isFinite(t)) {
        const k = new Date(t + 9 * 3600000);
        y = k.getUTCFullYear(); mo = k.getUTCMonth() + 1; d = k.getUTCDate();
        hh = k.getUTCHours(); mi = k.getUTCMinutes();
      }
    }
    if (hh < 0) return { ymd: `${y}-${DUBOK_PAD(mo)}-${DUBOK_PAD(d)}`, hh: -1, mi: 0 };
    return { ymd: `${y}-${DUBOK_PAD(mo)}-${DUBOK_PAD(d)}`, hh, mi };
  }

  // 오늘 18시 24분 / 어제 18시 24분 / 11/22 10시 29분
  function feedWhenLabel(info) {
    if (!info) return '';
    const today = dubokTodayYmd();
    const diff = dubokDayNo(today) - dubokDayNo(info.ymd);
    const time = info.hh >= 0 ? ` ${info.hh}시 ${DUBOK_PAD(info.mi)}분` : '';
    if (diff === 0) return `오늘${time}`;
    if (diff === 1) return `어제${time}`;
    return `${Number(info.ymd.slice(5, 7))}/${Number(info.ymd.slice(8, 10))}${time}`;
  }

  // 그날 하루 합계 — dailyFeeding 의 '11/30' 행에서 찾는다
  function feedDayRow(care, ymd) {
    const list = (care && Array.isArray(care.dailyFeeding)) ? care.dailyFeeding : [];
    const want = `${Number(ymd.slice(5, 7))}/${Number(ymd.slice(8, 10))}`;
    return list.find((d) => String((d && d.date) || '').replace(/\s+/g, '') === want) || null;
  }

  // 재료는 빼고 양만 — 오늘 이유식 150g · 분유 0ml / 어제 … / 이유식 …
  function feedAmountLabel(care, info) {
    if (!info) return '';
    const row = feedDayRow(care, info.ymd);
    const mealG = row ? row.mealTotalG : (care && care.lastFeedMealG) || 0;
    const milkMl = row ? row.milkMl : (care && care.lastFeedMilkMl) || 0;
    if (!mealG && !milkMl) return (care && care.lastFeedLabel) || '';
    const today = dubokTodayYmd();
    const diff = dubokDayNo(today) - dubokDayNo(info.ymd);
    const head = diff === 0 ? '오늘 ' : diff === 1 ? '어제 ' : '';
    return `${head}이유식 ${mealG}g · 분유 ${milkMl}ml`;
  }

  /* ---- v7.4 — 🥣 마지막 식사부터 지난 시간 ('5시간 36분 전' · 1시간 미만이면 '36분 전')
     피드는 시각 하나(lastFeedAt)만 주고, 지난 시간은 화면을 볼 때마다 지금 시각으로 다시 센다. */
  function feedSinceMs(care) {
    const info = feedStampInfo(care && care.lastFeedAt);
    if (!info || info.hh < 0) return null;
    const m = String(info.ymd).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    const at = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), info.hh, info.mi) - 9 * 3600000;
    if (!Number.isFinite(at)) return null;
    return Math.max(0, Date.now() - at);
  }

  function feedSinceLabel(ms) {
    const total = Math.max(0, Math.floor((Number(ms) || 0) / 60000));
    const h = Math.floor(total / 60);
    const mi = total % 60;
    if (!h && !mi) return '방금 전';
    return h ? `${h}시간 ${mi}분 전` : `${mi}분 전`;
  }

  // 부제 — v7.6 슬림화: '마지막 오늘 18:24' / '마지막 11/30 18:24' 한 줄만
  //   (오늘 섭취량·목표 대비는 배너를 탭해 열리는 팝업에서 본다)
  function feedBannerNoteHead(info) {
    const hm = (info && info.hh >= 0) ? `${DUBOK_PAD(info.hh)}:${DUBOK_PAD(info.mi)}` : '';
    if (!hm) return '마지막 기록';
    const today = dubokTodayYmd();
    if (info.ymd === today) return `마지막 오늘 ${hm}`;
    if (dubokDayNo(today) - dubokDayNo(info.ymd) === 1) return `마지막 어제 ${hm}`;
    return `마지막 ${Number(info.ymd.slice(5, 7))}/${Number(info.ymd.slice(8, 10))} ${hm}`;
  }

  function feedBannerNote(care, info) {
    return feedBannerNoteHead(info);
  }

  // 배너 부제는 한 줄 — 어중간하게 끊기지 않게 nowrap 줄로 감싼다
  function feedBannerNoteHtml(care, info) {
    return `<span class="cfn-line">${escapeHtml(feedBannerNoteHead(info))}</span>`;
  }

  /* ---- v7.4 — 😴 아기 수면 (잠든 시각·깬 시각을 한 번씩 눌러 남긴다)
     저장 모양: { activeStart: 'ISO', sessions: [{ id, start, end }] } — 시작·종료 모두 ISO(UTC).
     이 폰(localStorage)에 먼저 저장하고, 피드가 있으면 careSharedState.dubokState.sleep 으로
     배우자 폰과 주고받는다 (Apps Script doPost 는 dubokState 를 통째로 저장하므로 재배포 불필요). */

  const SLEEP_STORE = 'secretariat.care.sleep.v1';
  const SLEEP_KEEP_DAYS = 3;    // 최근 3일치만 — 시트 B1 한 칸(SHARED_MAX_LENGTH)을 넘기지 않게
  const SLEEP_MAX_ROWS = 40;
  let sleepAddOpen = false;     // v7.6 — '+ 수면 기록 직접 추가' 폼은 평소에 접혀 있다
  let sleepEditId = '';         // v7.6 — ✏️ 수정 중인 기록 id (직접 추가 폼이 수정 모드로 바뀐다)

  // 시간 표기 — 기기 시간대와 상관없이 한국 시각으로
  function sleepHm(stamp) {
    const t = typeof stamp === 'number' ? stamp : Date.parse(String(stamp || ''));
    if (!Number.isFinite(t)) return '';
    const k = new Date(t + 9 * 3600000);
    return `${DUBOK_PAD(k.getUTCHours())}:${DUBOK_PAD(k.getUTCMinutes())}`;
  }
  function sleepKstYmd(stamp) {
    const t = typeof stamp === 'number' ? stamp : Date.parse(String(stamp || ''));
    if (!Number.isFinite(t)) return '';
    const k = new Date(t + 9 * 3600000);
    return `${k.getUTCFullYear()}-${DUBOK_PAD(k.getUTCMonth() + 1)}-${DUBOK_PAD(k.getUTCDate())}`;
  }
  // '4시간 05분' — 합계·경과는 시간을 늘 적는다 (0시간 0분 도 그대로)
  function sleepDurHM(ms) {
    const total = Math.max(0, Math.floor((Number(ms) || 0) / 60000));
    return `${Math.floor(total / 60)}시간 ${total % 60}분`;
  }
  // '1시간 20분' / '35분' — 기록 한 줄의 수면 시간
  function sleepDur(ms) {
    const total = Math.max(0, Math.round((Number(ms) || 0) / 60000));
    const h = Math.floor(total / 60);
    return h ? `${h}시간 ${total % 60}분` : `${total}분`;
  }
  function sleepDayLabel(stamp) {
    const ymd = sleepKstYmd(stamp);
    if (!ymd) return '';
    const diff = dubokDayNo(dubokTodayYmd()) - dubokDayNo(ymd);
    if (diff === 0) return '오늘';
    if (diff === 1) return '어제';
    return `${Number(ymd.slice(5, 7))}/${Number(ymd.slice(8, 10))}`;
  }

  /* ---- v7.6 — 밤잠 / 낮잠 가르기
     수면 '시작' 시각이 18:00~05:59 이면 밤잠, 06:00~17:59 이면 낮잠.
     '오늘 수면'은 0시가 아니라 밤잠을 시작한 저녁부터 오늘 아침까지를 한 묶음으로 센다. */
  const SLEEP_NIGHT_H = 18;   // 밤잠은 저녁 6시부터
  const SLEEP_MORNING_H = 6;  // 아침 6시부터는 낮잠

  function sleepPhase(startIso) {
    const hm = sleepHm(startIso);
    if (!hm) return '';
    const h = Number(hm.slice(0, 2));
    return (h >= SLEEP_NIGHT_H || h < SLEEP_MORNING_H) ? 'night' : 'day';
  }

  // 배너 부제용 짧은 표기 — '밤 9h 10m · 낮 2h 30m'
  function sleepHmShort(ms) {
    const total = Math.max(0, Math.floor((Number(ms) || 0) / 60000));
    return `${Math.floor(total / 60)}h ${total % 60}m`;
  }

  function sleepPhaseBadge(startIso) {
    const phase = sleepPhase(startIso);
    if (!phase) return '';
    return `<i class="sl-phase is-${phase}">${phase === 'night' ? '밤잠' : '낮잠'}</i>`;
  }

  function sleepIso(v) {
    const t = typeof v === 'number' ? v : Date.parse(String(v || ''));
    return Number.isFinite(t) && t > 0 ? new Date(t).toISOString() : '';
  }

  function trimSleepSessions(list) {
    const cut = Date.now() - SLEEP_KEEP_DAYS * 86400000;
    return list.filter((s) => Date.parse(s.end) >= cut)
      .sort((a, b) => Date.parse(b.start) - Date.parse(a.start))
      .slice(0, SLEEP_MAX_ROWS);
  }

  // localStorage·서버 값 어느 쪽이든 같은 모양으로 — 깨진 값은 버리고, 뒤집힌 시각은 기록하지 않는다
  function normalizeSleepState(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const activeStart = sleepIso(raw.activeStart);
    const list = Array.isArray(raw.sessions) ? raw.sessions : [];
    const sessions = list.map((s, i) => {
      const o = (s && typeof s === 'object') ? s : {};
      const start = sleepIso(o.start);
      const end = sleepIso(o.end);
      if (!start || !end || Date.parse(end) <= Date.parse(start)) return null;
      return { id: String(o.id || `s${i}`).slice(0, 24), start, end };
    }).filter(Boolean);
    return { activeStart, sessions: trimSleepSessions(sessions) };
  }

  function sleepState() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(SLEEP_STORE) || 'null'); } catch (e) { saved = null; }
    return normalizeSleepState(saved) || { activeStart: '', sessions: [] };
  }

  function saveSleepState(state) {
    const norm = normalizeSleepState(state) || { activeStart: '', sessions: [] };
    try { localStorage.setItem(SLEEP_STORE, JSON.stringify(norm)); } catch (e) { /* 저장소 차단 환경 */ }
    careSharedTouch(); // 부부 동기화 — 배우자 폰과 나누는 값
    return norm;
  }

  // 지금 잠들었어요 — 이미 수면 중이면 아무것도 바꾸지 않는다
  function sleepStart() {
    const st = sleepState();
    if (st.activeStart) return { ok: false, reason: 'already', state: st };
    const next = saveSleepState({ activeStart: new Date().toISOString(), sessions: st.sessions });
    return { ok: true, state: next };
  }

  // 지금 일어났어요 — 1분이 안 됐으면 실수로 본 보고기록을 남기지 않고 취소한다
  function sleepEnd() {
    const st = sleepState();
    if (!st.activeStart) return { ok: false, reason: 'idle', state: st };
    const endMs = Date.now();
    if (endMs - Date.parse(st.activeStart) < 60000) {
      const next = saveSleepState({ activeStart: '', sessions: st.sessions });
      return { ok: true, cancelled: true, state: next };
    }
    const session = { id: `s${Date.now().toString(36)}`, start: st.activeStart, end: new Date(endMs).toISOString() };
    const next = saveSleepState({ activeStart: '', sessions: trimSleepSessions([session, ...st.sessions]) });
    return { ok: true, session, state: next };
  }

  function sleepDelete(id) {
    const st = sleepState();
    const rest = st.sessions.filter((s) => s.id !== String(id));
    if (rest.length === st.sessions.length) return false;
    saveSleepState({ activeStart: st.activeStart, sessions: rest });
    return true;
  }

  /* 오늘 육아 사이클의 수면 (v7.6 — 0시 기준 X · 밤잠 시작 기준)
     · 밤잠: 어제 18:00 ~ 오늘 05:59 사이에 '시작한' 수면 — 자정을 넘겨 잔 시간까지 통째로 오늘 밤잠
       (어제 21:30 잠들어 오늘 06:40 기상 = 9시간 10분 전부 오늘 밤잠)
     · 낮잠: 오늘 06:00 ~ 17:59 사이에 시작한 수면
     · 오늘 18:00 이후 새로 시작한 밤잠은 '내일 밤잠'이라 오늘 합계에 넣지 않고 따로 알려 준다. */
  function sleepToday(state, nowMs) {
    const st = state || sleepState();
    const now = Number.isFinite(nowMs) ? nowMs : Date.now();
    const today0 = dubokDayNo(dubokTodayYmd()) * 86400000 - 9 * 3600000; // 한국 오늘 0시(UTC ms)
    const nightFrom = today0 - (24 - SLEEP_NIGHT_H) * 3600000;          // 어제 18:00
    const morningFrom = today0 + SLEEP_MORNING_H * 3600000;             // 오늘 06:00
    const eveningFrom = today0 + SLEEP_NIGHT_H * 3600000;               // 오늘 18:00
    let night = 0;
    let day = 0;
    let count = 0;
    let lastEnd = 0;
    st.sessions.forEach((s) => {
      const a = Date.parse(s.start);
      const b = Math.min(Date.parse(s.end), now);
      if (!(b > a)) return;
      if (a >= nightFrom && a < morningFrom) { night += b - a; count += 1; }
      else if (a >= morningFrom && a < eveningFrom) { day += b - a; count += 1; }
      if (b > lastEnd) lastEnd = b;
    });
    const activeStart = st.activeStart ? Date.parse(st.activeStart) : 0;
    let newNightStart = 0;
    if (activeStart && activeStart <= now) {
      if (activeStart >= nightFrom && activeStart < morningFrom) { night += now - activeStart; count += 1; }
      else if (activeStart >= morningFrom && activeStart < eveningFrom) { day += now - activeStart; count += 1; }
      else if (activeStart >= eveningFrom) newNightStart = activeStart;
    }
    return {
      totalMs: night + day,
      nightMs: night,
      dayMs: day,
      count,
      lastEndMs: lastEnd,
      activeStart,
      sleeping: !!activeStart,
      newNightStart
    };
  }

  // 배너·팝업 머리말 — v7.8 글씨 위계
  //   ① 가장 큰 글씨: '기상 후 3시간 12분' (수면 중이면 '잠든 지 1시간 20분')
  //   ② '최근 기상 06시 40분' (수면 중이면 '잠든 시간 21:30')
  //   ③ '밤잠 9시간 10분 · 낮잠 2시간 30분'   ④ '오늘 총 수면시간 9시간 10분'
  //   ('낮잠기록 · 부부 동기화' 알약 줄은 삭제)
  function sleepHmKo(stamp) {
    const hm = sleepHm(stamp);
    return hm ? `${hm.slice(0, 2)}시 ${hm.slice(3, 5)}분` : '';
  }

  function sleepBannerText() {
    const st = sleepState();
    const t = sleepToday(st);
    const now = Date.now();
    const line = (txt) => `<span class="cfn-line">${escapeHtml(txt)}</span>`;
    const split = `밤잠 ${sleepDurHM(t.nightMs)} · 낮잠 ${sleepDurHM(t.dayMs)}`;
    const total = `오늘 총 수면시간 ${sleepDurHM(t.totalMs)}`;
    if (t.sleeping) {
      const dur = sleepDurHM(now - t.activeStart);
      const when = `잠든 시간 ${sleepHmKo(st.activeStart)}`;
      return {
        valueHtml: `잠든 지 <span class="kpi-nowrap">${escapeHtml(dur)}</span>`,
        plain: `잠든 지 ${dur}`,
        noteHtml: `${line(when)}${line(split)}${line(total)}`,
        note: `${when} · ${split} · ${total}`,
        extra: ''
      };
    }
    const since = t.lastEndMs ? sleepDurHM(now - t.lastEndMs) : '';
    const main = since ? `기상 후 ${since}` : '눌러서 수면 기록하기';
    const recent = t.lastEndMs ? `최근 기상 ${sleepHmKo(t.lastEndMs)}` : '아직 오늘 기록이 없어요';
    return {
      // 시간은 한 덩어리로 — 좁은 칸에서 접히면 '기상 후' / '10시간 10분' 으로 깔끔하게
      valueHtml: since ? `기상 후 <span class="kpi-nowrap">${escapeHtml(since)}</span>` : escapeHtml(main),
      plain: main,
      noteHtml: `${line(recent)}${line(split)}${line(total)}`,
      note: `${recent} · ${split} · ${total}`,
      extra: ''
    };
  }

  // 1분마다 — 배너 큰 글씨·부제와 열려 있는 수면 팝업의 시간만 다시 적는다 (화면을 새로 그리지 않는다)
  function careLiveTick() {
    if (currentCat !== 'care') return;
    const box = els.boardKpis;
    if (box) {
      const feedEl = box.querySelector('[data-live="feed-since"]');
      if (feedEl) {
        const ms = feedSinceMs(careView());
        if (ms != null) feedEl.textContent = feedSinceLabel(ms);
      }
      const valEl = box.querySelector('[data-live="sleep-value"]');
      const noteEl = box.querySelector('[data-live="sleep-note"]');
      if (valEl && noteEl) {
        const b = sleepBannerText();
        valEl.innerHTML = b.valueHtml;
        noteEl.innerHTML = b.noteHtml;
      }
    }
    // 📅 v7.5 — 날짜가 바뀌면 '오늘·내일'도 다시 골라 낸다
    if (els.careEvents && dubokTodayYmd() !== careEventsDay) renderCareEvents();
    patchSleepPopupLive();
  }

  function startCareLiveClock() {
    window.setInterval(careLiveTick, 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) careLiveTick(); });
  }

  // 주차별 태아 크기 — 13주차는 레몬(약 7.4cm)
  const DUBOK_WEEK = {
    4: ['양귀비씨', '0.1cm', '착상이 끝나고 아주 작은 씨앗 크기'],
    5: ['참깨', '0.2cm', '임신 반응이 나타나기 시작하는 시기'],
    6: ['완두콩', '0.4cm', '심장이 뛰기 시작해요'],
    7: ['블루베리', '1.0cm', '팔다리 싹이 돋아나요'],
    8: ['라즈베리', '1.6cm', '손가락·발가락이 생겨요'],
    9: ['포도알', '2.3cm', '꼬리가 사라지고 얼굴 윤곽이 잡혀요'],
    10: ['딸기', '3.1cm', '손톱·머리카락 싹이 올라와요'],
    11: ['무화과', '4.1cm', '목투명대 검사 시기, 뼈가 단단해져요'],
    12: ['라임', '5.4cm', '태반이 자리 잡고 입덧이 줄어요'],
    13: ['레몬', '7.4cm', '안정기 진입! 지문이 생기고 태아가 활발해져요'],
    14: ['복숭아', '8.7cm', '표정을 짓고 소변을 봐요'],
    15: ['사과', '10.1cm', '2차 기형아 검사 시기, 뼈가 보여요'],
    16: ['아보카도', '11.6cm', '태동을 느끼기 시작하는 분도 있어요'],
    17: ['서양배', '13.0cm', '피부 아래 지방이 생기기 시작해요'],
    18: ['피망', '14.2cm', '청각이 발달해 엄마 목소리를 들어요'],
    19: ['망고', '15.3cm', '피부를 태지가 덮어 줘요'],
    20: ['바나나', '16.4cm', '정밀 초음파 시기, 성별을 확인할 수 있어요'],
    21: ['당근', '26.7cm', '삼킴 연습을 해요'],
    22: ['파파야', '27.8cm', '눈썹·속눈썹이 자라요'],
    23: ['자몽', '28.9cm', '폐포가 만들어져요'],
    24: ['옥수수', '30.0cm', '임당검사 시기, 생존 가능성이 높아져요'],
    25: ['콜리플라워', '34.6cm', '머리카락 색이 정해져요'],
    26: ['상추', '35.6cm', '눈을 뜨고 소리에 반응해요'],
    27: ['브로콜리', '36.6cm', '백일해 접종 시기, 딸꾹질을 해요'],
    28: ['가지', '37.6cm', '폐가 빠르게 성숙해요'],
    29: ['버터넛 스쿼시', '38.6cm', '체중이 부쩍 늘어요'],
    30: ['오이', '39.9cm', '태아가 머리를 아래로 내려요'],
    31: ['파인애플', '41.1cm', '오감이 발달해요'],
    32: ['애호박', '42.4cm', '손톱이 제 길이만큼 자라요'],
    33: ['셀러리', '43.7cm', '뼈가 단단해지고 몸집이 커져요'],
    34: ['멜론', '45.0cm', '폐가 거의 완성돼요'],
    35: ['허니듀 멜론', '46.2cm', '막달 검사 시기, 분만 준비를 점검해요'],
    36: ['로메인 상추', '47.4cm', '출산 가방을 미리 싸 둘 때예요'],
    37: ['근대', '48.6cm', '만삭 진입 — 언제 태어나도 괜찮은 시기'],
    38: ['리크', '49.8cm', '매일 태동을 세어 봐요'],
    39: ['수박', '50.7cm', '출산 신호를 살펴요'],
    40: ['호박', '51.2cm', '예정일이에요, 이제 만나러 가요']
  };
  function dubokWeekInfo(weeks) {
    const w = Math.max(4, Math.min(40, Number(weeks) || 13));
    return DUBOK_WEEK[w] || DUBOK_WEEK[13];
  }

  // 13주 이후 주요 산전 검사 — 피드에 checkups 가 있으면 그 목록을 쓴다
  const DUBOK_CHECKUPS = [
    { name: '초기 산전검사', weekStart: 6, weekEnd: 10, note: '혈액·소변 기본 검사 · 초음파로 자궁 확인' },
    { name: '1차 기형아 · 목투명대', weekStart: 11, weekEnd: 13, note: '목 뒤 물주머니 두께로 염색체 이상 위험을 봐요 (11~13주)' },
    { name: '2차 기형아 검사', weekStart: 15, weekEnd: 18, note: '쿼드·트리플 검사 — 1차 결과에 따라 진행해요' },
    { name: '정밀 초음파', weekStart: 20, weekEnd: 24, note: '장기 정밀 관찰 · 성별을 확인할 수 있어요' },
    { name: '임신성 당뇨 검사', weekStart: 24, weekEnd: 28, note: '포도당 부하 검사, 공복으로 방문해요' },
    { name: '백일해 예방접종', weekStart: 27, weekEnd: 36, note: '임신부 Tdap 접종 — 태아에게 면역을 전해요' },
    { name: '막달 검사', weekStart: 35, weekEnd: 36, note: 'GBS·태아 상태 확인, 분만 준비 점검' },
    { name: '출산 준비', weekStart: 37, weekEnd: 42, note: '가방 점검 · 진통이 오면 바로 내원' }
  ];

  function dubokCheckupList(raw) {
    const src = (raw && typeof raw === 'object') ? raw : {};
    const feed = Array.isArray(src.checkups) ? src.checkups : null;
    const list = (feed || DUBOK_CHECKUPS).map((p) => {
      const item = (p && typeof p === 'object') ? p : {};
      const name = briefText(item.name, 30);
      if (!name) return null;
      const weekStart = Math.max(0, Math.min(42, Math.round(Number(item.weekStart)) || 0));
      const weekEnd = Math.max(weekStart, Math.min(42, Math.round(Number(item.weekEnd)) || weekStart));
      return { name, weekStart, weekEnd, note: briefText(item.note, 90) };
    }).filter(Boolean);
    return list.length ? list : DUBOK_CHECKUPS;
  }

  const DUBOK_CHECKLIST_DEFAULT = [
    '엽산·철분·비타민D 챙기기',
    '젠더리빌 케이크 주문·픽업',
    '첫째 아이 물려쓸 용품 분류 (유모차·침대·옷)',
    '신생아용 새로 살 것 정리 (젖병·속싸개·기저귀)',
    '조리원·산후도우미 예약 확인',
    '출산 가방 미리 싸기'
  ];

  // 체크리스트·검진 체크는 비서실 보드와 따로 저장한다 (피드를 새로 받아도 그대로 남게)
  function loadDubokState() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(DUBOK_STORE) || 'null'); } catch (e) { saved = null; }
    const hasList = !!(saved && Array.isArray(saved.items));
    const items = hasList ? saved.items.map((it, i) => {
      const o = (it && typeof it === 'object') ? it : {};
      const label = briefText(o.label, 40);
      if (!label) return null;
      return { id: String(o.id || `i${i}`), label, done: !!o.done };
    }).filter(Boolean) : DUBOK_CHECKLIST_DEFAULT.map((label, i) => ({ id: `d${i}`, label, done: false }));
    const savedChecks = (saved && ((saved.checkups && typeof saved.checkups === 'object') ? saved.checkups : (saved.checks && typeof saved.checks === 'object') ? saved.checks : null)) || {};
    const checks = savedChecks;
    const nx = (saved && saved.next && typeof saved.next === 'object') ? saved.next : null;
    return {
      items,
      checks: Object.keys(checks).reduce((out, k) => {
        if (DUBOK_DATE_RE.test(String(checks[k] || ''))) out[k] = checks[k];
        else if (checks[k] === true) out[k] = dubokTodayYmd();
        return out;
      }, {}),
      next: nx ? {
        name: briefText(nx.name, 40),
        date: DUBOK_DATE_RE.test(nx.date || '') ? nx.date : '',
        memo: briefText(nx.memo, 80)
      } : { name: '', date: '', memo: '' }
    };
  }

  function saveDubokState(state) {
    try {
      // 저장은 'checkups', 읽기는 'checkups'/'checks' 둘 다 받는다
      localStorage.setItem(DUBOK_STORE, JSON.stringify({
        items: state.items,
        checkups: state.checks || {},
        next: state.next || { name: '', date: '', memo: '' }
      }));
    } catch (e) { /* 저장소 차단 환경 */ }
    careSharedTouch(); // v7.0 — 배우자 폰과 나누는 값
  }

  function dubokNewId() {
    return `u${Date.now().toString(36)}${Math.floor(Math.random() * 1000).toString(36)}`;
  }

  function careDubokHtml(raw) {
    const info = dubokInfo(raw);
    const state = loadDubokState();
    const seed = (raw && raw.nextCheckup && typeof raw.nextCheckup === 'object') ? raw.nextCheckup : null;
    const nextVal = {
      date: state.next.date || (seed && seed.date) || '',
      memo: state.next.memo || (seed && seed.memo) || ''
    };
    const [sizeName, sizeLen, sizeNote] = dubokWeekInfo(info.weeks);
    const nowWeek = info.weeks + info.days / 7;
    const checkups = dubokCheckupList(raw).map((c) => {
      // '11~13주'는 13주가 끝나는 14주 0일 전까지가 그 검사 시기다
      const status = nowWeek >= c.weekEnd + 1 ? 'past' : nowWeek >= c.weekStart ? 'now' : 'next';
      const untilWeeks = Math.max(1, Math.ceil(c.weekStart - nowWeek));
      const doneDate = state.checks[c.name] || '';
      return { ...c, status, doneDate, untilText: status === 'past' ? '지나갔어요' : status === 'now' ? '지금 시기' : `${untilWeeks}주 뒤` };
    });
    const nextSoon = checkups.filter((c) => c.status !== 'past' && !c.doneDate)[0] || null;
    const doneCount = state.items.filter((it) => it.done).length;

    const checkupHtml = checkups.map((c) => {
      const done = !!c.doneDate;
      const cls = `dubok-chk is-${c.status}${done ? ' is-done' : ''}`;
      return `
        <li class="${cls}" data-dubok-chk-row="${escapeHtml(c.name)}">
          <div class="dubok-chk-top">
            <span class="dubok-chk-weeks">${c.weekStart}~${c.weekEnd}주</span>
            <b class="dubok-chk-name">${escapeHtml(c.name)}</b>
            <span class="dubok-chk-when">${escapeHtml(done ? `다녀옴 · ${c.doneDate.slice(5).replace('-', '/')}` : c.untilText)}</span>
          </div>
          ${c.note ? `<p class="dubok-chk-note">${escapeHtml(c.note)}</p>` : ''}
          <button class="ba-check dubok-chk-btn${done ? ' is-checked' : ''}" type="button" role="checkbox" aria-checked="${done ? 'true' : 'false'}" data-dubok-chk="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)} 검진 다녀옴 표시">
            <span class="ba-box" aria-hidden="true">${done ? '✓' : ''}</span>
            <span class="ba-check-label">${done ? '검진 완료' : '다녀왔어요'}</span>
          </button>
        </li>`;
    }).join('');

    const listHtml = state.items.length ? state.items.map((it) => `
      <li class="ba-card dubok-item${it.done ? ' is-checked' : ''}" data-dubok-row="${escapeHtml(it.id)}">
        <div class="ba-main"><b class="ba-title">${escapeHtml(it.label)}</b></div>
        <div class="dubok-item-actions">
          <button class="ba-check${it.done ? ' is-checked' : ''}" type="button" role="checkbox" aria-checked="${it.done ? 'true' : 'false'}" data-dubok-item="${escapeHtml(it.id)}" aria-label="${escapeHtml(it.label)} 체크">
            <span class="ba-box" aria-hidden="true">${it.done ? '✓' : ''}</span>
            <span class="ba-check-label">${it.done ? '완료' : '체크'}</span>
          </button>
          <button class="dubok-del" type="button" data-dubok-del="${escapeHtml(it.id)}" aria-label="${escapeHtml(it.label)} 지우기">✕</button>
        </div>
      </li>`).join('') : '<li class="dubok-list-empty">남은 준비물이 없어요. 아래에서 새 항목을 더해 보세요.</li>';

    return `
      <div class="mm-total-hero dubok-hero">
        <span class="mm-total-label">🍼 둘째 아이 · 오늘 기준 자동 계산</span>
        <strong class="mm-total-value">${escapeHtml(info.weeksLabel)}<small>${escapeHtml(dubokDdayShort(info))}</small></strong>
        <span class="mm-total-note">출산 예정 ${escapeHtml(info.dueLabel)} · 임신 ${info.totalDays}일째</span>
      </div>
      <div class="dubok-prog">
        <div class="dubok-prog-head"><span>임신 진행률</span><b>${info.pct}%</b></div>
        <div class="mm-track"><span class="mm-fill tone-pink" style="width:${info.pct}%"></span></div>
        <div class="dubok-prog-foot"><span>0주</span><span>${escapeHtml(info.term)} · 지금 ${escapeHtml(info.weeksLabel)}</span><span>40주</span></div>
      </div>
      <p class="dubok-fruit"><b>${info.weeks}주차 · ${escapeHtml(sizeName)}</b> 크기 약 ${escapeHtml(sizeLen)} — ${escapeHtml(sizeNote)}</p>

      <section class="dubok-sec">
        <h3 class="dubok-sec-title"><span aria-hidden="true">🩺</span> 산부인과 검진 일정</h3>
        <p class="dubok-sec-sub">${escapeHtml(info.weeksLabel)} 기준 · 지나간 검사는 흐리게, 다가오는 검사는 진하게 보여 드려요.</p>
        ${nextSoon ? `<p class="dubok-next-line">${nextSoon.status === 'now'
          ? `지금 챙길 검진은 <b>${escapeHtml(nextSoon.name)}</b> (${nextSoon.weekStart}~${nextSoon.weekEnd}주)`
          : `다음은 <b>${escapeHtml(nextSoon.name)}</b> · ${escapeHtml(nextSoon.untilText)}`}</p>` : ''}
        <ul class="dubok-chk-list">${checkupHtml}</ul>
        <div class="dubok-next">
          <label class="dubok-next-field"><span>다음 검진일</span>
            <input class="dubok-input" type="date" data-dubok-next-date value="${escapeHtml(nextVal.date)}">
          </label>
          <label class="dubok-next-field is-wide"><span>검진 메모</span>
            <input class="dubok-input" type="text" maxlength="60" placeholder="예: 1차 기형아 결과 듣기" data-dubok-next-memo value="${escapeHtml(nextVal.memo)}">
          </label>
        </div>
      </section>

      <section class="dubok-sec">
        <h3 class="dubok-sec-title"><span aria-hidden="true">✅</span> 둘째 준비 체크리스트 <em class="dubok-count">${doneCount}/${state.items.length}</em></h3>
        <ul class="dubok-list" data-dubok-list>${listHtml}</ul>
        <div class="dubok-add">
          <input class="dubok-input" type="text" maxlength="40" placeholder="새 항목 (예: 아기 침대 시트 사기)" data-dubok-new aria-label="새 체크리스트 항목">
          <button class="btn btn-tiny dubok-add-btn" type="button" data-dubok-add>추가</button>
        </div>
        <p class="dubok-hint">체크하면 바로 저장되고, 피드가 연결돼 있으면 두 폰에 함께 반영돼요 · ✕ 로 항목을 지울 수 있어요</p>
      </section>`;
  }

  function wireCareDubok() {
    const body = els.careModalBody;
    if (!body) return;
    body.querySelectorAll('[data-dubok-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const state = loadDubokState();
        const item = state.items.find((it) => it.id === btn.dataset.dubokItem);
        if (!item) return;
        item.done = !item.done;
        saveDubokState(state);
        const row = btn.closest('[data-dubok-row]');
        if (row) row.classList.toggle('is-checked', item.done);
        btn.classList.toggle('is-checked', item.done);
        btn.setAttribute('aria-checked', item.done ? 'true' : 'false');
        const box = btn.querySelector('.ba-box');
        if (box) box.textContent = item.done ? '✓' : '';
        const lbl = btn.querySelector('.ba-check-label');
        if (lbl) lbl.textContent = item.done ? '완료' : '체크';
        const count = body.querySelector('.dubok-count');
        if (count) count.textContent = `${state.items.filter((it) => it.done).length}/${state.items.length}`;
      });
    });
    body.querySelectorAll('[data-dubok-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const state = loadDubokState();
        state.items = state.items.filter((it) => it.id !== btn.dataset.dubokDel);
        saveDubokState(state);
        renderCareDubok();
      });
    });
    const addBtn = body.querySelector('[data-dubok-add]');
    const addInput = body.querySelector('[data-dubok-new]');
    const addItem = () => {
      const label = briefText(addInput && addInput.value, 40);
      if (!label) { if (addInput) addInput.focus({ preventScroll: true }); return; }
      const state = loadDubokState();
      state.items.push({ id: dubokNewId(), label, done: false });
      saveDubokState(state);
      renderCareDubok();
      const again = els.careModalBody && els.careModalBody.querySelector('[data-dubok-new]');
      if (again) again.focus({ preventScroll: true });
    };
    if (addBtn) addBtn.addEventListener('click', addItem);
    if (addInput) addInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); addItem(); }
    });
    body.querySelectorAll('[data-dubok-chk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.dubokChk;
        const state = loadDubokState();
        if (state.checks[name]) delete state.checks[name];
        else state.checks[name] = dubokTodayYmd();
        saveDubokState(state);
        renderCareDubok();
      });
    });
    const nextDate = body.querySelector('[data-dubok-next-date]');
    const nextMemo = body.querySelector('[data-dubok-next-memo]');
    const saveNext = () => {
      const state = loadDubokState();
      state.next = {
        name: state.next.name,
        date: nextDate && DUBOK_DATE_RE.test(nextDate.value) ? nextDate.value : '',
        memo: briefText(nextMemo && nextMemo.value, 80)
      };
      saveDubokState(state);
    };
    if (nextDate) nextDate.addEventListener('change', saveNext);
    if (nextMemo) nextMemo.addEventListener('change', saveNext);
    if (nextMemo) nextMemo.addEventListener('blur', saveNext);
  }

  // 둘째 아이 팝업 본문을 다시 그린다 (항목 추가·삭제 뒤에도 스크롤 위치를 지킨다)
  function renderCareDubok() {
    if (!els.careModalBody) return;
    const card = els.careModal.querySelector('.modal-card');
    const keep = card ? card.scrollTop : 0;
    els.careModalBody.innerHTML = `<p class="mm-lead">오늘 ${escapeHtml(dubokDateLabel(dubokTodayYmd()))} 기준 · 날이 지나면 주수가 자동으로 올라가요</p>${careDubokHtml(board.care && board.care.dubok)}`;
    wireCareDubok();
    if (card) card.scrollTop = keep;
  }

  // '150g (콜리·버시·소고기)' → 양과 재료를 나눈다
  function cfSplit(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s || s === '—' || s === '-') return { empty: true, amount: '—', note: '' };
    const m = s.match(/^(\d+(?:\.\d+)?\s*(?:g|ml|회)?)\s*(?:\(([^)]*)\))?/i);
    if (!m) return { empty: false, amount: s, note: '' };
    return { empty: false, amount: m[1].trim(), note: (m[2] || '').trim() };
  }

  /* ---- v6.3 — 이유식은 '먹은 재료'가 주인공, 양은 보조 ----
     피드는 '150g (소고기·시금치·무)' · '150g(콜리·버섯)' · '죽·닭안심·애호박' 처럼
     양과 재료가 섞여 들어온다. 양(150g·280ml)은 작고 연하게, 재료는 굵고 진하게 보이도록
     둘을 따로 나눈다. 괄호·'·'·',' 어느 표기도 읽는다. */
  function cfMeal(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s || s === '—' || s === '-' || s === '–') return { empty: true, amount: '', food: [] };
    const m = s.match(/^(\d+(?:\.\d+)?\s*(?:g|ml|회|개)?)(.*)$/i);
    let amount = '';
    let rest = s;
    if (m) {
      amount = m[1].trim();
      rest = String(m[2] || '').trim();
    }
    rest = rest.replace(/^[([\{（【]\s*/, '').replace(/\s*[)\]\}）】]$/, '').trim();
    const food = rest.split(/[·∙・,\/|\s]+/)
      .map((t) => t.replace(/^[-–—•]+/, '').trim())
      .filter((t) => t && !/^(?:g|ml|회)$/i.test(t));
    if (!amount && !food.length) return { empty: false, amount: '', food: [s] };
    return { empty: false, amount, food };
  }

  function cfFoodChips(food) {
    if (!food.length) return '';
    return food.map((t) => `<span>${escapeHtml(t)}</span>`).join('<em class="cf-sep" aria-hidden="true">·</em>');
  }

  // 최근 기록 하루치 재료를 한 번만 (중복 제거) — 팝업 맨 위 '최근 먹은 재료'용
  function cfDayFoods(day) {
    const seen = [];
    [day && day.morning, day && day.lunch, day && day.dinner].forEach((raw) => {
      cfMeal(raw).food.forEach((t) => { if (!seen.includes(t)) seen.push(t); });
    });
    return seen;
  }

  /* ---- v6.6 — 🗓️ 제작 D-day 갱신 (밥 10일 · 반찬 15일)
     피드에는 '다음 제작일'만 있고 '마지막 제작일'은 없다. 팝업에서 '오늘 제작 완료'를 누르면
     마지막 제작일을 오늘(KST)로 잡고 다음 제작일을 주기만큼 뒤로 다시 센다.
     이 값은 피드와 따로 localStorage 에 남겨 두어, 새로고침해도 그대로 유지된다. */

  const PREP_STORE = 'secretariat.care.prep.v1';
  const PREP_DOW = ['일', '월', '화', '수', '목', '금', '토'];

  function prepState() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(PREP_STORE) || 'null'); } catch (e) { saved = null; }
    const items = (saved && saved.items && typeof saved.items === 'object') ? saved.items : {};
    return { items };
  }

  function savePrepState(state) {
    try { localStorage.setItem(PREP_STORE, JSON.stringify({ items: (state && state.items) || {} })); } catch (e) { /* 저장소 차단 환경 */ }
    careSharedTouch(); // v7.0 — 배우자 폰과 나누는 값
  }

  // '10일 주기' → 10, '15일 주기' → 15. 주기가 없으면 이름으로 정한다 (밥 10일 · 반찬 15일)
  function prepCycleDays(p) {
    const t = String((p && (p.cycle || p.item)) || '');
    const m = t.match(/(\d+)\s*일/);
    if (m && Number(m[1]) > 0 && Number(m[1]) <= 90) return Number(m[1]);
    return /반찬/.test(String((p && p.item) || '')) ? 15 : 10;
  }

  // 피드의 '2026-12-03 (목)' → '2026-12-03'
  function prepYmd(raw) {
    const m = String(raw || '').match(/(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[1]}-${m[2]}-${m[3]}` : '';
  }

  function prepDow(ymd) {
    const no = dubokDayNo(ymd);
    return Number.isFinite(no) ? PREP_DOW[new Date(no * 86400000).getUTCDay()] : '';
  }

  function prepDdayLabel(d) {
    if (!Number.isFinite(d)) return '';
    return d > 0 ? `D-${d}` : d === 0 ? 'D-DAY' : `D+${Math.abs(d)}`;
  }

  // '이유식 밥' → '밥', '이유식 반찬' → '반찬' (배너 큰 글씨용)
  function prepShortName(name) {
    const s = String(name || '');
    if (/반찬/.test(s)) return '반찬';
    if (/밥|죽/.test(s)) return '밥';
    return s;
  }

  // 피드 값과 '오늘 제작 완료'로 다시 센 값을 견주어 실제 다음 제작일을 정한다
  function prepInfo(p) {
    const key = String((p && p.item) || '');
    const rec = (key && prepState().items[key]) || null;
    const cycleDays = prepCycleDays(p);
    const feedYmd = prepYmd(p && p.nextDate);
    const doneYmd = rec && DUBOK_DATE_RE.test(String(rec.doneAt || '')) ? String(rec.doneAt) : '';
    const doneNo = doneYmd ? dubokDayNo(doneYmd) : NaN;
    const fromDone = Number.isFinite(doneNo) ? dubokYmdFromNo(doneNo + cycleDays) : '';
    // 둘 중 더 늦은 쪽 — 피드가 늦게 갱신돼도 방금 누른 갱신이 되돌아가지 않는다
    const nextYmd = [feedYmd, fromDone].filter(Boolean).sort().pop() || '';
    const dDay = nextYmd ? dubokDayNo(nextYmd) - dubokDayNo(dubokTodayYmd()) : NaN;
    return {
      key,
      name: key,
      shortName: prepShortName(key),
      cycle: briefText(p && p.cycle, 20) || `${cycleDays}일 주기`,
      cycleDays,
      feedYmd,
      doneYmd,
      nextYmd,
      dDay,
      dDayLabel: prepDdayLabel(dDay),
      nextLong: nextYmd ? `${nextYmd} (${prepDow(nextYmd)})` : '날짜 미정',
      nextShort: nextYmd ? `${Number(nextYmd.slice(5, 7))}/${Number(nextYmd.slice(8, 10))}(${prepDow(nextYmd)})` : '날짜 미정',
      doneShort: doneYmd ? `${Number(doneYmd.slice(5, 7))}/${Number(doneYmd.slice(8, 10))}(${prepDow(doneYmd)})` : '',
      note: briefText(p && p.note, 60),
      overridden: !!doneYmd
    };
  }

  function prepSortNext(infos) {
    return infos.slice().sort((a, b) => {
      const av = Number.isFinite(a.dDay) ? a.dDay : 9999;
      const bv = Number.isFinite(b.dDay) ? b.dDay : 9999;
      return av - bv;
    });
  }

  function markPrepDone(p) {
    const info = prepInfo(p);
    if (!info.key) return info;
    const state = prepState();
    state.items[info.key] = {
      doneAt: dubokTodayYmd(),
      cycleDays: info.cycleDays,
      savedAt: new Date().toISOString()
    };
    savePrepState(state);
    return prepInfo(p);
  }

  function undoPrepDone(key) {
    const state = prepState();
    if (!state.items[key]) return false;
    delete state.items[key];
    savePrepState(state);
    return true;
  }

  /* ---- v7.0 — 🔄 부부 양방향 동기화 (careSharedState)
     사용자가 누른 '제작 완료(갱신)'와 배우자가 체크한 둘째 아이 준비물·검진은
     두 사람 폰에 그대로 나타나야 한다. 값은 늘 이 폰(localStorage)에 먼저 저장하고,
     피드 주소(Apps Script)가 있으면 시트 '시트1'!B1 에 조용히 POST 해 둔다.
     서버가 준 값을 피드(careSharedState)로 실어 보내면, 이 폰 값보다 새로울 때만 받아 쓴다. */

  let careSharedApplying = false;   // 서버 값을 받아 쓰는 중에는 다시 POST 하지 않는다
  let careSharedTimer = 0;

  function careSharedMeta() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(CARE_SHARED_STORE) || 'null'); } catch (e) { saved = null; }
    const o = (saved && typeof saved === 'object') ? saved : {};
    return {
      updatedAt: Number(o.updatedAt) || 0,
      pushedAt: typeof o.pushedAt === 'string' ? o.pushedAt : '',
      pulledAt: typeof o.pulledAt === 'string' ? o.pulledAt : '',
      confirmed: o.confirmed !== false,
      error: typeof o.error === 'string' ? o.error : ''
    };
  }

  function saveCareSharedMeta(patch) {
    const next = { ...careSharedMeta(), ...(patch || {}) };
    try { localStorage.setItem(CARE_SHARED_STORE, JSON.stringify(next)); } catch (e) { /* noop */ }
    return next;
  }

  // 지금 이 폰의 값 — 두 폰이 주고받는 모양 그대로
  function careSharedSnapshot(updatedAt) {
    const prep = prepState();
    const dubok = loadDubokState();
    const i = sleepState();
    return {
      version: 1,
      updatedAt: updatedAt || Date.now(),
      prepOverrides: (prep.items && typeof prep.items === 'object') ? prep.items : {},
      dubokState: {
        items: dubok.items.map((it) => ({ id: it.id, label: it.label, done: !!it.done })),
        checkups: dubok.checks || {},
        next: dubok.next || { name: '', date: '', memo: '' },
        // v7.4 — 수면 기록도 dubokState 안에 실어 보낸다 (Apps Script doPost 가 dubokState 를 통째로 저장하므로 재배포 불필요)
        sleep: {
          activeStart: i.activeStart || '',
          sessions: i.sessions.map((s) => ({ id: s.id, start: s.start, end: s.end }))
        },
        // v7.7 — 이유식·분유 직접 추가 기록도 같은 길로 (수정·삭제도 이 배열을 통째로 바꿔 보낸다)
        feedings: feedState().entries.map((e) => ({
          id: e.id, date: e.date, hm: e.hm, kind: e.kind, amount: e.amount, slot: e.slot, ing: e.ing
        })),
        // v7.8 — 메모 탭의 한 줄 메모·직접 적은 할일·체크 상태도 부부 동기화
        quickMemos: memoState().quickMemos.map((m) => ({ id: m.id, text: m.text, at: m.at })),
        memoTasks: memoState().tasks.map((t) => ({ id: t.id, title: t.title, tag: t.tag, note: t.note, at: t.at })),
        memoChecks: memoState().checks,
        memoRemoved: memoState().removed,
        // v7.9 — 맡겨 둔 루틴의 일시중지·삭제·되살리기 상태도 같은 길로
        routineOverrides: memoState().routineOverrides
      }
    };
  }

  // 제작 갱신·체크리스트가 바뀌면: 이 기기에 시각을 남기고 잠깐 뒤 서버로 보낸다 (연타를 한 번으로)
  function careSharedTouch() {
    if (careSharedApplying) return;
    saveCareSharedMeta({ updatedAt: Date.now() });
    window.clearTimeout(careSharedTimer);
    careSharedTimer = window.setTimeout(() => { pushCareSharedState(); }, 700);
  }

  function updateCareShareStatus() {
    const el = els.careShareStatus;
    if (!el) return;
    const meta = careSharedMeta();
    const bits = [meta.pushedAt
      ? `마지막 전송 ${formatStamp(meta.pushedAt)}${meta.confirmed ? '' : ' (확인 전)'}`
      : '아직 보낸 기록이 없어요'];
    if (meta.pulledAt) bits.push(`마지막 수신 ${formatStamp(meta.pulledAt)}`);
    el.textContent = `🔄 부부 동기화 — ${bits.join(' · ')}${meta.error ? ` · ⚠️ ${meta.error}` : ''}`;
    el.className = `field-help${meta.error ? ' err' : ' ok'}`;
  }

  async function pushCareSharedState() {
    const url = String(board.feedUrl || '').trim();
    if (feedUrlProblem(url)) return; // 피드가 없으면 이 폰에만 저장
    // v8.0 — 서버에 FEED_TOKEN 이 걸려 있으면 body 와 URL 양쪽에 실어 보낸다
    const token = String(feedToken || '').trim();
    const body = JSON.stringify({
      action: 'updateCareState',
      token,
      careSharedState: careSharedSnapshot(careSharedMeta().updatedAt)
    });
    let result = { ok: false, confirmed: false, error: '' };
    try {
      // text/plain 이면 CORS preflight 가 없다 — Apps Script doPost 가 그대로 받는다
      const res = await fetch(withFeedToken(url), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body,
        cache: 'no-store'
      });
      let data = null;
      try { data = await res.json(); } catch (e) { data = null; }
      if (data && data.ok === false && data.authRequired) result = { ok: false, confirmed: true, error: '인증 토큰이 맞지 않아요' };
      else if (data && data.ok === false) result = { ok: false, confirmed: true, error: '서버가 저장을 거부했어요' };
      else result = { ok: true, confirmed: !!data, error: '' };
    } catch (err) {
      // Apps Script 는 응답에 CORS 헤더가 없어 읽지 못하고 실패로 보일 수 있다.
      // 이때는 투명(no-cors) 전송으로 한 번 더 보내 두고, 맞았는지는 다음 동기화에서 확인한다.
      try {
        await fetch(withFeedToken(url), {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body,
          cache: 'no-store'
        });
        result = { ok: true, confirmed: false, error: '' };
      } catch (err2) {
        result = { ok: false, confirmed: false, error: (err && err.message) || '전송 실패' };
      }
    }
    saveCareSharedMeta({ pushedAt: result.ok ? new Date().toISOString() : careSharedMeta().pushedAt, confirmed: !!result.confirmed, error: result.error });
    updateCareShareStatus();
    return result;
  }

  // 서버(시트 B1)의 값 — 상대 폰이 더 최근에 고쳤으면 이 폰의 값을 바꾼다
  function normalizeSharedPrep(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).slice(0, 12).forEach((key) => {
      const it = raw[key];
      if (!it || typeof it !== 'object') return;
      const doneAt = String(it.doneAt || '');
      if (!DUBOK_DATE_RE.test(doneAt)) return;
      const name = briefText(key, 30);
      if (!name) return;
      out[name] = {
        doneAt,
        cycleDays: careInt(it.cycleDays) || prepCycleDays({ item: name }),
        savedAt: briefText(it.savedAt, 40)
      };
    });
    return out;
  }

  function normalizeSharedDubok(raw) {
    if (!raw || typeof raw !== 'object') return null;
    if (!Array.isArray(raw.items)) return null; // 목록이 없으면 둘째 아이 값을 받지 않은 것으로 본다
    const items = raw.items.map((it, i) => {
      const o = (it && typeof it === 'object') ? it : {};
      const label = briefText(o.label, 40);
      if (!label) return null;
      return { id: String(o.id || `s${i}`), label, done: !!o.done };
    }).filter(Boolean);
    const src = (raw.checkups && typeof raw.checkups === 'object') ? raw.checkups : ((raw.checks && typeof raw.checks === 'object') ? raw.checks : {});
    const checks = {};
    Object.keys(src).slice(0, 30).forEach((k) => {
      if (DUBOK_DATE_RE.test(String(src[k] || ''))) checks[k] = src[k];
    });
    const nx = (raw.next && typeof raw.next === 'object') ? raw.next : {};
    return {
      items,
      checks,
      next: {
        name: briefText(nx.name, 40),
        date: DUBOK_DATE_RE.test(nx.date || '') ? nx.date : '',
        memo: briefText(nx.memo, 80)
      },
      // v7.4 — 상대 폰이 남긴 수면 기록 (없으면 null → 이 폰 기록은 그대로 둔다)
      sleep: (raw.sleep && typeof raw.sleep === 'object') ? normalizeSleepState(raw.sleep) : null,
      // v7.7 — 상대 폰이 남긴 이유식·분유 기록 (배열이 아니면 null → 이 폰 기록은 그대로 둔다)
      feedings: Array.isArray(raw.feedings) ? normalizeFeedEntries(raw.feedings) : null,
      // v7.8 — 상대 폰이 남긴 메모 탭 값 (없으면 null → 이 폰 기록은 그대로 둔다)
      quickMemos: Array.isArray(raw.quickMemos) ? normalizeMemoQuick(raw.quickMemos) : null,
      memoTasks: Array.isArray(raw.memoTasks) ? normalizeMemoTasks(raw.memoTasks) : null,
      memoChecks: (raw.memoChecks && typeof raw.memoChecks === 'object' && !Array.isArray(raw.memoChecks)) ? normalizeMemoChecks(raw.memoChecks) : null,
      memoRemoved: (raw.memoRemoved && typeof raw.memoRemoved === 'object' && !Array.isArray(raw.memoRemoved)) ? normalizeMemoRemoved(raw.memoRemoved) : null,
      // v7.9 — 상대 폰이 남긴 루틴 상태 (없으면 null → 이 폰 상태는 그대로 둔다)
      routineOverrides: (raw.routineOverrides && typeof raw.routineOverrides === 'object' && !Array.isArray(raw.routineOverrides)) ? normalizeMemoRoutineOverrides(raw.routineOverrides) : null
    };
  }

  // v7.8 — 상대 폰이 남긴 메모(한 줄 메모·할일·체크·삭제)를 이 폰 값과 id 별 최신값 기준으로 합친다
  function mergeMemoSharedFromRemote(remote) {
    if (!remote) return false;
    const st = memoState();
    let changed = false;
    const pick = (mine, theirs) => {
      if (!Array.isArray(theirs) || !theirs.length) return mine;
      const byId = new Map(mine.map((x) => [x.id, x]));
      theirs.forEach((x) => {
        const cur = byId.get(x.id);
        if (!cur || (Date.parse(x.at) || 0) > (Date.parse(cur.at) || 0)) { byId.set(x.id, x); changed = true; }
      });
      return [...byId.values()];
    };
    st.quickMemos = pick(st.quickMemos, remote.quickMemos);
    st.tasks = pick(st.tasks, remote.memoTasks);
    if (remote.memoChecks) {
      Object.keys(remote.memoChecks).forEach((id) => {
        const r = remote.memoChecks[id];
        const mine = st.checks[id];
        if (!mine || (Date.parse(r.at) || 0) > (Date.parse(mine.at) || 0)) { st.checks[id] = r; changed = true; }
      });
    }
    if (remote.memoRemoved) {
      Object.keys(remote.memoRemoved).forEach((id) => {
        const r = Date.parse(remote.memoRemoved[id]) || 0;
        const mine = Date.parse(st.removed[id]) || 0;
        if (r > mine) { st.removed[id] = remote.memoRemoved[id]; changed = true; }
      });
    }
    // v7.9 — 루틴 상태는 루틴 id 별로 더 나중에 바뀐(at) 쪽이 이긴다
    if (remote.routineOverrides) {
      Object.keys(remote.routineOverrides).forEach((id) => {
        const r = remote.routineOverrides[id];
        const mine = st.routineOverrides[id];
        if (!mine || (Date.parse(r.at) || 0) > (Date.parse(mine.at) || 0)) { st.routineOverrides[id] = r; changed = true; }
      });
    }
    if (!changed) return false;
    const alive = (x) => (Date.parse(st.removed[x.id]) || 0) < (Date.parse(x.at) || 0);
    st.quickMemos = st.quickMemos.filter(alive);
    st.tasks = st.tasks.filter(alive);
    try { localStorage.setItem(MEMO_STORE, JSON.stringify(st)); } catch (e) { /* noop */ }
    return true;
  }

  function applyCareShared(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    const remoteAt = Number(raw.updatedAt) || 0;
    const meta = careSharedMeta();
    if (meta.updatedAt && remoteAt && remoteAt <= meta.updatedAt) return false; // 이 폰이 더 새 값
    const hasPrep = raw.prepOverrides && typeof raw.prepOverrides === 'object' && !Array.isArray(raw.prepOverrides);
    const dubok = normalizeSharedDubok(raw.dubokState);
    if (!hasPrep && !dubok) return false;
    careSharedApplying = true;
    try {
      if (hasPrep) savePrepState({ items: normalizeSharedPrep(raw.prepOverrides) });
      if (dubok) {
        saveDubokState(dubok);
        if (dubok.sleep) saveSleepState(dubok.sleep);
        if (dubok.feedings) saveFeedState({ entries: dubok.feedings });
        mergeMemoSharedFromRemote(dubok); // v7.8 — 메모 탭 값도 합친다
      }
    } finally {
      careSharedApplying = false;
    }
    saveCareSharedMeta({ updatedAt: remoteAt || Date.now(), pulledAt: new Date().toISOString(), error: '' });
    updateCareShareStatus();
    return true;
  }

  // 피드 JSON 어디에 실려 왔든(최상위 careSharedState · careDetails.sharedState) 같은 모양으로 꺼낸다
  function careSharedFromPayload(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    if (data.careSharedState && typeof data.careSharedState === 'object') return data.careSharedState;
    const cd = data.careDetails;
    if (cd && typeof cd === 'object' && cd.sharedState && typeof cd.sharedState === 'object') return cd.sharedState;
    return null;
  }

  // 서버 값을 받은 뒤 화면(배너·열려 있는 팝업)을 다시 그린다
  function refreshCareViews() {
    if (currentTab === 'office') renderKpis();
    else renderBoard();
    if (els.careModal && !els.careModal.hidden) {
      if (careModalKind === 'care_sleep') renderCareBody();
      else if (careModalKind === 'care_dubok') renderCareDubok();
      else renderCareBody();
    }
  }

  /* ---- v7.2 — 🔗 홈 화면 앱 첫 연결 배너 ----
     iOS 홈 화면 앱(Standalone)은 사파리와 localStorage 가 따로라서, 사파리에서 ?feed= 링크로 열어
     저장해 둔 주소가 앱 안에는 없다. v7.1 은 설정 버튼까지 감춰 앱 안에서 주소를 넣을 길이 없었으므로
     피드 주소가 비어 있을 때만 위쪽에 이 배너를 띄운다. 한 번 연결되면 스스로 사라진다. */
  function extractFeedUrl(raw, depth) {
    let text = String(raw || '').trim();
    if (!text) return '';
    if ((depth || 0) > 3) return text;
    // 여러 줄·공백이 섞여 붙여넣어져도 첫 토큰만 본다
    text = text.split(/\s+/)[0];
    // 'care.html?feed=<주소>' 공유 링크를 통째로 넣은 경우 안쪽 주소를 꺼낸다
    try {
      const u = new URL(text, location.href);
      const inner = u.searchParams.get('feed');
      if (inner) return extractFeedUrl(inner, (depth || 0) + 1);
    } catch (e) { /* URL 이 아닌 값은 아래에서 처리 */ }
    // 인코딩이 깨진 링크까지 잡도록 ?feed= 문자열로 한 번 더
    const m = text.match(/[?&]feed=([^&#]+)/i);
    if (m) {
      let inner = m[1];
      try { inner = decodeURIComponent(inner); } catch (e) { /* 그대로 사용 */ }
      return extractFeedUrl(inner, (depth || 0) + 1);
    }
    if (/^https?:\/\//i.test(text)) return text;
    if (/^[\w.-]+\.[a-z]{2,}\//i.test(text)) return `https://${text}`; // http:// 를 빼고 붙여넣은 경우
    return text; // 나머지는 feedUrlProblem 이 이유를 알려 준다
  }

  function setCareConnectStatus(msg, kind) {
    if (!els.careConnectStatus) return;
    els.careConnectStatus.textContent = msg;
    els.careConnectStatus.className = `care-connect-status${kind ? ` ${kind}` : ''}`;
  }

  // 육아 앱에서 피드 주소가 비어 있을 때만 배너를 보여 준다
  function updateCareConnectBanner() {
    if (!els.careConnect) return;
    const need = IS_CARE_APP && !!feedUrlProblem(String(board.feedUrl || '').trim());
    els.careConnect.hidden = !need;
  }

  function focusCareConnectBanner() {
    if (!els.careConnect) return;
    els.careConnect.hidden = false;
    try { els.careConnect.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { /* noop */ }
    if (els.careConnectInput) {
      els.careConnectInput.value = '';
      window.setTimeout(() => { try { els.careConnectInput.focus(); } catch (e) { /* noop */ } }, 120);
    }
    setCareConnectStatus('주소를 넣고 연결을 누르면 바로 최신 기록을 받아 와요.', '');
  }

  // 붙여넣은 링크·주소에서 피드 주소를 뽑아 연결한다 — 성공해야 저장하고 배너를 감춘다
  async function connectCareFeed() {
    if (!els.careConnectInput) return;
    const url = extractFeedUrl(els.careConnectInput.value);
    const problem = feedUrlProblem(url);
    if (problem) {
      setCareConnectStatus(problem, 'err');
      try { els.careConnectInput.focus(); } catch (e) { /* noop */ }
      return;
    }
    setCareConnectStatus('불러오는 중…', '');
    if (els.careConnectBtn) els.careConnectBtn.disabled = true;
    try {
      const result = await pullFeed(url);
      board.feedUrl = url;
      board.lastSync = new Date().toISOString();
      autoSyncError = '';
      saveBoard();
      refreshCareViews();
      if (els.careConnectInput) els.careConnectInput.value = '';
      setCareConnectStatus('', '');
      updateCareConnectBanner(); // 연결됨 → 배너를 스스로 감춘다
      toast(`🔗 비서실 시트를 연결했어요${result.careDays ? ` · 이유식 ${result.careDays}일` : ''}${result.added ? ` · 리포트 ${result.added}건` : ''}`);
    } catch (err) {
      const reason = (err && err.message) ? err.message : '알 수 없는 오류';
      setCareConnectStatus(`❌ 연결하지 못했어요 (${reason}). 주소가 공개 JSON인지, 받은 링크가 잘리지 않았는지 확인해 주세요.`, 'err');
    } finally {
      if (els.careConnectBtn) els.careConnectBtn.disabled = false;
    }
  }

  // 📡 육아 앱 헤더의 새로고침(동기화) — 피드를 다시 받아 최신 기록으로 맞춘다
  async function careManualSync() {
    const url = String(board.feedUrl || '').trim();
    if (feedUrlProblem(url)) {
      if (IS_CARE_APP) { focusCareConnectBanner(); return; } // 설정 버튼이 없는 육아 앱은 위 배너로
      openSettings(false);
      setFeedStatus('아직 피드 주소가 없어요. 설정에서 주소를 넣고 저장해 주세요.', 'err');
      return;
    }
    if (els.careSyncBtn) els.careSyncBtn.disabled = true;
    toast('📡 최신 기록을 확인하는 중…');
    try {
      const result = await pullFeed(url);
      board.lastSync = new Date().toISOString();
      autoSyncError = '';
      saveBoard();
      refreshCareViews();
      toast(`✅ 최신 기록으로 맞췄어요${result.careDays ? ` · 이유식 ${result.careDays}일` : ''}`);
    } catch (err) {
      toast(`❌ 동기화 실패 (${(err && err.message) || '알 수 없는 오류'})`);
    } finally {
      if (els.careSyncBtn) els.careSyncBtn.disabled = false;
    }
  }

  // 👩 배우자 폰에 보낼 링크 — 열기만 하면 피드 주소(와 토큰)가 저절로 들어간다
  function careAppLink() {
    const base = `${location.origin}${location.pathname.replace(/[^/]*$/, '')}`;
    const feed = String(board.feedUrl || '').trim();
    const token = String(feedToken || '').trim();
    const query = [feed ? `feed=${encodeURIComponent(feed)}` : '', token ? `token=${encodeURIComponent(token)}` : '']
      .filter(Boolean).join('&');
    return `${base}care.html${query ? `?${query}` : ''}`;
  }

  async function copyCareAppLink() {
    const feed = String(board.feedUrl || '').trim();
    if (feedUrlProblem(feed)) {
      setFeedStatus('배우자 앱 링크에는 저장된 피드 주소가 함께 들어가요. 먼저 주소를 넣고 "저장하기"를 눌러 주세요.', 'err');
      toast('먼저 피드 주소를 저장해 주세요');
      return;
    }
    const link = careAppLink();
    try {
      await navigator.clipboard.writeText(link);
    } catch (e) {
      legacyCopy(link);
    }
    setFeedStatus(`👩 배우자 육아 앱 링크를 복사했어요 — ${link.length > 64 ? `${link.slice(0, 61)}…` : link}`, 'ok');
    toast('👩 배우자 육아 앱 링크를 복사했어요');
  }

  // 피드를 받을 때 서버의 부부 공유 값도 함께 맞춘다
  function mergeCareSharedFromFeed(data) {
    const raw = careSharedFromPayload(data);
    const applied = raw ? applyCareShared(raw) : false;
    // 이 폰 값이 서버보다 새로우면(지난번 전송이 실패했다면) 한 번 다시 올려 둔다 — 상대 폰이 늦게나마 받도록
    const localAt = careSharedMeta().updatedAt;
    const remoteAt = raw ? (Number(raw.updatedAt) || 0) : 0;
    if (!applied && localAt && localAt > remoteAt + 5000) {
      window.clearTimeout(careSharedTimer);
      careSharedTimer = window.setTimeout(() => { pushCareSharedState(); }, 1200);
    }
    return applied;
  }

  /* ---- v6.6 — 🥣 다음 이유식 단백질 추천
     후보는 소고기·버섯·생선·닭고기 4종만. 이유식 기록(dailyFeeding)의 재료에서 찾아
     ① 소고기는 하루 한 끼 ② 같은 단백질 하루 2회는 피하고 ③ 생선은 주 2~3회까지
     ④ 남은 후보 중 최근에 가장 덜 먹은 것 하나를 고른다. */

  const PROTEIN_KINDS = ['소고기', '버섯', '생선', '닭고기'];
  const PROTEIN_PATTERNS = {
    '소고기': /소고기|한우/,
    '버섯': /버섯|느타리|표고|새송이|양송이|팽이/,
    '생선': /생선|대구|가자미|흰살생선|연어|조기|갈치|명태|멸치|고등어|삼치|참치|도미|광어|병어|숭어/,
    '닭고기': /닭|치킨/
  };
  // 규칙이 겹칠 때(최근 7일 횟수가 같은 때) 먼저 권하는 순서
  const PROTEIN_TIE_ORDER = ['닭고기', '생선', '버섯', '소고기'];

  function proteinHits(text) {
    const s = String(text == null ? '' : text);
    return PROTEIN_KINDS.filter((k) => PROTEIN_PATTERNS[k].test(s));
  }

  // dailyFeeding 의 '11/30' → '2026-11-30' (연말·연초를 넘어가는 기록도 한국 날짜로)
  function feedingYmd(raw) {
    const m = String(raw || '').replace(/\s+/g, '').match(/^(\d{1,2})\/(\d{1,2})$/);
    if (!m) return '';
    const today = dubokTodayYmd();
    let y = Number(today.slice(0, 4));
    let ymd = `${y}-${DUBOK_PAD(m[1])}-${DUBOK_PAD(m[2])}`;
    if (dubokDayNo(ymd) - dubokDayNo(today) > 1) {
      y -= 1;
      ymd = `${y}-${DUBOK_PAD(m[1])}-${DUBOK_PAD(m[2])}`;
    }
    return ymd;
  }

  // 오늘 · 최근 7일 · 전체 기록에서 단백질별로 몇 끼 먹었는지, 마지막으로 먹은 날은 언제인지
  function proteinStats(care) {
    const todayNo = dubokDayNo(dubokTodayYmd());
    const st = { today: {}, week: {}, all: {}, lastNo: {} };
    PROTEIN_KINDS.forEach((k) => { st.today[k] = 0; st.week[k] = 0; st.all[k] = 0; st.lastNo[k] = null; });
    const rows = (care && Array.isArray(care.dailyFeeding)) ? care.dailyFeeding : [];
    rows.forEach((d) => {
      const no = dubokDayNo(feedingYmd(d && d.date));
      if (!Number.isFinite(no) || no > todayNo) return;
      const slots = [d && d.morning, d && d.lunch, d && d.dinner]
        .map((v) => String(v == null ? '' : v))
        .filter((v) => v && v !== '—' && v !== '-' && v !== '–');
      const hits = new Set();
      slots.forEach((slot) => proteinHits(slot).forEach((k) => hits.add(k)));
      hits.forEach((k) => {
        st.all[k] += 1;
        if (no === todayNo) st.today[k] += 1;
        if (todayNo - no <= 6) st.week[k] += 1;
        if (st.lastNo[k] == null || no > st.lastNo[k]) st.lastNo[k] = no;
      });
    });
    return st;
  }

  function proteinRecommend(care) {
    const st = proteinStats(care);
    const todayNo = dubokDayNo(dubokTodayYmd());
    const reasons = [];
    const excluded = {};
    let pick = '';

    if (st.today['소고기'] === 0) {
      // 규칙 1 — 소고기는 하루 한 끼. 아직 안 먹은 날이면 소고기를 먼저 챙긴다
      pick = '소고기';
      reasons.push('오늘 소고기를 아직 안 먹어서 하루 한 끼 소고기를 먼저 챙겼어요.');
    } else {
      reasons.push('오늘 소고기는 이미 드셨어요.');
      // 규칙 2 — 오늘 이미 먹은 단백질은 다음 끼니에서 피한다
      PROTEIN_KINDS.forEach((k) => { if (st.today[k] > 0) excluded[k] = '오늘 먹음'; });
      // 규칙 3 — 생선은 일주일에 2~3번까지. 3회가 찼으면 이번 주는 쉬어 간다
      if (st.week['생선'] >= 3) excluded['생선'] = '이번 주 3끼';
      const pool = PROTEIN_KINDS.filter((k) => !excluded[k]);
      const rank = (k) => [
        st.week[k],
        st.all[k],
        st.lastNo[k] == null ? -1 : st.lastNo[k],
        PROTEIN_TIE_ORDER.indexOf(k)
      ];
      const sorted = (pool.length ? pool : PROTEIN_KINDS).slice().sort((a, b) => {
        const ra = rank(a);
        const rb = rank(b);
        for (let i = 0; i < ra.length; i += 1) {
          if (ra[i] !== rb[i]) return ra[i] - rb[i];
        }
        return 0;
      });
      pick = sorted[0] || '';
      if (!pool.length) reasons.push('오늘 네 가지를 다 먹어서 가장 적게 먹은 쪽으로 골랐어요.');
      if (pick) {
        const w = st.week[pick];
        const gap = st.lastNo[pick] == null ? null : todayNo - st.lastNo[pick];
        if (gap == null) reasons.push(`${pick}는 최근 7일 동안 ${w}끼, 그전 기록에도 없어서 남은 후보 중 가장 덜 먹은 쪽이에요.`);
        else if (gap === 0) reasons.push(`${pick}는 오늘 ${w}끼 먹어서 남은 후보 중 가장 적어요.`);
        else reasons.push(`${pick}는 ${gap}일 전에 먹었고 최근 7일 ${w}끼라 남은 후보 중 가장 덜 먹은 쪽이에요.`);
      }
    }

    if (excluded['생선'] === '이번 주 3끼') reasons.push('생선은 이번 주 3끼를 채워서 오늘은 쉬어 갈게요.');
    else if (excluded['생선']) reasons.push('생선은 오늘 이미 드셔서 다음 까니로는 다른 걸 골랐어요.');
    else reasons.push(`생선은 이번 주 ${st.week['생선']}끼 — 3끼까지는 괜찮아요.`);

    return { kind: pick, reasons, today: st.today, week: st.week, excluded };
  }

  function careRecommendHtml(rec) {
    if (!rec || !rec.kind) return '';
    const row = (label, map) => `<span class="cf-rec-row"><em>${label}</em>${PROTEIN_KINDS
      .map((k) => `${k} <b>${map[k] || 0}</b>`).join(' · ')}</span>`;
    return `
      <section class="cf-rec">
        <div class="cf-rec-head">
          <span class="cf-rec-k">🥣 다음 이유식 추천</span>
          <b class="cf-rec-kind">${escapeHtml(rec.kind)}</b>
        </div>
        <p class="cf-rec-why">${rec.reasons.map((t) => escapeHtml(t)).join(' ')}</p>
        <div class="cf-rec-rows">${row('오늘', rec.today)}${row('최근 7일', rec.week)}</div>
        <p class="cf-rec-rule">매 끼니 단백질 · 소고기 하루 1끼 · 생선 주 2~3회까지 · 같은 단백질 하루 2회는 피해요</p>
      </section>`;
  }

  function careFeedingHtml(c) {
    const days = c.dailyFeeding;
    if (!days.length) return '<p class="mm-empty-line">이유식·분유 기록이 아직 없어요.</p>';
    const latest = days[0];
    // v7.7 — 오늘 기록이 있으면 팝업 머리를 '오늘 합계'로 (직접 추가한 기록도 합쳐진 값)
    const todayYmd = dubokTodayYmd();
    const todayRow = days.find((d) => feedingYmd(d && d.date) === todayYmd) || null;
    const head = todayRow || latest;
    const mealPct = Math.round((head.mealTotalG / c.recommended.mealG) * 100);
    const milkPct = Math.round((head.milkMl / c.recommended.milkMl) * 100);
    const cells = (d) => {
      const mealCell = (label, raw) => {
        const v = cfMeal(raw);
        // v6.3 — 재료는 굵고 진하게, 양(150g)은 작고 연한 보조 글씨로
        const foodHtml = v.food.length
          ? `<b class="cf-cell-food">${cfFoodChips(v.food)}</b>`
          : '<b class="cf-cell-food is-none" aria-hidden="true">—</b>';
        const amtHtml = v.amount ? `<i class="cf-cell-amt">${escapeHtml(v.amount)}</i>` : '';
        return `<div class="cf-cell${v.empty ? ' is-empty' : ''}">
          <span class="cf-cell-k">${label}</span>
          ${foodHtml}${amtHtml}
        </div>`;
      };
      return `${mealCell('아침', d.morning)}${mealCell('점심', d.lunch)}${mealCell('저녁', d.dinner)}
        <div class="cf-cell is-milk${d.milkMl ? '' : ' is-empty'}">
          <span class="cf-cell-k">분유</span>
          <b class="cf-cell-milk-v">${d.milkMl ? `${d.milkMl}ml` : '—'}</b>
          <i class="cf-cell-amt">${d.milkCount ? `${d.milkCount}회` : ''}</i>
        </div>`;
    };
    const rows = days.map((d) => `
      <li class="cf-row">
        <div class="cf-row-head">
          <span class="cf-date"><b>${escapeHtml(d.date)}</b>${d.dow ? `<em>${escapeHtml(d.dow)}</em>` : ''}</span>
          <span class="cf-total">이유식 <b>${d.mealTotalG}g</b><span aria-hidden="true">·</span>분유 <b>${d.milkMl}ml</b></span>
        </div>
        <div class="cf-cells">${cells(d)}</div>
      </li>`).join('');
    return `
      <div class="mm-total-hero cf-hero">
        <span class="mm-total-label">${todayRow
          ? '🥣 오늘 합계'
          : `🥣 최근 기록 · ${escapeHtml(latest.date)}${latest.dow ? ` (${escapeHtml(latest.dow)})` : ''}`}</span>
        <strong class="mm-total-value">${head.mealTotalG}<small>g</small><span class="cf-hero-sep">·</span>${head.milkMl}<small>ml</small></strong>
        <span class="mm-total-note">${todayRow
          ? `이유식 ${head.mealTotalG}g/${c.recommended.mealG}g · 분유 ${head.milkMl}ml/${c.recommended.milkMl}ml (${mealPct}% · ${milkPct}%)`
          : `하루 권장 ${c.recommended.mealG}g · ${c.recommended.milkMl}ml 대비 이유식 ${mealPct}% · 분유 ${milkPct}%`}</span>
      </div>
      ${feedAddSectionHtml()}
      ${feedLocalListHtml()}
      ${cfDayFoodRow(cfDayFoods(latest))}
      ${careRecommendHtml(proteinRecommend(c))}
      ${careFeedingChartHtml(c)}
      <section class="cf-table">
        <div class="cf-table-head"><h3>날짜별 기록</h3><span>최근 ${days.length}일</span></div>
        <ul class="cf-rows">${rows}</ul>
      </section>
      <p class="cf-note">기준선은 하루 권장량이에요 · 이유식 ${c.recommended.mealG}g · 분유 ${c.recommended.milkMl}ml</p>
      ${carePrepBlockHtml(c)}`;
  }

  // 최근 하루 먹은 재료를 팝업 맨 위에 크게 — '무엇을 먹었나'가 먼저 보이게
  function cfDayFoodRow(food) {
    if (!food || !food.length) return '';
    return `<div class="cf-food-row">
      <span class="cf-food-row-k">🍽️ 최근 먹은 재료</span>
      <div class="cf-food-row-list">${food.map((t) => `<span class="cf-food-chip">${escapeHtml(t)}</span>`).join('')}</div>
    </div>`;
  }

  // 최근 7일 이유식(g)·분유(ml)를 두 칸 그래프로 — 각 칸에 권장량 점선을 곳는다
  function careFeedingChartHtml(c) {
    const days = c.dailyFeeding.slice(0, 7).reverse();
    const n = days.length;
    if (!n) return '';
    const W = 330, L = 18, R = 48, TOP = 20, PANEL = 64, GAP = 32, AXIS = 16;
    const H = TOP + PANEL * 2 + GAP + AXIS;
    const plotW = W - L - R;
    const slot = plotW / n;
    const barW = Math.max(6, Math.min(18, slot * 0.46));
    const mealMax = Math.max(c.recommended.mealG, ...days.map((d) => d.mealTotalG), 1) * 1.15;
    const milkMax = Math.max(c.recommended.milkMl, ...days.map((d) => d.milkMl), 1) * 1.15;
    const base1 = TOP + PANEL;
    const base2 = base1 + GAP + PANEL;
    const xAt = (i) => L + slot * i + slot / 2;
    const h1 = (v) => Math.max(0, (v / mealMax) * PANEL);
    const h2 = (v) => Math.max(0, (v / milkMax) * PANEL);
    const ref1 = base1 - h1(c.recommended.mealG);
    const ref2 = base2 - h2(c.recommended.milkMl);
    const bars = (base, hOf, key, cls) => days.map((d, i) => {
      const h = hOf(d[key]);
      const x = xAt(i) - barW / 2;
      const val = d[key] || 0;
      // 값은 막대 안쪽에 써서 권장선과 겹치지 않게 한다 (많이 작은 막대만 바깥)
      const label = !val
        ? `<text x="${xAt(i).toFixed(1)}" y="${(base - 3).toFixed(1)}" class="cf-val is-zero" text-anchor="middle">0</text>`
        : (h >= 17
          ? `<text x="${xAt(i).toFixed(1)}" y="${(base - h + 9.5).toFixed(1)}" class="cf-val is-in ${cls}" text-anchor="middle">${val}</text>`
          : `<text x="${xAt(i).toFixed(1)}" y="${(base - h - 3).toFixed(1)}" class="cf-val" text-anchor="middle">${val}</text>`);
      return `${h > 0.5 ? `<rect x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" class="cf-bar ${cls}" />` : ''}${label}`;
    }).join('');
    const labels = days.map((d, i) => `<text x="${xAt(i).toFixed(1)}" y="${(H - 4).toFixed(1)}" class="cf-axis" text-anchor="middle">${escapeHtml(d.date)}</text>`).join('');
    return `<figure class="cf-chart">
      <div class="cf-chart-legend">
        <span><i class="cf-k is-meal" aria-hidden="true"></i>이유식 g</span>
        <span><i class="cf-k is-milk" aria-hidden="true"></i>분유 ml</span>
        <span class="cf-chart-ref"><i aria-hidden="true"></i>권장선</span>
      </div>
      <svg class="cf-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="최근 ${n}일 이유식·분유 섭취량 그래프. 이유식 권장 ${c.recommended.mealG}g, 분유 권장 ${c.recommended.milkMl}ml 기준선 표시.">
        <text x="${L}" y="11" class="cf-panel-title">이유식 (g)</text>
        <line x1="${L}" y1="${base1.toFixed(1)}" x2="${W - R}" y2="${base1.toFixed(1)}" class="cf-base" />
        <line x1="${L}" y1="${ref1.toFixed(1)}" x2="${W - R}" y2="${ref1.toFixed(1)}" class="cf-ref" />
        <text x="${W - R + 4}" y="${(ref1 + 3).toFixed(1)}" class="cf-ref-label">${c.recommended.mealG}g</text>
        ${bars(base1, h1, 'mealTotalG', 'is-meal')}
        <text x="${L}" y="${(base2 - PANEL - 5).toFixed(1)}" class="cf-panel-title">분유 (ml)</text>
        <line x1="${L}" y1="${base2.toFixed(1)}" x2="${W - R}" y2="${base2.toFixed(1)}" class="cf-base" />
        <line x1="${L}" y1="${ref2.toFixed(1)}" x2="${W - R}" y2="${ref2.toFixed(1)}" class="cf-ref" />
        <text x="${W - R + 4}" y="${(ref2 + 3).toFixed(1)}" class="cf-ref-label">${c.recommended.milkMl}ml</text>
        ${bars(base2, h2, 'milkMl', 'is-milk')}
        ${labels}
      </svg>
    </figure>`;
  }

  /* ---- v7.4 — 😴 수면 팝업 (원터치 잠들었어요/일어났어요 · 오늘 요약 · 최근 기록) ---- */

  /* ---- v7.5 — '+ 수면 기록 직접 추가' (깜빡한 기록을 나중에 채운다)
     날짜(오늘/어제/직접) · 시작·종료 시각 · '아직 자고 있어요' 로 한 건을 넣는다.
     종료가 시작보다 빠르면 자정을 넘긴 수면(22:00~07:00)으로 보고 종료를 다음 날로 계산한다. */
  const SLEEP_ADD_KEEP_DAYS = 3; // SLEEP_KEEP_DAYS 와 같게 — 그보다 오래된 기록은 보관되지 않는다

  // '2026-12-01' 에서 며칠 옮긴 한국 날짜
  function kstYmdShift(ymd, days) {
    const t = Date.parse(`${ymd}T00:00:00+09:00`);
    if (!Number.isFinite(t)) return '';
    const d = new Date(t + (Number(days) || 0) * 86400000 + 9 * 3600000);
    return `${d.getUTCFullYear()}-${DUBOK_PAD(d.getUTCMonth() + 1)}-${DUBOK_PAD(d.getUTCDate())}`;
  }

  // '2026-12-01' + '22:00' → 그 한국 시각의 ISO (plusDay 면 하루 뒤)
  function sleepAddIso(ymd, hm, plusDay) {
    const t = Date.parse(`${ymd}T${hm}:00+09:00`);
    if (!Number.isFinite(t)) return '';
    return new Date(t + (plusDay ? 86400000 : 0)).toISOString();
  }

  /* ---- v7.6 — 접이식 폼 · ✏️ 수정 모드
     평소엔 '+ 수면 기록 직접 추가 ▾' 한 줄로 접혀 있고, 누르면 펼쳐진다.
     기록의 ✏️ 수정을 누르면 같은 폼이 '수정'으로 열리고 '수정 저장 / 취소' 버튼이 된다. */
  function sleepAddFormHtml() {
    const today = dubokTodayYmd();
    const min = kstYmdShift(today, -(SLEEP_ADD_KEEP_DAYS - 1));
    const ed = sleepEditId ? sleepState().sessions.find((s) => s.id === sleepEditId) : null;
    const open = !!ed || sleepAddOpen;
    const edDate = ed ? sleepKstYmd(ed.start) : today;
    const edStart = ed ? sleepHm(ed.start) : '';
    const edEnd = ed ? sleepHm(ed.end) : '';
    const head = ed ? '✏️ 수면 기록 수정' : '＋ 수면 기록 직접 추가';
    const sub = ed ? `${sleepDayLabel(ed.start)} ${edStart}~${edEnd} 고치기` : '깜빡한 기록 채우기';
    return `
      <section class="sl-add${open ? ' is-open' : ' is-closed'}${ed ? ' is-edit' : ''}">
        <button class="sl-add-toggle" type="button" data-sleep-add-toggle aria-expanded="${open ? 'true' : 'false'}">
          <span class="sl-add-toggle-k">${head}</span>
          <span class="sl-add-toggle-s">${escapeHtml(sub)}</span>
          <span class="sl-add-caret" aria-hidden="true">${open ? '▴' : '▾'}</span>
        </button>
        <div class="sl-add-body"${open ? '' : ' hidden'}>
          <div class="sl-add-days">
            <button class="sl-day${edDate === today ? ' is-on' : ''}" type="button" data-sleep-day="today">오늘</button>
            <button class="sl-day${edDate === kstYmdShift(today, -1) ? ' is-on' : ''}" type="button" data-sleep-day="yesterday">어제</button>
            <input class="sl-date" type="date" id="sleepAddDate" value="${edDate}" min="${min}" max="${today}" aria-label="수면 날짜" />
          </div>
          <div class="sl-add-times">
            <label class="sl-field"><span>시작</span><input type="time" id="sleepAddStart" value="${edStart}" aria-label="잠든 시각" /></label>
            <span class="sl-tilde" aria-hidden="true">~</span>
            <label class="sl-field"><span>종료</span><input type="time" id="sleepAddEnd" value="${edEnd}" aria-label="깬 시각" /></label>
          </div>
          ${ed ? '' : '<label class="sl-check"><input type="checkbox" id="sleepAddActive" /> <span>아직 자고 있어요</span></label>'}
          <p class="sl-add-hint" data-sleep-add-hint>종료가 시작보다 빠르면 자정을 넘긴 수면(22:00~07:00)으로 봐요.</p>
          <div class="sl-add-actions">
            <button class="btn btn-tiny sl-add-save" type="button" data-sleep-add>${ed ? '수정 저장' : '기록 추가'}</button>
            <button class="btn btn-tiny sl-add-clear" type="button" data-sleep-add-reset>${ed ? '취소' : '비우기'}</button>
          </div>
        </div>
      </section>`;
  }

  function wireCareSleepAdd() {
    const body = els.careModalBody;
    if (!body) return;
    const toggle = body.querySelector('[data-sleep-add-toggle]');
    if (toggle) toggle.addEventListener('click', () => {
      if (sleepEditId) { sleepEditId = ''; renderCareBody(); return; }
      sleepAddOpen = !sleepAddOpen;
      renderCareBody();
    });
    const dateEl = body.querySelector('#sleepAddDate');
    const startEl = body.querySelector('#sleepAddStart');
    const endEl = body.querySelector('#sleepAddEnd');
    const activeEl = body.querySelector('#sleepAddActive');
    const hintEl = body.querySelector('[data-sleep-add-hint]');
    const saveBtn = body.querySelector('[data-sleep-add]');
    const clearBtn = body.querySelector('[data-sleep-add-reset]');
    if (!dateEl || !startEl || !endEl || !saveBtn) return;
    const editing = sleepEditId ? sleepState().sessions.find((s) => s.id === sleepEditId) || null : null;

    const today = dubokTodayYmd();
    const dayBtns = Array.from(body.querySelectorAll('[data-sleep-day]'));
    const markDays = () => {
      dayBtns.forEach((b) => {
        const want = b.dataset.sleepDay === 'yesterday' ? kstYmdShift(today, -1) : today;
        b.classList.toggle('is-on', dateEl.value === want);
      });
    };
    const setHint = () => {
      if (!hintEl) return;
      hintEl.textContent = (activeEl && activeEl.checked)
        ? '잠든 시각부터 지금까지를 ‘수면 중’으로 등록해요. 깨면 ‘지금 일어났어요’를 눌러 주세요.'
        : '종료가 시작보다 빠르면 자정을 넘긴 수면(22:00~07:00)으로 봐요.';
    };

    dayBtns.forEach((b) => b.addEventListener('click', () => {
      dateEl.value = b.dataset.sleepDay === 'yesterday' ? kstYmdShift(today, -1) : today;
      markDays();
    }));
    dateEl.addEventListener('change', markDays);
    if (activeEl) activeEl.addEventListener('change', () => {
      endEl.disabled = !!activeEl.checked;
      setHint();
    });
    if (clearBtn) clearBtn.addEventListener('click', () => {
      // 수정 중 '취소' — 고치던 값을 버리고 원래 기록으로 돌아간다
      if (editing) { sleepEditId = ''; renderCareBody(); return; }
      dateEl.value = today;
      startEl.value = '';
      endEl.value = '';
      if (activeEl) activeEl.checked = false;
      endEl.disabled = false;
      markDays();
      setHint();
      startEl.focus({ preventScroll: true });
    });

    saveBtn.addEventListener('click', () => {
      const ymd = String(dateEl.value || '').trim();
      if (!CARE_EVENT_DATE_RE.test(ymd)) { toast('날짜를 골라 주세요'); return; }
      const dayNo = dubokDayNo(ymd);
      const todayNo = dubokDayNo(today);
      if (!Number.isFinite(dayNo)) { toast('날짜를 다시 확인해 주세요'); return; }
      if (dayNo > todayNo) { toast('아직 오지 않은 날짜예요'); return; }
      if (todayNo - dayNo > SLEEP_ADD_KEEP_DAYS - 1) {
        toast(`최근 ${SLEEP_ADD_KEEP_DAYS}일 기록만 보관해서 그 앞 날짜는 넣을 수 없어요`);
        return;
      }
      const start = String(startEl.value || '').slice(0, 5);
      if (!/^\d{2}:\d{2}$/.test(start)) { toast('잠든 시각을 넣어 주세요'); startEl.focus({ preventScroll: true }); return; }
      const nowMs = Date.now();
      const startIso = sleepAddIso(ymd, start, false);
      if (!startIso) { toast('시각을 다시 확인해 주세요'); return; }

      // 아직 자고 있어요 — 진행 중 수면(activeStart)으로
      if (activeEl && activeEl.checked && !editing) {
        const st = sleepState();
        if (st.activeStart) { toast('이미 수면 중인 기록이 있어요 — 먼저 ‘지금 일어났어요’로 마감해 주세요'); return; }
        if (Date.parse(startIso) > nowMs - 60000) { toast('잠든 시각이 지금보다 늦어요'); return; }
        saveSleepState({ activeStart: startIso, sessions: st.sessions });
        careSharedTouch();
        refreshSleepViews();
        toast(`😴 ${sleepHm(startIso)} 잠든 기록을 넣었어요 · 수면 중으로 표시돼요`);
        return;
      }

      const end = String(endEl.value || '').slice(0, 5);
      if (!/^\d{2}:\d{2}$/.test(end)) { toast('깬 시각을 넣어 주세요'); endEl.focus({ preventScroll: true }); return; }
      if (end === start) { toast('잠든 시각과 깬 시각이 같아요'); return; }
      const overnight = end < start; // 22:00 ~ 07:00 처럼 자정을 넘긴 수면
      const endIso = sleepAddIso(ymd, end, overnight);
      if (!endIso) { toast('시각을 다시 확인해 주세요'); return; }
      if (Date.parse(endIso) > nowMs + 60000) {
        toast('깬 시각이 아직 오지 않았어요 — ‘아직 자고 있어요’를 눌러 주세요');
        return;
      }
      if (Date.parse(endIso) - Date.parse(startIso) < 60000) { toast('수면 시간이 1분도 안 돼요'); return; }
      const st = sleepState();
      const dur = sleepDur(Date.parse(endIso) - Date.parse(startIso));

      // ✏️ 수정 — 같은 자리의 기록을 고친다 (부부 동기화에도 그대로 실린다)
      if (editing) {
        const next = st.sessions.map((s) => (s.id === editing.id ? { id: s.id, start: startIso, end: endIso } : s));
        saveSleepState({ activeStart: st.activeStart, sessions: trimSleepSessions(next) });
        careSharedTouch();
        sleepEditId = '';
        sleepAddOpen = false;
        refreshSleepViews();
        toast(`✏️ ${sleepHm(startIso)}~${sleepHm(endIso)} · ${dur}으로 고쳤어요`);
        return;
      }

      const session = { id: `m${Date.now().toString(36)}`, start: startIso, end: endIso };
      saveSleepState({ activeStart: st.activeStart, sessions: trimSleepSessions([session, ...st.sessions]) });
      careSharedTouch();
      refreshSleepViews();
      toast(`😴 ${sleepHm(startIso)}~${sleepHm(endIso)}${overnight ? '(자정 넘김)' : ''} · ${dur} 기록을 넣었어요`);
    });
  }

  function careSleepHtml() {
    const st = sleepState();
    const t = sleepToday(st);
    const b = sleepBannerText();
    const now = Date.now();
    const nightNote = t.newNightStart
      ? `<p class="sl-night-note">🌙 오늘 저녁 ${sleepHm(t.newNightStart)}에 새 밤잠이 시작됐어요 — 이 밤잠은 내일 아침에 ‘오늘 밤잠’으로 합산돼요.</p>`
      : '';
    return `
      <div class="sl-hero${t.sleeping ? ' is-sleeping' : ''}">
        <span class="sl-hero-k">${t.sleeping ? '😴 지금 수면 중' : '☀️ 지금 깨어 있어요'}</span>
        <strong class="sl-hero-v" data-live="sl-hero-v">${t.sleeping ? `수면 중 · ${escapeHtml(sleepDurHM(now - t.activeStart))}째` : escapeHtml(b.plain)}</strong>
        <span class="sl-hero-n" data-live="sl-hero-n">${escapeHtml(b.note)}</span>
      </div>
      <div class="sl-sum sl-sum-4">
        <div class="sl-sum-cell"><span>오늘 총 수면</span><b data-live="sl-total">${sleepDurHM(t.totalMs)}</b></div>
        <div class="sl-sum-cell is-night"><span>밤잠</span><b data-live="sl-night">${sleepDurHM(t.nightMs)}</b></div>
        <div class="sl-sum-cell is-day"><span>낮잠</span><b data-live="sl-day">${sleepDurHM(t.dayMs)}</b></div>
        <div class="sl-sum-cell"><span>최근 기상</span><b data-live="sl-wake">${t.lastEndMs ? sleepHm(t.lastEndMs) : '—'}</b></div>
      </div>
      ${nightNote}
      <div class="sl-actions">
        <button class="sl-btn is-sleep${t.sleeping ? ' is-on' : ' is-primary'}" type="button" data-sleep-start>😴 지금 잠들었어요</button>
        <button class="sl-btn is-wake${t.sleeping ? ' is-primary' : ' is-on'}" type="button" data-sleep-end>☀️ 지금 일어났어요</button>
      </div>
      <p class="sl-hint">${t.sleeping
        ? `${sleepHm(st.activeStart)}에 잠들었어요. 깨면 ‘지금 일어났어요’를 눌러 주세요.`
        : '잠들 때·깰 때 한 번씩만 눌러 주세요. 기록은 배우자 폰과 함께 저장돼요.'}</p>
      ${sleepAddFormHtml()}
      <section class="sl-list-wrap">
        <div class="sl-list-head"><h3>수면 기록</h3><span>최근 3일 · ${st.sessions.length + (st.activeStart ? 1 : 0)}건</span></div>
        <ul class="sl-list">${sleepRowsHtml(st, t)}</ul>
      </section>`;
  }

  function sleepRowsHtml(st, t) {
    const rows = [];
    if (st.activeStart) {
      rows.push(`
        <li class="sl-row is-active">
          <span class="sl-row-when"><b>${sleepDayLabel(st.activeStart)}</b>${sleepPhaseBadge(st.activeStart)} ${sleepHm(st.activeStart)} ~ <em>수면 중</em></span>
          <span class="sl-row-dur" data-live="sl-active-dur">${sleepDurHM(Date.now() - t.activeStart)}째</span>
          <span class="sl-row-btns" aria-hidden="true"></span>
        </li>`);
    }
    st.sessions.slice(0, 12).forEach((s) => {
      const dur = Date.parse(s.end) - Date.parse(s.start);
      rows.push(`
        <li class="sl-row">
          <span class="sl-row-when"><b>${sleepDayLabel(s.start)}</b>${sleepPhaseBadge(s.start)} ${sleepHm(s.start)} ~ ${sleepHm(s.end)}</span>
          <span class="sl-row-dur">${sleepDur(dur)}</span>
          <span class="sl-row-btns">
            <button class="sl-edit" type="button" data-sleep-edit="${escapeHtml(s.id)}" aria-label="${sleepHm(s.start)} 수면 기록 수정">✏️ 수정</button>
            <button class="sl-del" type="button" data-sleep-del="${escapeHtml(s.id)}" aria-label="${sleepHm(s.start)} 수면 기록 삭제">🗑 삭제</button>
          </span>
        </li>`);
    });
    if (!rows.length) return '<li class="sl-empty">아직 수면 기록이 없어요. 위 버튼으로 잠든 시각과 깬 시각을 남겨 주세요.</li>';
    return rows.join('');
  }

  function wireCareSleep() {
    const body = els.careModalBody;
    if (!body) return;
    wireCareSleepAdd(); // v7.5 — '+ 수면 기록 직접 추가' 폼
    const startBtn = body.querySelector('[data-sleep-start]');
    if (startBtn) startBtn.addEventListener('click', () => {
      const r = sleepStart();
      if (!r.ok) { toast('이미 수면 중이에요 — 깨면 ‘지금 일어났어요’를 눌러 주세요'); return; }
      refreshSleepViews();
      toast(`😴 잠든 시각을 기록했어요 · ${sleepHm(r.state.activeStart)}`);
    });
    const endBtn = body.querySelector('[data-sleep-end]');
    if (endBtn) endBtn.addEventListener('click', () => {
      const r = sleepEnd();
      if (!r.ok) { toast('지금은 수면 중이 아니에요'); return; }
      refreshSleepViews();
      toast(r.cancelled ? '1분이 안 돼서 기록하지 않았어요' : `☀️ 기상 기록 · ${sleepDur(Date.parse(r.session.end) - Date.parse(r.session.start))} 잤어요`);
    });
    // ✏️ 수정 — 아래 직접 추가 폼이 수정 모드로 열린다 (시작·종료·날짜를 그 자리에서 고침)
    body.querySelectorAll('[data-sleep-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sleepEditId = String(btn.dataset.sleepEdit || '');
        sleepAddOpen = true;
        renderCareBody();
        const card = els.careModal.querySelector('.modal-card');
        const target = els.careModalBody.querySelector('[data-sleep-add-toggle]');
        if (target && card) {
          const top = target.getBoundingClientRect().top - card.getBoundingClientRect().top + card.scrollTop;
          card.scrollTop = Math.max(0, top - 8);
          target.focus({ preventScroll: true });
        }
      });
    });
    // 삭제는 두 번 눌러야 지운다 (잘못 눌러 기록이 사라지지 않게)
    body.querySelectorAll('[data-sleep-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.armed !== '1') {
          btn.dataset.armed = '1';
          btn.classList.add('is-armed');
          btn.textContent = '정말? 삭제';
          window.setTimeout(() => {
            if (!btn.isConnected) return;
            btn.dataset.armed = '';
            btn.classList.remove('is-armed');
            btn.textContent = '🗑 삭제';
          }, 8000);
          return;
        }
        if (!sleepDelete(btn.dataset.sleepDel)) return;
        sleepEditId = '';
        refreshSleepViews();
        toast('🗑 수면 기록을 지웠어요');
      });
    });
  }

  function refreshSleepViews() {
    renderKpis();
    renderCareBody();
  }

  // 열려 있는 수면 팝업의 시간만 1분마다 다시 적는다 (버튼·스크롤은 그대로)
  function patchSleepPopupLive() {
    if (!els.careModal || els.careModal.hidden || careModalKind !== 'care_sleep') return;
    const body = els.careModalBody;
    if (!body) return;
    const st = sleepState();
    const t = sleepToday(st);
    const b = sleepBannerText();
    const now = Date.now();
    const set = (sel, txt) => { const el = body.querySelector(sel); if (el) el.textContent = txt; };
    set('[data-live="sl-hero-v"]', t.sleeping ? `수면 중 · ${sleepDurHM(now - t.activeStart)}째` : b.plain);
    set('[data-live="sl-hero-n"]', b.note);
    set('[data-live="sl-total"]', sleepDurHM(t.totalMs));
    set('[data-live="sl-night"]', sleepDurHM(t.nightMs));
    set('[data-live="sl-day"]', sleepDurHM(t.dayMs));
    set('[data-live="sl-wake"]', t.lastEndMs ? sleepHm(t.lastEndMs) : '—');
    set('[data-live="sl-active-dur"]', `${sleepDurHM(now - t.activeStart)}째`);
  }

  /* ---- v7.7 — 🥣 이유식·분유 기록 직접 추가 (수정·삭제 · 부부 동기화)
     저장 모양: { entries: [{ id, date: '2026-12-01', hm: '08:10', kind: 'meal'|'milk',
                              amount: 180, slot: 'morning|lunch|dinner|snack', ing: '소고기, 쌀죽' }] }
     이 폰(localStorage)에 먼저 저장하고, 피드가 있으면 careSharedState.dubokState.feedings 로
     배우자 폰과 주고받는다 (수면 기록과 같은 길 — Apps Script 재배포 불필요).
     피드 A1 의 dailyFeeding 은 '하루 합계' 모양이라 직접 추가한 기록과 날짜+시각으로 합쳐서 보여 준다. */

  const FEED_STORE = 'secretariat.care.feed.v1';
  const FEED_KEEP_DAYS = 7;    // 최근 7일치만 — 시트 B1 한 칸(SHARED_MAX_LENGTH)을 넘기지 않게
  const FEED_MAX_ROWS = 60;
  const FEED_SLOTS = ['morning', 'lunch', 'dinner', 'snack'];
  const FEED_SLOT_LABEL = { morning: '아침', lunch: '점심', dinner: '저녁', snack: '간식' };
  const FEED_ING_CHIPS = ['소고기', '닭고기', '버섯', '생선', '쌀죽'];
  const FEED_DEFAULT = { meal: 180, milk: 240 };   // 12/1부터의 통상량
  const FEED_UNIT = { meal: 'g', milk: 'ml' };
  const FEED_KIND_LABEL = { meal: '이유식', milk: '분유' };
  let feedAddOpen = false;     // '＋ 이유식·분유 직접 추가' 폼은 평소에 접혀 있다
  let feedEditId = '';         // ✏️ 수정 중인 기록 id

  // 끼니 기본값 — 지금 시각으로 (아침 05~10 · 점심 11~15 · 저녁 16~20 · 그 밖엔 간식)
  function feedSlotByNow() {
    const h = Number(sleepHm(Date.now()).slice(0, 2));
    if (!Number.isFinite(h)) return 'dinner';
    if (h >= 5 && h < 11) return 'morning';
    if (h >= 11 && h < 16) return 'lunch';
    if (h >= 16 && h < 21) return 'dinner';
    return 'snack';
  }

  function feedEntryIso(e) {
    const t = Date.parse(`${e && e.date}T${(e && e.hm) || '00:00'}:00+09:00`);
    return Number.isFinite(t) ? new Date(t).toISOString() : '';
  }

  function feedDayKey(ymd) {
    const s = String(ymd || '');
    return `${Number(s.slice(5, 7))}/${Number(s.slice(8, 10))}`;
  }

  function feedDow(ymd) {
    const m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return '';
    return DUBOK_DOW[new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))).getUTCDay()];
  }

  // '오늘' / '어제' / '11/30'
  function feedDayLabel(ymd) {
    const diff = dubokDayNo(dubokTodayYmd()) - dubokDayNo(ymd);
    if (diff === 0) return '오늘';
    if (diff === 1) return '어제';
    return feedDayKey(ymd) || '';
  }

  // '150g (미역·소고기)' → 150 — 시트 하루 합계와 겹치는 기록을 가려내는 데 쓴다
  function feedSlotAmount(raw) {
    const m = String(raw == null ? '' : raw).match(/(\d+(?:\.\d+)?)\s*g/i);
    return m ? Number(m[1]) : 0;
  }

  // localStorage·서버 값 어느 쪽이든 같은 모양으로 — 깨진 값은 버린다
  function normalizeFeedEntries(list) {
    const out = [];
    (Array.isArray(list) ? list : []).forEach((it, i) => {
      const o = (it && typeof it === 'object') ? it : {};
      const date = String(o.date || '');
      if (!CARE_EVENT_DATE_RE.test(date)) return;
      const hm = String(o.hm || '').slice(0, 5);
      if (!/^\d{2}:\d{2}$/.test(hm)) return;
      const kind = o.kind === 'milk' ? 'milk' : 'meal';
      const amount = Math.round(Number(o.amount));
      if (!Number.isFinite(amount) || amount <= 0 || amount > 2000) return;
      const slot = FEED_SLOTS.includes(o.slot) ? o.slot : 'dinner';
      out.push({
        id: String(o.id || `f${i}`).slice(0, 24),
        date, hm, kind, amount, slot,
        ing: briefText(o.ing, 80)
      });
    });
    return out;
  }

  function trimFeedEntries(list) {
    const from = dubokDayNo(kstYmdShift(dubokTodayYmd(), -(FEED_KEEP_DAYS - 1)));
    return normalizeFeedEntries(list)
      .filter((e) => dubokDayNo(e.date) >= from)
      .sort((a, b) => Date.parse(feedEntryIso(b)) - Date.parse(feedEntryIso(a)))
      .slice(0, FEED_MAX_ROWS);
  }

  function feedState() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(FEED_STORE) || 'null'); } catch (e) { saved = null; }
    return { entries: normalizeFeedEntries(saved && saved.entries) };
  }

  function saveFeedState(state) {
    const next = { entries: trimFeedEntries((state && state.entries) || []) };
    try { localStorage.setItem(FEED_STORE, JSON.stringify(next)); } catch (e) { /* 저장소 차단 환경 */ }
    careSharedTouch(); // 부부 동기화 — 배우자 폰과 나누는 값
    return next;
  }

  function feedEntryById(id) {
    return feedState().entries.find((e) => e.id === String(id)) || null;
  }

  function feedDeleteEntry(id) {
    const st = feedState();
    const rest = st.entries.filter((e) => e.id !== String(id));
    if (rest.length === st.entries.length) return false;
    saveFeedState({ entries: rest });
    return true;
  }

  /* 시트 A1 의 dailyFeeding(하루 합계) + 이 폰의 직접 추가 기록 → 화면에 보여 줄 care 값
     · 날짜+끼니의 양이 시트에 이미 있으면 그 기록은 건너뛴다 (같은 끼니를 두 번 세지 않게)
     · 분유는 시트의 '마지막 수유'(lastFeedAt)와 날짜·시각·양이 같으면 건너뛴다
     · 마지막 식사 시각은 시트 값과 이 폰 기록 중 더 최근 것을 쓴다 */
  function mergeFeedings(base, entries) {
    const src = (base && typeof base === 'object') ? base : {};
    const rec = (src.recommended && careInt(src.recommended.mealG) && careInt(src.recommended.milkMl))
      ? src.recommended
      : { mealG: 540, milkMl: 480 };
    const rows = (Array.isArray(src.dailyFeeding) ? src.dailyFeeding : []).map((r) => ({ ...r }));
    const byYmd = new Map();
    const sheetSlot = new Map();  // '날짜|끼니' → 시트에 적혔던 양 — 같은 끼니를 두 번 세지 않는 기준
    rows.forEach((r) => {
      const y = feedingYmd(r && r.date);
      if (!y) return;
      byYmd.set(y, r);
      FEED_SLOTS.forEach((s) => sheetSlot.set(`${y}|${s}`, feedSlotAmount(r[s])));
    });
    const slotAcc = new Map();    // 이 폰 기록을 합치는 자리 (양 합계 · 재료 모음)
    const lastBase = feedStampInfo(src.lastFeedAt);
    let lastMs = src.lastFeedAt ? Date.parse(String(src.lastFeedAt)) : NaN;
    let lastEntry = null;
    let counted = 0;
    (Array.isArray(entries) ? entries : []).forEach((e) => {
      if (!feedEntryIso(e)) return;
      const slot = FEED_SLOTS.includes(e.slot) ? e.slot : 'dinner';
      const existing = byYmd.get(e.date) || null;
      const accKey = `${e.date}|${slot}`;
      if (e.kind === 'meal') {
        // 시트 하루 합계에 같은 끼니·같은 양이 이미 있으면 그 기록으로 보고 건넌다
        if (sheetSlot.get(accKey) === e.amount) return;
      } else if (lastBase && lastBase.ymd === e.date
        && `${DUBOK_PAD(lastBase.hh)}:${DUBOK_PAD(lastBase.mi)}` === e.hm
        && careInt(src.lastFeedMilkMl) === e.amount) return;
      let row = existing;
      if (!row) {
        row = {
          date: feedDayKey(e.date), dow: feedDow(e.date),
          morning: '—', lunch: '—', dinner: '—', mealTotalG: 0, milkMl: 0, milkCount: 0
        };
        byYmd.set(e.date, row);
        rows.push(row);
      }
      if (e.kind === 'meal') {
        // 같은 끼니에 여러 번 적으면 양은 더하고 재료는 모아서 한 칸으로 ('360g (소고기·미역·무·쌀죽)')
        let acc = slotAcc.get(accKey);
        if (!acc) {
          acc = { g: sheetSlot.get(accKey) || 0, food: cfMeal(row[slot]).food.slice() };
          slotAcc.set(accKey, acc);
        }
        acc.g += e.amount;
        String(e.ing || '').split(/[·,/]/).map((s) => s.trim()).filter(Boolean)
          .forEach((t) => { if (!acc.food.includes(t)) acc.food.push(t); });
        row[slot] = `${acc.g}g${acc.food.length ? ` (${acc.food.join('·')})` : ''}`;
        row.mealTotalG = careInt(row.mealTotalG) + e.amount;
      } else {
        row.milkMl = careInt(row.milkMl) + e.amount;
        row.milkCount = careInt(row.milkCount) + 1;
      }
      counted += 1;
      const ms = Date.parse(feedEntryIso(e));
      if (!Number.isFinite(lastMs) || ms > lastMs) { lastMs = ms; lastEntry = e; }
    });
    rows.sort((a, b) => (dubokDayNo(feedingYmd(b && b.date)) || 0) - (dubokDayNo(feedingYmd(a && a.date)) || 0));
    const out = {
      ...src,
      recommended: rec,
      dailyFeeding: rows,
      prepSchedule: Array.isArray(src.prepSchedule) ? src.prepSchedule : [],
      upcomingCareEvents: Array.isArray(src.upcomingCareEvents) ? src.upcomingCareEvents : [],
      growth: src.growth || null,
      dubok: src.dubok || null,
      localFeedCount: counted
    };
    if (lastEntry) {
      out.lastFeedAt = `${lastEntry.date}T${lastEntry.hm}:00+09:00`;
      out.lastFeedMealG = lastEntry.kind === 'meal' ? lastEntry.amount : 0;
      out.lastFeedMilkMl = lastEntry.kind === 'milk' ? lastEntry.amount : 0;
      out.lastFeedLabel = `${FEED_KIND_LABEL[lastEntry.kind]} ${lastEntry.amount}${FEED_UNIT[lastEntry.kind]}`;
    }
    return out;
  }

  // 배너·팝업·인라인 표가 모두 이 값을 본다 (피드 A1 + 이 폰 기록)
  function careView() {
    const entries = feedState().entries;
    if (!entries.length) return board.care || null;
    return mergeFeedings(board.care, entries);
  }

  function feedAddSectionHtml() {
    const today = dubokTodayYmd();
    const min = kstYmdShift(today, -(FEED_KEEP_DAYS - 1));
    const ed = feedEditId ? feedEntryById(feedEditId) : null;
    const open = !!ed || feedAddOpen;
    const kind = ed ? ed.kind : 'meal';   // 기본은 늘 이유식 180g
    const slot = ed ? ed.slot : feedSlotByNow();
    const date = ed ? ed.date : today;
    const hm = ed ? ed.hm : sleepHm(Date.now());
    const amount = ed ? ed.amount : FEED_DEFAULT[kind];
    const ingParts = (ed ? String(ed.ing || '') : '').split(/[·,/]/).map((s) => s.trim()).filter(Boolean);
    const chipsOn = ingParts.filter((t) => FEED_ING_CHIPS.includes(t));
    const custom = ingParts.filter((t) => !FEED_ING_CHIPS.includes(t)).join(', ');
    const head = ed ? '✏️ 이유식·분유 기록 수정' : '＋ 이유식·분유 직접 추가';
    const sub = ed
      ? `${FEED_KIND_LABEL[kind]} ${amount}${FEED_UNIT[kind]} · ${hm} 고치기`
      : '방금 먹은·깜빡한 기록 남기기';
    return `
      <section class="sl-add cf-add${open ? ' is-open' : ' is-closed'}${ed ? ' is-edit' : ''}">
        <button class="sl-add-toggle" type="button" data-feed-add-toggle aria-expanded="${open ? 'true' : 'false'}">
          <span class="sl-add-toggle-k">${head}</span>
          <span class="sl-add-toggle-s">${escapeHtml(sub)}</span>
          <span class="sl-add-caret" aria-hidden="true">${open ? '▴' : '▾'}</span>
        </button>
        <div class="sl-add-body"${open ? '' : ' hidden'}>
          <div class="sl-add-days">
            <button class="sl-day${date === today ? ' is-on' : ''}" type="button" data-feed-day="today">오늘</button>
            <button class="sl-day${date === kstYmdShift(today, -1) ? ' is-on' : ''}" type="button" data-feed-day="yesterday">어제</button>
            <input class="sl-date" type="date" id="feedAddDate" value="${date}" min="${min}" max="${today}" aria-label="식사 날짜" />
          </div>
          <div class="cf-kind">
            <button class="sl-day sl-day-wide${kind === 'meal' ? ' is-on' : ''}" type="button" data-feed-kind="meal">🥣 이유식</button>
            <button class="sl-day sl-day-wide${kind === 'milk' ? ' is-on' : ''}" type="button" data-feed-kind="milk">🍼 분유</button>
          </div>
          <div class="cf-add-row">
            <label class="sl-field"><span>시각</span><input type="time" id="feedAddTime" value="${hm}" aria-label="식사 시각" /></label>
            <label class="sl-field"><span>양 (<i data-feed-unit>${FEED_UNIT[kind]}</i>)</span><input type="number" id="feedAddAmount" inputmode="numeric" min="1" max="2000" step="10" value="${amount}" aria-label="먹은 양" /></label>
          </div>
          <div class="cf-slot" data-feed-meal-only${kind === 'meal' ? '' : ' hidden'}>
            ${FEED_SLOTS.map((s) => `<button class="sl-day${slot === s ? ' is-on' : ''}" type="button" data-feed-slot="${s}">${FEED_SLOT_LABEL[s]}</button>`).join('')}
          </div>
          <div class="cf-ing" data-feed-meal-only${kind === 'meal' ? '' : ' hidden'}>
            <span class="cf-ing-k">재료</span>
            ${FEED_ING_CHIPS.map((t) => `<button class="cf-ing-chip${chipsOn.includes(t) ? ' is-on' : ''}" type="button" data-feed-ing="${t}">${t}</button>`).join('')}
            <input class="cf-ing-input" type="text" id="feedAddIng" value="${escapeHtml(custom)}" placeholder="직접 입력 (미역, 무)" aria-label="재료 직접 입력" />
          </div>
          <p class="sl-add-hint" data-feed-add-hint>저장하면 이 폰에 먼저 남고, 배우자 폰과도 함께 맞춰져요.</p>
          <div class="sl-add-actions">
            <button class="btn btn-tiny sl-add-save" type="button" data-feed-save>${ed ? '수정 저장' : '기록 저장'}</button>
            <button class="btn btn-tiny sl-add-clear" type="button" data-feed-reset>${ed ? '취소' : '비우기'}</button>
          </div>
        </div>
      </section>`;
  }

  // 직접 추가한 기록 목록 (최근 7일) — ✏️ 수정 · 🗑 삭제(두 번 눌러 확정)
  function feedLocalListHtml() {
    const st = feedState();
    if (!st.entries.length) return '';
    const rows = st.entries.slice(0, 12).map((e) => {
      const unit = FEED_UNIT[e.kind];
      const ing = e.kind === 'meal' && e.ing ? ` · ${escapeHtml(e.ing)}` : '';
      const slot = e.kind === 'meal' ? ` · ${FEED_SLOT_LABEL[e.slot] || ''}` : '';
      return `
        <li class="sl-row">
          <span class="sl-row-when"><b>${feedDayLabel(e.date)}</b><i class="sl-phase ${e.kind === 'meal' ? 'is-day' : 'is-night'}">${FEED_KIND_LABEL[e.kind]}</i> ${e.hm}${slot}</span>
          <span class="sl-row-dur cf-local-dur">${e.amount}${unit}${ing}</span>
          <span class="sl-row-btns">
            <button class="sl-edit" type="button" data-feed-edit="${escapeHtml(e.id)}" aria-label="${e.hm} 기록 수정">✏️ 수정</button>
            <button class="sl-del" type="button" data-feed-del="${escapeHtml(e.id)}" aria-label="${e.hm} 기록 삭제">🗑 삭제</button>
          </span>
        </li>`;
    }).join('');
    return `
      <section class="sl-list-wrap cf-local">
        <div class="sl-list-head"><h3>✍️ 직접 추가한 기록</h3><span>최근 ${FEED_KEEP_DAYS}일 · ${st.entries.length}건</span></div>
        <ul class="sl-list">${rows}</ul>
      </section>`;
  }

  function refreshFeedViews() {
    renderKpis();
    renderCareBody();
    renderCareInline();
  }

  function wireCareFeed() {
    const body = els.careModalBody;
    if (!body) return;
    const toggle = body.querySelector('[data-feed-add-toggle]');
    if (toggle) toggle.addEventListener('click', () => {
      if (feedEditId) { feedEditId = ''; renderCareBody(); return; }
      feedAddOpen = !feedAddOpen;
      renderCareBody();
    });

    // ✏️ 수정 — 같은 폼이 수정 모드로 열린다
    body.querySelectorAll('[data-feed-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        feedEditId = String(btn.dataset.feedEdit || '');
        feedAddOpen = true;
        renderCareBody();
        const card = els.careModal.querySelector('.modal-card');
        const target = els.careModalBody.querySelector('[data-feed-add-toggle]');
        if (target && card) {
          const top = target.getBoundingClientRect().top - card.getBoundingClientRect().top + card.scrollTop;
          card.scrollTop = Math.max(0, top - 8);
          target.focus({ preventScroll: true });
        }
      });
    });

    // 삭제는 두 번 눌러야 지운다 (잘못 눌러 기록이 사라지지 않게)
    body.querySelectorAll('[data-feed-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.armed !== '1') {
          btn.dataset.armed = '1';
          btn.classList.add('is-armed');
          btn.textContent = '정말? 삭제';
          window.setTimeout(() => {
            if (!btn.isConnected) return;
            btn.dataset.armed = '';
            btn.classList.remove('is-armed');
            btn.textContent = '🗑 삭제';
          }, 8000);
          return;
        }
        const id = String(btn.dataset.feedDel || '');
        if (!feedDeleteEntry(id)) return;
        if (feedEditId === id) { feedEditId = ''; feedAddOpen = false; }
        refreshFeedViews();
        toast('🗑 이유식·분유 기록을 지웠어요');
      });
    });

    // 폼이 접혀 있으면 여기까지 (입력칸·저장 버튼이 없다)
    const dateEl = body.querySelector('#feedAddDate');
    const hmEl = body.querySelector('#feedAddTime');
    const amtEl = body.querySelector('#feedAddAmount');
    const ingEl = body.querySelector('#feedAddIng');
    const unitEl = body.querySelector('[data-feed-unit]');
    const hintEl = body.querySelector('[data-feed-add-hint]');
    const saveBtn = body.querySelector('[data-feed-save]');
    const resetBtn = body.querySelector('[data-feed-reset]');
    if (!dateEl || !hmEl || !amtEl || !saveBtn) return;
    const editing = feedEditId ? feedEntryById(feedEditId) : null;
    const today = dubokTodayYmd();
    const dayBtns = Array.from(body.querySelectorAll('[data-feed-day]'));
    const kindBtns = Array.from(body.querySelectorAll('[data-feed-kind]'));
    const slotBtns = Array.from(body.querySelectorAll('[data-feed-slot]'));
    const ingBtns = Array.from(body.querySelectorAll('[data-feed-ing]'));
    const mealOnly = Array.from(body.querySelectorAll('[data-feed-meal-only]'));
    const pickKind = () => {
      const on = kindBtns.find((b) => b.classList.contains('is-on'));
      return on ? String(on.dataset.feedKind || 'meal') : 'meal';
    };
    const applyKind = () => {
      const kind = pickKind();
      if (unitEl) unitEl.textContent = FEED_UNIT[kind];
      mealOnly.forEach((el) => { el.hidden = kind !== 'meal'; });
      if (hintEl) hintEl.textContent = kind === 'meal'
        ? '재료 칩을 눌러 담으면 다음 이유식 추천에도 반영돼요. 저장하면 이 폰에 먼저 남고 배우자 폰과도 맞춰져요.'
        : '분유는 240ml가 기본이에요 — 실제 먹은 양으로 고쳐 주세요. 저장하면 부부 폰에 함께 맞춰져요.';
    };
    const markDays = () => dayBtns.forEach((b) => {
      const want = b.dataset.feedDay === 'yesterday' ? kstYmdShift(today, -1) : today;
      b.classList.toggle('is-on', dateEl.value === want);
    });

    kindBtns.forEach((b) => b.addEventListener('click', () => {
      kindBtns.forEach((x) => x.classList.toggle('is-on', x === b));
      applyKind();
      amtEl.value = String(FEED_DEFAULT[pickKind()]);  // 구분을 바꾸면 기본 양으로 채운다
    }));
    slotBtns.forEach((b) => b.addEventListener('click', () => {
      slotBtns.forEach((x) => x.classList.toggle('is-on', x === b));
    }));
    dayBtns.forEach((b) => b.addEventListener('click', () => {
      dateEl.value = b.dataset.feedDay === 'yesterday' ? kstYmdShift(today, -1) : today;
      markDays();
    }));
    dateEl.addEventListener('change', markDays);
    ingBtns.forEach((b) => b.addEventListener('click', () => b.classList.toggle('is-on')));

    if (resetBtn) resetBtn.addEventListener('click', () => {
      if (editing) { feedEditId = ''; feedAddOpen = false; renderCareBody(); return; }
      dateEl.value = today;
      hmEl.value = sleepHm(Date.now());
      amtEl.value = String(FEED_DEFAULT[pickKind()]);
      if (ingEl) ingEl.value = '';
      ingBtns.forEach((b) => b.classList.remove('is-on'));
      markDays();
      hmEl.focus({ preventScroll: true });
    });

    saveBtn.addEventListener('click', () => {
      const ymd = String(dateEl.value || '').trim();
      if (!CARE_EVENT_DATE_RE.test(ymd)) { toast('날짜를 골라 주세요'); return; }
      const dayNo = dubokDayNo(ymd);
      const todayNo = dubokDayNo(today);
      if (!Number.isFinite(dayNo)) { toast('날짜를 다시 확인해 주세요'); return; }
      if (dayNo > todayNo) { toast('아직 오지 않은 날짜예요'); return; }
      if (todayNo - dayNo > FEED_KEEP_DAYS - 1) {
        toast(`최근 ${FEED_KEEP_DAYS}일 기록만 보관해서 그 앞 날짜는 넣을 수 없어요`);
        return;
      }
      const hm = String(hmEl.value || '').slice(0, 5);
      if (!/^\d{2}:\d{2}$/.test(hm)) { toast('시각을 넣어 주세요'); hmEl.focus({ preventScroll: true }); return; }
      const amount = Math.round(Number(amtEl.value));
      if (!Number.isFinite(amount) || amount <= 0 || amount > 2000) {
        toast('먹은 양을 숫자로 넣어 주세요'); amtEl.focus({ preventScroll: true }); return;
      }
      const kind = pickKind();
      const slotOn = slotBtns.find((b) => b.classList.contains('is-on'));
      const slot = slotOn ? String(slotOn.dataset.feedSlot || 'dinner') : 'dinner';
      const picked = ingBtns.filter((b) => b.classList.contains('is-on')).map((b) => String(b.dataset.feedIng || ''));
      const extra = ingEl ? String(ingEl.value || '') : '';
      const parts = [];
      picked.concat(extra.split(/[·,/]/).map((s) => s.trim())).forEach((t) => {
        if (t && !parts.includes(t)) parts.push(t);
      });
      const ing = kind === 'meal' ? parts.join(', ') : '';
      const st = feedState();
      const dupe = st.entries.find((e) => e.id !== (editing ? editing.id : '')
        && e.date === ymd && e.hm === hm && e.kind === kind);
      if (dupe) { toast('같은 시각에 같은 기록이 있어요 — 양만 다르면 그 기록을 ✏️ 수정해 주세요'); return; }
      const entry = {
        id: editing ? editing.id : `f${Date.now().toString(36)}`,
        date: ymd, hm, kind, amount, slot, ing
      };
      const next = editing
        ? st.entries.map((e) => (e.id === entry.id ? entry : e))
        : [entry, ...st.entries];
      saveFeedState({ entries: next });
      feedEditId = '';
      feedAddOpen = false;
      refreshFeedViews();
      toast(editing
        ? `✏️ ${FEED_KIND_LABEL[kind]} ${amount}${FEED_UNIT[kind]} 기록을 고쳤어요`
        : `${kind === 'meal' ? '🥣' : '🍼'} ${feedDayLabel(ymd)} ${hm} ${FEED_KIND_LABEL[kind]} ${amount}${FEED_UNIT[kind]} 기록을 넣었어요`);
    });
  }

  function carePrepCardsHtml(c) {
    const list = c.prepSchedule;
    if (!list.length) return '<p class="mm-empty-line">제작 일정이 아직 없어요.</p>';
    const infos = list.map(prepInfo);
    const cards = infos.map((p) => `
      <li class="cp-card${p.overridden ? ' is-done' : ''}">
        <div class="cp-card-head">
          <b class="cp-name">${escapeHtml(p.name)}</b>
          ${p.cycle ? `<span class="cp-badge">${escapeHtml(p.cycle)}</span>` : ''}
        </div>
        <p class="cp-next"><span>${escapeHtml(p.nextLong)}</span>${p.dDayLabel ? `<strong>${escapeHtml(p.dDayLabel)}</strong>` : ''}</p>
        ${p.overridden ? `<p class="cp-done">마지막 제작 ${escapeHtml(p.doneShort)} · 오늘로 갱신됨</p>` : ''}
        ${p.note ? `<p class="cp-note">${escapeHtml(p.note)}</p>` : ''}
        <div class="cp-actions">
          <button class="btn btn-tiny cp-refresh" type="button" data-prep-done="${escapeHtml(p.key)}">오늘 제작 완료(갱신)</button>
          ${p.overridden ? `<button class="cp-undo" type="button" data-prep-undo="${escapeHtml(p.key)}">되돌리기</button>` : ''}
        </div>
      </li>`).join('');
    return `<ul class="cp-cards">${cards}</ul>`;
  }

  function carePrepHtml(c) {
    const list = c.prepSchedule;
    if (!list.length) return '<p class="mm-empty-line">제작 일정이 아직 없어요.</p>';
    const infos = list.map(prepInfo);
    const next = prepSortNext(infos)[0];
    return `
      <div class="mm-total-hero cp-hero">
        <span class="mm-total-label">🗓️ 다음 제작 · ${escapeHtml(next.name)}</span>
        <strong class="mm-total-value">${escapeHtml(next.dDayLabel || '—')}</strong>
        <span class="mm-total-note">${escapeHtml([next.nextLong, next.cycle, next.note].filter(Boolean).join(' · ') || '제작 일정을 준비해요')}</span>
      </div>
      ${carePrepCardsHtml(c)}
      <p class="cf-note">‘오늘 제작 완료’를 누르면 마지막 제작일을 오늘로 잡고 다음 제작일을 ${infos.map((p) => `${p.shortName} ${p.cycleDays}일`).join(' · ')} 뒤로 다시 계산해요. 이 폰에 먼저 저장되고, 피드가 연결돼 있으면 배우자 폰에도 함께 반영돼요.</p>`;
  }

  // v7.4 — 이유식 팝업 아래에 제작 D-day 를 함께 (배너 자리를 수면에 내주고 기능은 그대로)
  function carePrepBlockHtml(c) {
    if (!c || !Array.isArray(c.prepSchedule) || !c.prepSchedule.length) return '';
    const next = prepSortNext(c.prepSchedule.map(prepInfo))[0];
    return `
      <section class="cf-prep">
        <div class="cf-prep-head">
          <h3>🗓️ 이유식 제작 D-day</h3>
          <span>${next ? `다음 ${escapeHtml(next.shortName)} ${escapeHtml(next.dDayLabel)}` : ''}</span>
        </div>
        ${carePrepCardsHtml(c)}
      </section>`;
  }

  // 육아 팝업을 지금 종류 그대로 다시 그린다 (스크롤은 지키고, 버튼 연결도 새로)
  function renderCareBody() {
    if (!els.careModalBody) return;
    const kind = careModalKind;
    if (!kind) return;
    const card = els.careModal.querySelector('.modal-card');
    const keep = card ? card.scrollTop : 0;
    const data = careView();
    if (kind === 'care_sleep') {
      els.careModalBody.innerHTML = careSleepHtml();
      wireCareSleep();
    } else if (kind === 'care_dubok') {
      renderCareDubok();
      return;
    } else if (!data) {
      els.careModalBody.innerHTML = careEmptyHtml();
    } else {
      els.careModalBody.innerHTML = `<p class="mm-lead">${escapeHtml(data.asOf || '최근 기준')}</p>${kind === 'care_feeding'
        ? careFeedingHtml(data)
        : kind === 'care_prep' ? carePrepHtml(data) : careGrowthHtml(data.growth)}`;
      if (kind === 'care_feeding') wireCareFeed();
      wireCarePrep();
    }
    if (card) card.scrollTop = keep;
  }

  function renderCarePrep() {
    careModalKind = 'care_prep';
    renderCareBody();
  }

  function wireCarePrep() {
    const body = els.careModalBody;
    if (!body) return;
    const findByKey = (key) => ((board.care && board.care.prepSchedule) || []).find((p) => String(p.item) === key) || null;
    body.querySelectorAll('[data-prep-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = findByKey(btn.dataset.prepDone);
        if (!raw) return;
        const info = markPrepDone(raw);
        renderCareBody();
        renderKpis();
        toast(`🗓️ ${info.shortName} 제작 완료 · 다음 ${info.nextShort} (${info.dDayLabel})`);
        const again = els.careModalBody
          ? Array.from(els.careModalBody.querySelectorAll('[data-prep-done]')).find((b) => b.dataset.prepDone === info.key)
          : null;
        if (again) again.focus({ preventScroll: true });
      });
    });
    body.querySelectorAll('[data-prep-undo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.prepUndo;
        if (!undoPrepDone(key)) return;
        renderCareBody();
        renderKpis();
        toast(`↩️ ${prepShortName(key)} 갱신을 되돌렸어요`);
        const again = els.careModalBody
          ? Array.from(els.careModalBody.querySelectorAll('[data-prep-done]')).find((b) => b.dataset.prepDone === key)
          : null;
        if (again) again.focus({ preventScroll: true });
      });
    });
  }

  // '75.0 cm (상위 97%+)' → 숫자와 설명을 나눈다
  function cgMeasure(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s) return { big: '—', note: '' };
    const m = s.match(/^([\d.]+\s*(?:kg|cm|㎝|g))/i);
    if (!m) return { big: s, note: '' };
    let note = s.slice(m[1].length).trim().replace(/^[·,\s]+/, '');
    if (note.startsWith('(') && note.endsWith(')')) note = note.slice(1, -1).trim();
    return { big: m[1], note };
  }

  function careGrowthHtml(g) {
    const chkHtml = baby1CheckupHtml();
    if (!g) return `<p class="mm-empty-line">성장 기록이 아직 없어요.</p>${chkHtml}`;
    const h = cgMeasure(g.height);
    const w = cgMeasure(g.weight);
    const days = baby1DaysOld();
    const age = baby1AgeLabel(days);
    const meds = String(g.meds || '').split(/[·,]/).map((s) => s.trim()).filter(Boolean);
    return `
      <div class="mm-total-hero cg-hero">
        <span class="mm-total-label">📏 생후 ${days || g.daysOld || '—'}일${age ? ` · ${escapeHtml(age)}` : (g.ageLabel ? ` · ${escapeHtml(g.ageLabel)}` : '')}</span>
        <strong class="mm-total-value">${escapeHtml(h.big)}<small> · ${escapeHtml(w.big)}</small></strong>
        <span class="mm-total-note">키 기준 상위권 성장 · 기록 시점마다 피드에서 갱신돼요</span>
      </div>
      <div class="cg-stats">
        <div class="cg-stat"><span>키</span><b>${escapeHtml(h.big)}</b>${h.note ? `<em>${escapeHtml(h.note)}</em>` : ''}</div>
        <div class="cg-stat"><span>체중</span><b>${escapeHtml(w.big)}</b>${w.note ? `<em>${escapeHtml(w.note)}</em>` : ''}</div>
      </div>
      ${chkHtml}
      ${meds.length ? `<section class="cg-block">
        <h3>복용 약 · 영양제</h3>
        <ul class="cg-chips">${meds.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
      </section>` : ''}
      ${g.tips ? `<section class="cg-block">
        <h3>추천 보충 식재료</h3>
        <p class="cg-tip">${escapeHtml(g.tips)}</p>
      </section>` : ''}`;
  }

  /* ---- 일정 상세 (다가오는 일정 · 여행 목록→상세 · 이번 주 근무) ---- */

  const SCHEDULE_TAGS = ['근무', '가족', '공무', '여행', '약속'];
  const SCHEDULE_TAG_TONES = { '근무': 'peach', '가족': 'pink', '공무': 'sky', '여행': 'mint', '약속': 'lav', '기타': 'lav' };
  const tripTone = (status) => (/확정/.test(status) ? 'mint' : (/조정|보류|변경|취소/.test(status) ? 'peach' : 'lav'));
  const DUTY_TONES = { '일근': 'mint', '비번': 'lav', '당직': 'peach' };

  function normalizeScheduleDetails(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const upcoming = (Array.isArray(raw.upcoming) ? raw.upcoming : []).slice(0, 30).map((u) => {
      const item = (u && typeof u === 'object') ? u : {};
      const title = briefText(item.title, 60);
      if (!title) return null;
      const tag = SCHEDULE_TAGS.includes(item.tag) ? item.tag : '기타';
      return { date: briefText(item.date, 24), time: briefText(item.time, 26), title, tag };
    }).filter(Boolean);
    const trips = (Array.isArray(raw.trips) ? raw.trips : []).slice(0, 10).map((t, i) => {
      const item = (t && typeof t === 'object') ? t : {};
      const title = briefText(item.title, 50);
      if (!title) return null;
      const id = (typeof item.id === 'string' && /^[\w-]{1,40}$/.test(item.id)) ? item.id : `trip-${i + 1}`;
      return {
        id,
        title,
        period: briefText(item.period, 60),
        status: briefText(item.status, 16),
        companions: briefText(item.companions, 40),
        budget: briefText(item.budget, 60),
        summary: briefText(item.summary, 140),
        items: (Array.isArray(item.items) ? item.items : []).slice(0, 8).map((c) => {
          const it = (c && typeof c === 'object') ? c : {};
          return { label: briefText(it.label, 24), detail: briefText(it.detail, 120), cost: briefText(it.cost, 40) };
        }).filter((c) => c.label || c.detail),
        schedule: laneLines(item.schedule, 110).slice(0, 10)
      };
    }).filter(Boolean);
    const weeklyDuty = (Array.isArray(raw.weeklyDuty) ? raw.weeklyDuty : []).slice(0, 7).map((d) => {
      const item = (d && typeof d === 'object') ? d : {};
      const day = briefText(item.day, 20);
      if (!day) return null;
      return { day, type: briefText(item.type, 16), note: briefText(item.note, 70) };
    }).filter(Boolean);
    if (!upcoming.length && !trips.length && !weeklyDuty.length) return null;
    return { asOf: briefText(raw.updatedAt || raw.asOf, 30), upcoming, trips, weeklyDuty };
  }

  const SCHEDULE_KIND_META = {
    schedule_upcoming: { icon: '📆', title: '다가오는 일정' },
    schedule_trips: { icon: '✈️', title: '여행' },
    schedule_duty: { icon: '🗓️', title: '이번 주 근무' }
  };

  let lastScheduleTrigger = null;
  // 여행 목록 → 상세로 들어간 상태를 기억한다 (닫으면 처음부터)
  let scheduleView = { kind: 'schedule_upcoming', tripId: null };

  function openScheduleModal(kind, trigger) {
    if (!els.scheduleModal) return;
    const key = isSchedulePopup(kind) ? kind : 'schedule_upcoming';
    if (els.moneyModal && !els.moneyModal.hidden) closeMoneyModal();
    if (els.investModal && !els.investModal.hidden) closeInvestModal();
    if (els.earnModal && !els.earnModal.hidden) closeEarnModal();
    if (els.briefModal && !els.briefModal.hidden) closeBriefModal();
    if (els.careModal && !els.careModal.hidden) closeCareModal();
    scheduleView = { kind: key, tripId: null };
    lastScheduleTrigger = trigger || null;
    els.scheduleModal.hidden = false;
    renderScheduleModal();
    pushPopupLayer('schedule', closeScheduleModal);
    if (els.scheduleModalClose) els.scheduleModalClose.focus({ preventScroll: true });
  }

  function closeScheduleModal() {
    if (!els.scheduleModal) return;
    els.scheduleModal.hidden = true;
    releasePopupLayer('schedule'); // 여행 상세까지 함께 걷어낸다
    els.scheduleModalBody.innerHTML = '';
    scheduleView = { kind: 'schedule_upcoming', tripId: null };
    const back = lastScheduleTrigger;
    lastScheduleTrigger = null;
    if (back && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
  }

  function renderScheduleModal() {
    if (!els.scheduleModal) return;
    const data = board.schedule;
    const kind = scheduleView.kind;
    const card = els.scheduleModal.querySelector('.modal-card');
    if (data && kind === 'schedule_trips' && scheduleView.tripId) {
      const trip = data.trips.find((t) => t.id === scheduleView.tripId);
      if (trip) {
        els.scheduleModalTitle.textContent = `✈️ ${trip.title}`;
        els.scheduleModalBody.innerHTML = scheduleTripDetailHtml(trip);
        if (card) card.scrollTop = 0;
        wireScheduleTripDetail(trip.id);
        return;
      }
    }
    const meta = SCHEDULE_KIND_META[kind] || SCHEDULE_KIND_META.schedule_upcoming;
    els.scheduleModalTitle.textContent = `${meta.icon} ${meta.title}`;
    els.scheduleModalBody.innerHTML = data
      ? `<p class="mm-lead">${escapeHtml(data.asOf || '최근 기준')}${kind === 'schedule_trips' ? ' · 여행 카드를 누르면 상세가 열려요' : ''}</p>${kind === 'schedule_upcoming'
        ? scheduleUpcomingHtml(data)
        : kind === 'schedule_trips' ? scheduleTripsHtml(data) : scheduleDutyHtml(data)}`
      : scheduleEmptyHtml();
    if (card) card.scrollTop = 0;
    if (kind === 'schedule_trips') wireTripCards();
  }

  // 여행 목록 → 상세는 같은 팝업 안의 한 단계 — 뒤로가기 한 번에 목록으로 돌아온다
  function closeScheduleTripLayer() {
    if (!els.scheduleModal || els.scheduleModal.hidden) return;
    if (!scheduleView.tripId) return;
    scheduleView.tripId = null;
    renderScheduleModal();
  }

  function wireTripCards() {
    els.scheduleModalBody.querySelectorAll('[data-trip-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        scheduleView.tripId = btn.dataset.tripCard;
        renderScheduleModal();
        pushPopupLayer('schedule-trip', closeScheduleTripLayer);
        const back = els.scheduleModalBody.querySelector('[data-trip-back]');
        if (back) back.focus({ preventScroll: true });
      });
    });
  }

  function wireScheduleTripDetail(tripId) {
    const back = els.scheduleModalBody.querySelector('[data-trip-back]');
    if (!back) return;
    back.addEventListener('click', () => {
      releasePopupLayer('schedule-trip');
      scheduleView.tripId = null;
      renderScheduleModal();
      const card = els.scheduleModalBody.querySelector(`[data-trip-card="${tripId}"]`);
      if (card) card.focus({ preventScroll: true });
    });
  }

  function scheduleEmptyHtml() {
    const list = kpisFor('schedule');
    return `
      <div class="mm-empty">
        <span class="mm-empty-ico" aria-hidden="true">📅</span>
        <p><b>아직 일정 상세가 없어요.</b><br>⚙️ 설정 → 실제 데이터 피드에 <code>scheduleDetails</code>를 넣으면 다가오는 일정·여행·이번 주 근무가 채워져요.</p>
        ${list.length ? `<ul class="mm-empty-kpis">${list.map((k) => `<li><span>${escapeHtml(k.icon || '')} ${escapeHtml(k.label || '')}</span><b>${escapeHtml(k.value || '—')}</b></li>`).join('')}</ul>` : ''}
      </div>`;
  }

  function scheduleUpcomingHtml(s) {
    if (!s.upcoming.length) return '<p class="mm-empty-line">다가오는 일정이 아직 없어요.</p>';
    let month = '';
    const rows = s.upcoming.map((it) => {
      const m = String(it.date || '').match(/^(\d{1,2})\s*\//);
      const thisMonth = m ? `${Number(m[1])}월` : '';
      const head = (thisMonth && thisMonth !== month) ? `<li class="sc-month"><span>${escapeHtml(thisMonth)}</span></li>` : '';
      if (thisMonth) month = thisMonth;
      const tone = SCHEDULE_TAG_TONES[it.tag] || 'lav';
      return `${head}
        <li class="sc-row">
          <div class="sc-main">
            <b class="sc-title">${escapeHtml(it.title)}</b>
            <p class="sc-when">${it.date ? `<span class="sc-date">${escapeHtml(it.date)}</span>` : ''}${it.time ? `<span class="sc-time">${escapeHtml(it.time)}</span>` : ''}</p>
          </div>
          <span class="sc-tag tone-${tone}">${escapeHtml(it.tag)}</span>
        </li>`;
    }).join('');
    return `<ul class="sc-list">${rows}</ul>`;
  }

  function scheduleTripsHtml(s) {
    if (!s.trips.length) return '<p class="mm-empty-line">여행 기록이 아직 없어요.</p>';
    const cards = s.trips.map((t) => `
      <li>
        <button class="tr-card" type="button" data-trip-card="${escapeHtml(t.id)}" aria-label="${escapeHtml(t.title)} 상세 보기">
          <span class="tr-title-row">
            <b class="tr-title">${escapeHtml(t.title)}</b>
            <span class="tr-chev" aria-hidden="true">›</span>
          </span>
          <span class="tr-meta">
            <span class="tr-status tone-${tripTone(t.status)}">${escapeHtml(t.status || '미정')}</span>
            ${t.period ? `<span class="tr-period">${escapeHtml(t.period)}</span>` : ''}
          </span>
          ${t.summary ? `<span class="tr-sum">${escapeHtml(t.summary)}</span>` : ''}
          <span class="tr-budget"><span>예상 금액</span><b>${escapeHtml(t.budget || '미정')}</b></span>
        </button>
      </li>`).join('');
    return `<ul class="tr-cards">${cards}</ul>
      <p class="cf-note">여행 카드를 누르면 기간·동행·금액과 일자별 일정이 열려요.</p>`;
  }

  function scheduleTripDetailHtml(t) {
    const items = t.items.map((it) => `
      <li class="td-cost">
        <div class="td-cost-main">
          <b>${escapeHtml(it.label || '항목')}</b>
          ${it.detail ? `<span>${escapeHtml(it.detail)}</span>` : ''}
        </div>
        <em class="td-cost-amt">${escapeHtml(it.cost || '미정')}</em>
      </li>`).join('');
    const days = t.schedule.map((l) => `<li>${escapeHtml(l)}</li>`).join('');
    return `
      <button class="td-back" type="button" data-trip-back="1"><span aria-hidden="true">←</span> 목록으로 돌아가기</button>
      <section class="td-hero">
        <span class="tr-status tone-${tripTone(t.status)}">${escapeHtml(t.status || '미정')}</span>
        <h3 class="td-title">${escapeHtml(t.title)}</h3>
        <dl class="td-facts">
          <div><dt>기간</dt><dd>${escapeHtml(t.period || '—')}</dd></div>
          <div><dt>동행</dt><dd>${escapeHtml(t.companions || '—')}</dd></div>
          <div class="is-money"><dt>예상 총액</dt><dd>${escapeHtml(t.budget || '미정')}</dd></div>
        </dl>
      </section>
      ${items ? `<section class="td-block"><h3>항목별 금액</h3><ul class="td-costs">${items}</ul></section>` : ''}
      ${days ? `<section class="td-block"><h3>일자별 일정</h3><ol class="td-days">${days}</ol></section>` : ''}`;
  }

  function scheduleDutyHtml(s) {
    if (!s.weeklyDuty.length) return '<p class="mm-empty-line">이번 주 근무표가 아직 없어요.</p>';
    const counts = { '일근': 0, '비번': 0, '당직': 0 };
    s.weeklyDuty.forEach((d) => {
      if (/당직/.test(d.type)) counts['당직'] += 1;
      else if (/비번|휴무|비근무/.test(d.type)) counts['비번'] += 1;
      else if (/일근|출근|근무/.test(d.type)) counts['일근'] += 1;
    });
    const summary = [['일근', counts['일근']], ['비번', counts['비번']], ['당직', counts['당직']]]
      .filter(([, v]) => v).map(([k, v]) => `${k} ${v}일`).join(' · ') || '이번 주 근무표';
    const rows = s.weeklyDuty.map((d) => {
      const tone = /당직/.test(d.type) ? DUTY_TONES['당직'] : (/비번|휴무/.test(d.type) ? DUTY_TONES['비번'] : (/일근|출근/.test(d.type) ? DUTY_TONES['일근'] : 'sky'));
      return `
        <li class="sd-row">
          <div class="sd-top">
            <b class="sd-day">${escapeHtml(d.day)}</b>
            <span class="sd-badge tone-${tone}">${escapeHtml(d.type || '미정')}</span>
          </div>
          ${d.note ? `<p class="sd-note">${escapeHtml(d.note)}</p>` : ''}
        </li>`;
    }).join('');
    return `
      <div class="mm-total-hero sd-hero">
        <span class="mm-total-label">🗓️ 이번 주 근무표 · ${escapeHtml(s.weeklyDuty[0].day)} ~ ${escapeHtml(s.weeklyDuty[s.weeklyDuty.length - 1].day)}</span>
        <strong class="mm-total-value sd-hero-value">${escapeHtml(summary)}</strong>
        <span class="mm-total-note">배지 색으로 일근 · 비번 · 당직을 구분했어요</span>
      </div>
      <ul class="sd-list">${rows}</ul>`;
  }

  /* ---- 리포트 모달 ---- */

  function openReportModal() {
    els.reportModal.hidden = false;
    els.reportModalBody.innerHTML = '';
    pushPopupLayer('report', closeReportModal);
  }

  function closeReportModal() {
    els.reportModal.hidden = true;
    els.reportModalBody.innerHTML = '';
    releasePopupLayer('report');
  }

  function catChipsHtml(active) {
    return CAT_ORDER.map((k) => `<button type="button" class="cat-chip${k === active ? ' is-on' : ''}" data-cat="${k}">${CATEGORIES[k].icon} ${CATEGORIES[k].label}</button>`).join('');
  }

  function wireCatChips(active, onChange) {
    let picked = active;
    els.reportModalBody.querySelectorAll('.cat-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        picked = chip.dataset.cat;
        els.reportModalBody.querySelectorAll('.cat-chip').forEach((c) => c.classList.toggle('is-on', c.dataset.cat === picked));
        if (onChange) onChange(picked);
      });
    });
    return () => picked;
  }

  function plainLines(text) {
    return String(text || '')
      .replace(/\r/g, '')
      .split('\n')
      .map((l) => l.replace(/\*\*/g, '').replace(/^[\s>*•\-–—]+/, '').trim())
      .filter((l) => l && !/^https?:\/\//i.test(l))
      .slice(0, 8);
  }

  function guessTitle(lines, fallback) {
    const first = (lines[0] || '').replace(/^[가-힣A-Za-z0-9]{1,8}\s*[:：]\s*/, '');
    const t = first.split(/[.!?。]/)[0].trim();
    return clip(t || `${fallback} 리포트`, 44);
  }

  // 채팅 답변 → 보드 저장
  function openSaveBoard({ text, agentId, button }) {
    const mapped = AUTO_MAP[agentId] || 'memo';
    const a = byId(agentId) || byId(CATEGORIES[mapped].agent);
    const lines = plainLines(text);
    const draftTitle = guessTitle(lines, CATEGORIES[mapped].label);
    openReportModal();
    els.reportModalTitle.textContent = '📌 보드에 저장';
    els.reportModalBody.innerHTML = `
      <div class="rm-preview">
        <img src="${SPRITE_DIR}${a.id}.png" alt="" />
        <div><b>${escapeHtml(a.name)} · ${escapeHtml(a.role)}</b><span id="rmPreviewTab">${escapeHtml(CATEGORIES[mapped].label)} 탭에 저장돼요</span></div>
      </div>
      <div class="field">
        <label for="rmTitle">제목</label>
        <input id="rmTitle" type="text" maxlength="80" value="${escapeHtml(draftTitle)}" />
      </div>
      <div class="field">
        <label>저장할 탭</label>
        <div class="cat-chips" id="rmCats">${catChipsHtml(mapped)}</div>
      </div>
      <div class="field">
        <label for="rmSummary">요약 (한 줄에 하나)</label>
        <textarea id="rmSummary" rows="3">${escapeHtml(lines.slice(0, 3).join('\n'))}</textarea>
      </div>
      <div class="rm-actions">
        <button class="btn btn-primary" id="rmSave" type="button">보드에 저장</button>
        <button class="btn btn-ghost" id="rmCancel" type="button">취소</button>
      </div>`;
    const getPicked = wireCatChips(mapped, (cat) => {
      const label = els.reportModalBody.querySelector('#rmPreviewTab');
      if (label) label.textContent = `${CATEGORIES[cat].label} 탭에 저장돼요`;
    });
    els.reportModalBody.querySelector('#rmCancel').addEventListener('click', closeReportModal);
    els.reportModalBody.querySelector('#rmSave').addEventListener('click', () => {
      const picked = getPicked();
      const titleEl = els.reportModalBody.querySelector('#rmTitle');
      const sumEl = els.reportModalBody.querySelector('#rmSummary');
      const title = clip((titleEl.value || '').trim() || draftTitle, 80);
      const summary = laneLines(sumEl.value, 140).slice(0, 4);
      addReport({
        id: makeId(),
        cat: picked,
        agent: a.id,
        title,
        at: new Date().toISOString(),
        tag: CATEGORIES[picked].tag,
        summary: summary.length ? summary : [title],
        metrics: [],
        body: clip(text, 4000),
        sample: false,
        tone: CATEGORIES[picked].tone
      });
      if (button) {
        button.textContent = '✅ 저장됨';
        button.classList.add('is-saved');
        button.disabled = true;
      }
      closeReportModal();
      setTab(picked);
      toast(`📌 ${CATEGORIES[picked].label} 탭에 저장했어요`);
    });
  }

  // 직접 리포트/메모 추가
  function openCreateReport(cat) {
    // 직접 쓰기는 메모 탭 전용 — 리포트는 담당 비서에게 요청한다
    const start = 'memo';
    openReportModal();
    els.reportModalTitle.textContent = '＋ 새 메모';
    els.reportModalBody.innerHTML = `
      <div class="field">
        <label for="rmTitle">제목</label>
        <input id="rmTitle" type="text" maxlength="80" placeholder="예) 첫째 아이 돌잔치 날짜 정하기" />
      </div>
      <div class="field">
        <label for="rmSummary">하기로 한 일 · 확인할 것 (한 줄에 하나)</label>
        <textarea id="rmSummary" rows="3" placeholder="예) 다음 주에 가족이랑 날짜 후보 3개 맞춰보기"></textarea>
      </div>
      <div class="field">
        <label for="rmBody">세부 내용 <span class="label-opt">(선택)</span></label>
        <textarea id="rmBody" rows="4" placeholder="언제까지 · 누가 · 그때 다시 꺼내볼 내용"></textarea>
      </div>
      <div class="rm-actions">
        <button class="btn btn-primary" id="rmSave" type="button">저장</button>
        <button class="btn btn-ghost" id="rmCancel" type="button">취소</button>
      </div>`;
    els.reportModalBody.querySelector('#rmCancel').addEventListener('click', closeReportModal);
    els.reportModalBody.querySelector('#rmSave').addEventListener('click', () => {
      const title = clip((els.reportModalBody.querySelector('#rmTitle').value || '').trim(), 80);
      if (!title) {
        els.reportModalBody.querySelector('#rmTitle').focus();
        toast('제목을 먼저 적어 주세요');
        return;
      }
      const summary = laneLines(els.reportModalBody.querySelector('#rmSummary').value, 140).slice(0, 4);
      const body = clip(els.reportModalBody.querySelector('#rmBody').value, 4000);
      addReport({
        id: makeId(),
        cat: start,
        agent: CATEGORIES[start].agent,
        title,
        at: new Date().toISOString(),
        tag: CATEGORIES[start].tag,
        summary: summary.length ? summary : [title],
        metrics: [],
        body: body || summary.join('\n') || title,
        sample: false,
        tone: CATEGORIES[start].tone
      });
      closeReportModal();
      setTab(start);
      toast(`📌 ${CATEGORIES[start].label} 탭에 저장했어요`);
    });
    setTimeout(() => {
      const t = els.reportModalBody.querySelector('#rmTitle');
      if (t) t.focus();
    }, 60);
  }

  // 리포트 상세
  function openDetail(id) {
    const r = board.reports.find((x) => x.id === id);
    if (!r) return;
    const a = byId(r.agent) || byId(CATEGORIES[r.cat].agent) || agents[0];
    const tone = r.tone || CATEGORIES[r.cat].tone;
    openReportModal();
    els.reportModalTitle.textContent = '🗂️ 리포트 상세';
    els.reportModalBody.innerHTML = `
      <div class="rm-preview">
        <img src="${SPRITE_DIR}${a.id}.png" alt="" />
        <div><b>${escapeHtml(a.name)} · ${escapeHtml(a.role)}</b><span>${escapeHtml(formatStamp(r.at))}${r.sample ? ' · 샘플 데이터' : ''}</span></div>
      </div>
      <h3 class="report-title" style="padding-right:0;font-size:16px">${escapeHtml(r.title)}</h3>
      <div class="rm-meta">
        <span class="report-tag tag-${escapeHtml(tone)}">${escapeHtml(r.tag || CATEGORIES[r.cat].label)}</span>
        <small>${escapeHtml(CATEGORIES[r.cat].label)} 탭</small>
      </div>
      <div class="rm-metrics">${metricsHtml(r.metrics)}</div>
      <div class="rm-body">${reportBodyHtml(r.body || r.summary.join('\n'))}</div>
      <button class="btn btn-soft rm-copy" id="rmCopy" type="button">💬 복사해서 끌끌이에게 묻기</button>
      <div class="field" style="margin-top:14px;margin-bottom:0">
        <label for="rmCatSelect">탭 바꾸기</label>
        <select id="rmCatSelect">
          ${CAT_ORDER.map((k) => `<option value="${k}"${k === r.cat ? ' selected' : ''}>${CATEGORIES[k].icon} ${CATEGORIES[k].label}</option>`).join('')}
        </select>
      </div>
      <div class="rm-actions">
        <button class="btn btn-primary" id="rmSave" type="button">저장</button>
        <button class="btn btn-danger" id="rmDelete" type="button">삭제</button>
        <button class="btn btn-ghost" id="rmCancel" type="button">닫기</button>
      </div>`;
    els.reportModalBody.querySelector('#rmCancel').addEventListener('click', closeReportModal);
    els.reportModalBody.querySelector('#rmCopy').addEventListener('click', () => copyReportText(reportToText(r)));
    els.reportModalBody.querySelector('#rmDelete').addEventListener('click', () => deleteReport(r.id, true));
    els.reportModalBody.querySelector('#rmSave').addEventListener('click', () => {
      const nextCat = els.reportModalBody.querySelector('#rmCatSelect').value;
      if (CATEGORIES[nextCat] && nextCat !== r.cat) {
        r.cat = nextCat;
        r.tone = CATEGORIES[nextCat].tone;
        if (!r.sample) r.tag = CATEGORIES[nextCat].tag;
        saveBoard();
      }
      closeReportModal();
      setTab(nextCat);
      toast('🗂️ 리포트를 저장했어요');
    });
  }

  function deleteReport(id, fromDetail) {
    const r = board.reports.find((x) => x.id === id);
    if (!r) return;
    if (!window.confirm(`"${r.title}" 리포트를 지울까요?`)) return;
    board.reports = board.reports.filter((x) => x.id !== id);
    saveBoard();
    if (fromDetail) closeReportModal();
    renderBoard();
    toast('🗑 리포트를 지웠어요');
  }

  /* ---- 실제 데이터 피드 ---- */

  function setFeedStatus(msg, kind) {
    els.feedStatus.textContent = msg;
    els.feedStatus.className = `field-help${kind ? ` ${kind}` : ''}`;
  }

  function setImportStatus(msg, kind) {
    els.importStatus.textContent = msg;
    els.importStatus.className = `field-help${kind ? ` ${kind}` : ''}`;
  }

  /* ---- 어제 한 일 요약 카드 ---- */

  // 피드의 yesterdaySummary 배열을 카드 모양으로 다듬는다 (최대 4줄)
  function normalizeYesterday(raw) {
    if (!Array.isArray(raw)) return null;
    const out = raw.slice(0, 4).map((it, i) => {
      const item = (it && typeof it === 'object') ? it : { text: it };
      const text = clip(item.text || item.summary || item.title || '', 90).trim();
      if (!text) return null;
      return {
        icon: clip(item.icon || '•', 4),
        tone: ['mint', 'lav', 'peach', 'sky', 'pink'].includes(item.tone) ? item.tone : ['mint', 'lav', 'peach'][i % 3],
        text
      };
    }).filter(Boolean);
    return out.length ? out : null;
  }

  function yesterdayItems() {
    return (Array.isArray(board.yesterday) && board.yesterday.length) ? board.yesterday : YESTERDAY_DEMO;
  }

  function renderYesterday() {
    if (!els.yesterdayList) return;
    els.yesterdayList.innerHTML = yesterdayItems().map((it) => `
      <li class="yd-item yd-${escapeHtml(it.tone || 'mint')}">
        <span class="yd-icon" aria-hidden="true">${escapeHtml(it.icon || '•')}</span>
        <span class="yd-text">${escapeHtml(it.text)}</span>
      </li>`).join('');
    if (els.yesterdayChip) {
      const live = Array.isArray(board.yesterday) && board.yesterday.length;
      els.yesterdayChip.textContent = live ? '피드' : '샘플';
      els.yesterdayChip.classList.toggle('is-live', !!live);
    }
  }

  function normalizeKpis(raw) {
    const out = {};
    CAT_ORDER.forEach((cat) => {
      const arr = raw[cat];
      if (!Array.isArray(arr) || !arr.length) return;
      out[cat] = arr.slice(0, cat === 'care' ? 4 : 3).map((k, i) => {
        const item = (k && typeof k === 'object') ? k : {};
        // v7.1 — 피드에 icon 이 없으면 라벨이 맞는 자리의 아이콘을 쓴다 (카드 실적이 지갑 아이콘을 받지 않게)
        const byLabel = (CATEGORIES[cat].placeholders || []).find((p) => p.label === item.label);
        return {
          icon: clip(item.icon || (byLabel || CATEGORIES[cat].placeholders[i] || {}).icon || '✨', 4),
          label: clip(item.label || CATEGORIES[cat].placeholders[i].label, 22),
          value: clip(item.value != null ? item.value : '—', 24),
          note: clip(item.note || '', 60),
          tone: KPI_TONES.includes(item.tone) ? item.tone : KPI_TONES[i % 3],
          popup: popupFor(item, cat, i)
        };
      });
    });
    return out;
  }

  function applyFeed(data) {
    if (!data || typeof data !== 'object') throw new Error('JSON 객체가 아니에요');
    const reportRaw = Array.isArray(data) ? data : (Array.isArray(data.reports) ? data.reports : []);
    const kpiRaw = (!Array.isArray(data) && data.kpis && typeof data.kpis === 'object') ? data.kpis : null;
    const items = reportRaw.slice(0, 200).map((r) => toReport(r)).filter(Boolean);
    if (!items.length && !kpiRaw) throw new Error('reports 또는 kpis 항목이 없어요');

    if (hasSamples()) board.reports = board.reports.filter((r) => !r.sample);
    // 같은 cat|title|at 이 이미 있으면 새로 넣지 않고 내용만 갱신한다
    // (아침 브리핑 카드처럼 처음 올린 뒤 본문·요약이 보강되는 경우)
    const index = new Map(board.reports.map((r) => [`${r.cat}|${r.title}|${r.at}`, r]));
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    let added = 0;
    let updated = 0;
    items.forEach((it) => {
      it.sample = false;
      const key = `${it.cat}|${it.title}|${it.at}`;
      const existing = index.get(key);
      if (existing) {
        // 피드가 비워 보낸 항목으로 기존 내용을 지우지 않는다
        let changed = false;
        if (it.tag && it.tag !== existing.tag) { existing.tag = it.tag; changed = true; }
        if (it.summary && it.summary.length && !same(it.summary, existing.summary)) { existing.summary = it.summary; changed = true; }
        if (it.metrics && it.metrics.length && !same(it.metrics, existing.metrics)) { existing.metrics = it.metrics; changed = true; }
        if (it.body && it.body !== existing.body) { existing.body = it.body; changed = true; }
        if (it.tone && it.tone !== existing.tone) { existing.tone = it.tone; changed = true; }
        if (existing.sample) { existing.sample = false; changed = true; }
        if (changed) updated += 1;
        return;
      }
      index.set(key, it);
      board.reports.push(it);
      added += 1;
    });
    board.reports.sort((p, q) => new Date(q.at) - new Date(p.at));
    board.reports = board.reports.slice(0, 200);

    let kpiCats = 0;
    if (kpiRaw) {
      board.kpis = normalizeKpis(kpiRaw);
      board.sampleKpis = false;
      kpiCats = Object.keys(board.kpis).length;
    }
    // 가계부 팝업용 상세 데이터 — 피드에 없으면 이미 저장된 값을 그대로 둔다
    const moneyRaw = (!Array.isArray(data) && data.moneyDetails && typeof data.moneyDetails === 'object') ? data.moneyDetails : null;
    if (moneyRaw) {
      const normalized = normalizeMoneyDetails(moneyRaw);
      if (normalized) board.money = normalized;
    }
    // 투자 추이 스냅샷 — 날짜별로 쌓이므로 오늘이 이미 있어도 자리만 갱신된다
    const investRaw = (!Array.isArray(data) && Array.isArray(data.investHistory)) ? data.investHistory : null;
    const investDays = investRaw ? normalizeInvestHistory(investRaw) : [];
    if (investDays.length) board.investHistory = investDays;
    // 앱테크 상세 (네이버페이 적립 · 응모 현황 · 피붕이 루틴) — 피드에 없으면 저장된 값을 그대로 둔다
    const earnRaw = (!Array.isArray(data) && data.earnDetails && typeof data.earnDetails === 'object') ? data.earnDetails : null;
    if (earnRaw) {
      const normalizedEarn = normalizeEarnDetails(earnRaw);
      if (normalizedEarn) board.earn = normalizedEarn;
    }
    // 브리핑 상세 (날씨·미세먼지 · 확인 필요 알림 · 실검·뉴스) — 피드에 없으면 저장된 값을 그대로 둔다
    const briefRaw = (!Array.isArray(data) && data.briefDetails && typeof data.briefDetails === 'object') ? data.briefDetails : null;
    const briefData = briefRaw ? normalizeBriefDetails(briefRaw) : null;
    if (briefData) board.brief = briefData;
    // 육아 상세 (이유식·분유 · 제작 D-day · 성장) — 피드에 없으면 저장된 값을 그대로 둔다
    const careRaw = (!Array.isArray(data) && data.careDetails && typeof data.careDetails === 'object') ? data.careDetails : null;
    const careData = careRaw ? normalizeCareDetails(careRaw) : null;
    if (careData) board.care = careData;
    // 📝 메모 탭 상세 (확인 대기 목록 · 맡겨 둔 루틴) — 피드에 없으면 저장된 값을 그대로 둔다
    const memoRaw = (!Array.isArray(data) && data.memoDetails && typeof data.memoDetails === 'object') ? data.memoDetails : null;
    const memoFeed = memoRaw ? normalizeMemoDetails(memoRaw) : null;
    if (memoFeed) board.memo = memoFeed;
    // v7.0 — 부부가 함께 고치는 값(제작 갱신·둘째 아이 체크리스트)은 서버 값이 더 새로울 때만 받는다
    const sharedApplied = mergeCareSharedFromFeed(data);
    // 일정 상세 (다가오는 일정 · 여행 · 이번 주 근무)
    const scheduleRaw = (!Array.isArray(data) && data.scheduleDetails && typeof data.scheduleDetails === 'object') ? data.scheduleDetails : null;
    const scheduleData = scheduleRaw ? normalizeScheduleDetails(scheduleRaw) : null;
    if (scheduleData) board.schedule = scheduleData;
    const yd = normalizeYesterday(Array.isArray(data) ? null : (data.yesterdaySummary || data.yesterday));
    if (yd) board.yesterday = yd;
    // v7.3 — 오늘 밤 중요 체크사항(officeBriefing)은 캘리 말풍선으로 오피스 채팅에 한 번만
    const briefingAdded = applyOfficeBriefing(Array.isArray(data) ? null : data.officeBriefing);
    if (hasSamples()) board.sampleKpis = false;
    saveBoard();
    renderBoard();
    renderYesterday();
    if (briefingAdded) renderChatHistory(); // 새 체크사항이 와서 말풍선을 달았으면 채팅도 다시 그린다
    if (sharedApplied) refreshCareViews(); // 상대 폰이 고친 값을 받았으면 화면도 다시
    return { added, updated, kpiCats, yesterday: yd ? yd.length : 0, investDays: investDays.length, alerts: briefData ? briefData.alerts.length : 0, careDays: careData ? careData.dailyFeeding.length : 0, trips: scheduleData ? scheduleData.trips.length : 0, briefing: briefingAdded };
  }

  // v7.0 — 배우자 폰에서 care.html?feed=<주소> 로 열면 피드 주소를 저장하고 주소창을 깔끔히 지운다
  let feedParamLoaded = false;

  // v8.0 — 저장된 피드 비밀 토큰을 주소 뒤에 붙인다 (토큰이 없으면 주소 그대로)
  function withFeedToken(url, token) {
    const t = String(token == null ? feedToken : token).trim();
    if (!t) return url;
    try {
      const u = new URL(url, location.href);
      u.searchParams.set('token', t);
      return u.toString();
    } catch (e) {
      return `${url}${url.includes('?') ? '&' : '?'}token=${encodeURIComponent(t)}`;
    }
  }

  function consumeFeedParam() {
    let raw = '';
    let token = '';
    try {
      const params = new URLSearchParams(location.search);
      raw = params.get('feed') || '';
      token = params.get('token') || '';
    } catch (e) { return; }
    const url = raw.trim();
    if (url && !feedUrlProblem(url)) {
      board.feedUrl = url;
      board.lastSync = '';
      saveBoard();
      feedParamLoaded = true;
    }
    const tok = token.trim();
    if (tok) {
      feedToken = tok;
      try { localStorage.setItem(FEED_TOKEN_STORE, tok); } catch (e) { /* 저장소 차단 환경 */ }
    }
    // 주소창·히스토리에서 feed 와 token 을 바로 지운다 (스크린샷·방문 기록에 남지 않게)
    try {
      const u = new URL(location.href);
      if (!u.searchParams.has('feed') && !u.searchParams.has('token')) return;
      u.searchParams.delete('feed');
      u.searchParams.delete('token');
      const q = u.searchParams.toString();
      history.replaceState(null, '', `${u.pathname}${q ? `?${q}` : ''}${u.hash}`);
    } catch (e) { /* 주소창을 못 고쳐도 동기화는 그대로 */ }
  }

  // 피드 주소로 실제 데이터를 받아 보드에 반영한다 (수동·자동 동기화 공용)
  async function pullFeed(url, token) {
    const res = await fetch(withFeedToken(url, token), { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && data.ok === false && data.authRequired) {
      throw new Error('인증 토큰이 필요해요 — ⚙️ 설정의 "피드 비밀 토큰"을 확인해 주세요');
    }
    return applyFeed(data);
  }

  function feedUrlProblem(url) {
    if (!url) return '먼저 JSON 피드 주소를 넣어 주세요.';
    if (!/^https?:\/\//i.test(url)) return 'http:// 또는 https:// 로 시작하는 주소만 불러올 수 있어요.';
    if (location.protocol === 'https:' && /^http:\/\//i.test(url)) return '이 페이지는 https라서 http 주소는 막혀요. https 주소를 써 주세요.';
    return '';
  }

  // 마지막 자동 동기화가 실패했다면 설정 화면에서 알려 준다 (알림·토스트는 띄우지 않음)
  let autoSyncError = '';

  async function syncFeed() {
    const url = els.feedUrlInput.value.trim();
    const problem = feedUrlProblem(url);
    if (problem) { setFeedStatus(problem, 'err'); return; }
    els.syncFeed.disabled = true;
    setFeedStatus('불러오는 중…');
    try {
      const result = await pullFeed(url, els.feedTokenInput ? els.feedTokenInput.value : feedToken);
      board.feedUrl = url;
      board.lastSync = new Date().toISOString();
      autoSyncError = '';
      saveBoard();
      const parts = [`리포트 ${result.added}건 추가`];
      if (result.updated) parts.push(`${result.updated}건 갱신`);
      setFeedStatus(`✅ 동기화 완료 · ${parts.join(' · ')} · ${formatStamp(board.lastSync)}`, 'ok');
      toast(`📡 실제 데이터를 불러왔어요 (${result.added}건 추가${result.updated ? ` · ${result.updated}건 갱신` : ''})`);
    } catch (err) {
      const reason = (err && err.message) ? err.message : '알 수 없는 오류';
      setFeedStatus(`❌ 불러오지 못했어요 (${reason}). 주소가 공개 접근 가능한 JSON인지, CORS를 허용하는지 확인해 주세요.`, 'err');
    } finally {
      els.syncFeed.disabled = false;
    }
  }

  // 페이지를 열 때 저장된 피드 주소로 조용히 자동 동기화한다
  async function autoSyncFeedOnLoad() {
    const url = String(board.feedUrl || '').trim();
    if (feedUrlProblem(url)) return; // 주소가 없거나 https 페이지에서 http 주소면 건너뜀
    if (els.feedStatus && !els.modal.hidden) setFeedStatus('자동으로 새 데이터를 확인하는 중…');
    try {
      const result = await pullFeed(url);
      board.lastSync = new Date().toISOString();
      autoSyncError = '';
      saveBoard();
      if (els.feedStatus && !els.modal.hidden) {
        const parts = [`리포트 ${result.added}건 추가`];
        if (result.updated) parts.push(`${result.updated}건 갱신`);
        setFeedStatus(`✅ 자동 동기화 완료 · ${parts.join(' · ')} · ${formatStamp(board.lastSync)}`, 'ok');
      }
      if (currentTab === 'office') pinChatBottom(); // 피드 갱신 뒤에도 채팅은 최근 대화에
    } catch (err) {
      // 오프라인·CORS 등은 조용히 넘기고 설정 화면 상태만 남긴다
      const reason = (err && err.message) ? err.message : '알 수 없는 오류';
      autoSyncError = reason;
      console.warn('[비서실] 자동 동기화 실패:', reason);
    }
  }

  function importJsonText(text) {
    const raw = String(text || '').trim();
    if (!raw) { setImportStatus('붙여넣은 JSON이 비어 있어요.', 'err'); return false; }
    if (raw.length > 500000) { setImportStatus('JSON이 너무 커요. 500KB 이하로 나눠 주세요.', 'err'); return false; }
    let data;
    try {
      data = JSON.parse(raw);
    } catch (err) {
      setImportStatus(`❌ JSON 문법 오류: ${err.message}`, 'err');
      return false;
    }
    try {
      const result = applyFeed(data);
      setImportStatus(`✅ 가져오기 완료 · 리포트 ${result.added}건 추가${result.kpiCats ? ` · 요약 ${result.kpiCats}개 탭` : ''}`, 'ok');
      els.feedJsonInput.value = '';
      toast(`📥 리포트 ${result.added}건을 가져왔어요`);
      return true;
    } catch (err) {
      setImportStatus(`❌ ${err.message}`, 'err');
      return false;
    }
  }

  function exportBoardJson() {
    const payload = {
      version: 5,
      exportedAt: new Date().toISOString(),
      kpis: board.kpis,
      moneyDetails: board.money || null,
      investHistory: board.investHistory || [],
      earnDetails: board.earn || null,
      briefDetails: board.brief || null,
      careDetails: board.care || null,
      scheduleDetails: board.schedule || null,
      memoDetails: board.memo || null,
      checkedAlerts: board.checkedAlerts || {},
      yesterdaySummary: board.yesterday || YESTERDAY_DEMO,
      reports: board.reports.map((r) => ({
        cat: r.cat, agent: r.agent, title: r.title, at: r.at, tag: r.tag,
        summary: r.summary, metrics: r.metrics, body: r.body
      }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'secretariat-board.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setImportStatus('⬇️ 보드 JSON을 내려받았어요. 다른 기기에서 붙여넣기로 복원할 수 있어요.', 'ok');
  }

  function resetBoardData() {
    if (!window.confirm('보드의 리포트와 요약을 모두 지울까요? 되돌릴 수 없어요.')) return;
    board = { reports: [], kpis: {}, sampleKpis: false, feedUrl: board.feedUrl, lastSync: '', yesterday: null, money: null, investHistory: null, earn: null, brief: null, care: null, schedule: null, memo: null, checkedAlerts: {} };
    saveBoard();
    renderBoard();
    renderYesterday();
    setFeedStatus('보드를 비웠어요.', 'ok');
    toast('🧹 보드를 비웠어요');
  }

  function restoreSampleBoard() {
    if (!window.confirm('보드를 샘플 데이터로 되돌릴까요? 지금 저장된 리포트는 지워져요.')) return;
    board = {
      reports: SAMPLE_REPORTS.map((r) => toReport({ ...r, sample: true })).filter(Boolean),
      kpis: {},
      sampleKpis: true,
      feedUrl: board.feedUrl,
      lastSync: '',
      yesterday: null,
      money: null,
      investHistory: null,
      earn: null,
      brief: null,
      care: null,
      schedule: null,
      memo: null,
      checkedAlerts: {}
    };
    saveBoard();
    renderBoard();
    renderYesterday();
    setFeedStatus('샘플 데이터로 되돌렸어요. 실제 데이터는 피드를 연결하거나 JSON을 가져와서 채울 수 있어요.', 'ok');
    toast('✨ 샘플 데이터를 다시 불러왔어요');
  }

  /* ---- 탭/보드 이벤트 ---- */

  function bindBoardEvents() {
    els.tabList.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab');
      if (btn) setTab(btn.dataset.tab);
    });

    // v6.1 — 탭 줄을 손으로 밀거나 화면 폭이 바뀌면 페이드 힌트·활성 탭 위치를 다시 계산
    els.tabList.addEventListener('scroll', updateTabFade, { passive: true });
    window.addEventListener('resize', refreshTabBar);
    window.addEventListener('load', refreshTabBar);
    window.addEventListener('orientationchange', () => window.setTimeout(refreshTabBar, 300));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshTabBar).catch(() => {});
    // 처음 그려진 뒤 스크롤바·글꼴이 늦게 자리 잡으며 마지막 탭이 잘리는 경우 마무리 보정
    window.setTimeout(refreshTabBar, 700);
    window.setTimeout(refreshTabBar, 1600);
    // 스크롤바·레이아웃이 바뀌는 순간을 잡아 한 번 더 맞춘다
    if (window.ResizeObserver) {
      try { new ResizeObserver(refreshTabBar).observe(els.tabList); } catch (e) { /* noop */ }
    }

    els.tabList.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tabs = Array.from(els.tabList.querySelectorAll('.tab'));
      const idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      e.preventDefault();
      const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      setTab(next.dataset.tab);
    });

    els.addReport.addEventListener('click', () => {
      if (currentCat === 'memo') openCreateReport('memo');
      else requestReport();
    });
    els.askAgent.addEventListener('click', askAgentNow);

    els.closeReport.addEventListener('click', closeReportModal);
    els.reportModal.querySelector('[data-close-report]').addEventListener('click', closeReportModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.reportModal.hidden) closeReportModal();
    });

    if (els.moneyModal) {
      els.moneyModalClose.addEventListener('click', closeMoneyModal);
      els.moneyModal.querySelector('[data-close-money]').addEventListener('click', closeMoneyModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !els.moneyModal.hidden) closeMoneyModal();
      });
      // 다른 탭으로 이동하면 열려 있던 팝업은 자연스럽게 닫기
      els.tabList.addEventListener('click', () => {
        if (!els.moneyModal.hidden) closeMoneyModal();
      }, true);
    }

    if (els.investModal) {
      els.investModalClose.addEventListener('click', closeInvestModal);
      els.investModal.querySelector('[data-close-invest]').addEventListener('click', closeInvestModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !els.investModal.hidden) closeInvestModal();
      });
      els.tabList.addEventListener('click', () => {
        if (!els.investModal.hidden) closeInvestModal();
      }, true);
    }

    if (els.earnModal) {
      els.earnModalClose.addEventListener('click', closeEarnModal);
      els.earnModal.querySelector('[data-close-earn]').addEventListener('click', closeEarnModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !els.earnModal.hidden) closeEarnModal();
      });
      els.tabList.addEventListener('click', () => {
        if (!els.earnModal.hidden) closeEarnModal();
      }, true);
    }

    if (els.briefModal) {
      els.briefModalClose.addEventListener('click', closeBriefModal);
      els.briefModal.querySelector('[data-close-brief]').addEventListener('click', closeBriefModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !els.briefModal.hidden) closeBriefModal();
      });
      els.tabList.addEventListener('click', () => {
        if (!els.briefModal.hidden) closeBriefModal();
      }, true);
    }

    if (els.careModal) {
      els.careModalClose.addEventListener('click', closeCareModal);
      els.careModal.querySelector('[data-close-care]').addEventListener('click', closeCareModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !els.careModal.hidden) closeCareModal();
      });
      els.tabList.addEventListener('click', () => {
        if (!els.careModal.hidden) closeCareModal();
      }, true);
    }

    if (els.scheduleModal) {
      els.scheduleModalClose.addEventListener('click', closeScheduleModal);
      els.scheduleModal.querySelector('[data-close-schedule]').addEventListener('click', closeScheduleModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !els.scheduleModal.hidden) closeScheduleModal();
      });
      els.tabList.addEventListener('click', () => {
        if (!els.scheduleModal.hidden) closeScheduleModal();
      }, true);
    }

    els.syncFeed.addEventListener('click', syncFeed);
    if (els.careSyncBtn) els.careSyncBtn.addEventListener('click', careManualSync);
    if (els.careConnectForm) els.careConnectForm.addEventListener('submit', (e) => { e.preventDefault(); connectCareFeed(); });
    if (els.copyCareLink) els.copyCareLink.addEventListener('click', copyCareAppLink);
    els.importJson.addEventListener('click', () => importJsonText(els.feedJsonInput.value));
    els.pickFile.addEventListener('click', () => els.feedFileInput.click());
    els.feedFileInput.addEventListener('change', () => {
      const file = els.feedFileInput.files && els.feedFileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        els.feedJsonInput.value = text.slice(0, 500000);
        importJsonText(text);
      };
      reader.onerror = () => setImportStatus('❌ 파일을 읽지 못했어요.', 'err');
      reader.readAsText(file, 'utf-8');
      els.feedFileInput.value = '';
    });
    els.exportBoard.addEventListener('click', exportBoardJson);
    els.sampleBoard.addEventListener('click', restoreSampleBoard);
    els.resetBoard.addEventListener('click', resetBoardData);
  }

  let toastTimer = 0;
  function toast(msg) {
    const el = els.toast;
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => { el.hidden = true; }, 220);
    }, 2400);
  }

  /* ---------------- 13. 설정 모달 ---------------- */

  let lastFocused = null;

  function openSettings(focusKey) {
    lastFocused = document.activeElement;
    els.modal.hidden = false;
    pushPopupLayer('settings', closeSettings);
    els.apiKeyInput.value = apiKey;
    els.modelSelect.value = MODEL_CANDIDATES.includes(model) ? model : MODEL_CANDIDATES[0];
    els.testResult.textContent = '아직 테스트하지 않았어요.';
    els.testResult.className = 'test-result';
    els.feedUrlInput.value = board.feedUrl || '';
    if (els.feedTokenInput) {
      els.feedTokenInput.value = feedToken;
      els.feedTokenInput.type = 'password';
    }
    updatePinStatus();
    els.importStatus.textContent = '';
    els.importStatus.className = 'field-help';
    updateCareShareStatus();
    if (autoSyncError) setFeedStatus(`자동 동기화는 실패했어요 (${autoSyncError}). "지금 동기화"를 눌러 다시 시도해 보세요.`, 'err');
    else if (board.lastSync) setFeedStatus(`마지막 동기화: ${formatStamp(board.lastSync)}`);
    else if (els.feedUrlInput.value) setFeedStatus('주소가 저장되어 있어요. "지금 동기화"를 눌러 새로 받아 오세요.');
    else setFeedStatus('아직 연결하지 않았어요.');
    if (focusKey) setTimeout(() => els.apiKeyInput.focus(), 60);
  }

  function closeSettings() {
    els.modal.hidden = true;
    releasePopupLayer('settings');
    els.apiKeyInput.type = 'password';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function saveKey() {
    apiKey = els.apiKeyInput.value.trim();
    model = els.modelSelect.value || MODEL_CANDIDATES[0];
    const feedUrl = els.feedUrlInput.value.trim();
    const tokenNext = els.feedTokenInput ? els.feedTokenInput.value.trim() : feedToken;
    try {
      if (apiKey) localStorage.setItem(KEY_STORE, apiKey);
      else localStorage.removeItem(KEY_STORE);
      localStorage.setItem(MODEL_STORE, model);
      if (tokenNext) localStorage.setItem(FEED_TOKEN_STORE, tokenNext);
      else localStorage.removeItem(FEED_TOKEN_STORE);
    } catch (e) { /* noop */ }
    feedToken = tokenNext;
    if (feedUrl !== board.feedUrl) {
      board.feedUrl = feedUrl;
      saveBoard();
    }
    updateKeyBanner();
    closeSettings();
    addMessage({
      system: true,
      text: apiKey ? '🔑 제미나이 열쇠를 저장했어요. 이제 비서들이 진짜로 대답해요!' : '🔑 API 키를 지웠어요.'
    });
  }

  async function testKey() {
    const savedKey = apiKey;
    const typed = els.apiKeyInput.value.trim();
    apiKey = typed;
    els.testKey.disabled = true;
    els.testResult.className = 'test-result';
    els.testResult.textContent = '연결하는 중…';
    try {
      const { model: used } = await callGemini({
        system: '너는 친절한 비서실 안내 도우미다. 짧게 인사한다.',
        prompt: '연결 테스트예요. "연결 성공!"이라고만 답해 주세요.',
        maxTokens: 64
      });
      els.testResult.className = 'test-result ok';
      els.testResult.textContent = `✅ 연결 성공! 사용 모델: ${used}`;
    } catch (err) {
      els.testResult.className = 'test-result err';
      els.testResult.textContent = `❌ ${friendlyError(err).split('\n')[0]}`;
    } finally {
      els.testKey.disabled = false;
      apiKey = typed || savedKey;
    }
  }

  function updateKeyBanner() {
    els.keyBanner.hidden = !!apiKey;
  }

  /* ---- v8.0 — 🔒 앱 화면 PIN 잠금 (선택 · 기본 OFF) ----
     PIN 은 SHA-256 해시만 localStorage 에 두고 서버로 보내지 않는다.
     잠금이 켜져 있으면 앱을 열 때 오버레이가 먼저 뜨고, 맞히면 본문이 보인다. */
  function pinIsOn() { return !!pinHash; }

  // crypto.subtle 이 없는 환경(로컬 파일 미리보기 등)만 쓰는 간이 해시 — 저장된 방식과 같이 비교한다
  function pinWeakHash(text) {
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < text.length; i += 1) {
      h1 = Math.imul(h1 ^ text.charCodeAt(i), 16777619) >>> 0;
      h2 = Math.imul(h2 + text.charCodeAt(i), 2654435761) >>> 0;
    }
    return `fnv:${h1.toString(16)}${h2.toString(16)}`;
  }

  async function pinDigest(text) {
    const s = String(text);
    try {
      if (window.crypto && window.crypto.subtle && window.TextEncoder) {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
        return `sha256:${Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')}`;
      }
    } catch (e) { /* 아래 간이 해시로 */ }
    return pinWeakHash(s);
  }

  function pinDigestFor(pin, like) {
    return String(like || '').startsWith('fnv:') ? Promise.resolve(pinWeakHash(String(pin))) : pinDigest(pin);
  }

  function setPinMsg(text, isErr) {
    if (!els.pinStatus) return;
    els.pinStatus.textContent = text;
    els.pinStatus.className = `field-help${isErr ? ' err' : ' ok'}`;
  }

  function updatePinStatus() {
    if (!els.pinStatus) return;
    setPinMsg(pinIsOn()
      ? '🔒 PIN 잠금이 켜져 있어요. 앱을 열 때 4자리 PIN을 물어봐요.'
      : 'PIN 잠금이 꺼져 있어요. (선택)');
    if (els.clearPin) els.clearPin.disabled = !pinIsOn();
  }

  async function setPinFromInput() {
    const raw = els.pinInput ? els.pinInput.value.trim() : '';
    if (!/^\d{4}$/.test(raw)) {
      setPinMsg('숫자 4자리로 정해 주세요.', true);
      return;
    }
    pinHash = await pinDigest(raw);
    try { localStorage.setItem(PIN_STORE, pinHash); } catch (e) { /* 저장소 차단 환경 */ }
    if (els.pinInput) els.pinInput.value = '';
    updatePinStatus();
    setPinMsg('🔒 PIN 잠금을 켰어요. 다음부터 앱을 열 때 PIN을 물어봐요.');
    if (els.clearPin) els.clearPin.disabled = false;
    toast('🔒 PIN 잠금을 켰어요');
  }

  function clearPinLock() {
    pinHash = '';
    try { localStorage.removeItem(PIN_STORE); } catch (e) { /* 저장소 차단 환경 */ }
    setPinMsg('PIN 잠금을 껐어요.');
    if (els.clearPin) els.clearPin.disabled = true;
    toast('🔓 PIN 잠금을 껐어요');
  }

  // 잠금 화면 — 앱을 여는 순간 PIN을 물어보고, 맞히면 본문을 보여 준다
  function initPinLock() {
    if (!els.pinLock || !pinIsOn()) return;
    document.body.classList.add('is-pin-locked');
    els.pinLock.hidden = false;
    if (els.pinUnlockInput) {
      els.pinUnlockInput.value = '';
      window.setTimeout(() => { try { els.pinUnlockInput.focus({ preventScroll: true }); } catch (e) { /* noop */ } }, 120);
    }
  }

  async function tryUnlockPin() {
    if (!els.pinUnlockInput || !els.pinLock) return;
    const typed = els.pinUnlockInput.value.trim();
    if (!/^\d{4}$/.test(typed)) {
      if (els.pinMsg) els.pinMsg.textContent = '숫자 4자리를 입력해 주세요.';
      return;
    }
    const digest = await pinDigestFor(typed, pinHash);
    if (digest !== pinHash) {
      if (els.pinMsg) els.pinMsg.textContent = 'PIN이 맞지 않아요.';
      els.pinUnlockInput.value = '';
      try { els.pinUnlockInput.focus({ preventScroll: true }); } catch (e) { /* noop */ }
      return;
    }
    if (els.pinMsg) els.pinMsg.textContent = '';
    els.pinUnlockInput.value = '';
    els.pinLock.hidden = true;
    document.body.classList.remove('is-pin-locked');
  }

  /* ---------------- 14. 이벤트 연결 ---------------- */

  function bindEvents() {
    els.composer.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSend(els.input.value);
    });

    els.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        handleSend(els.input.value);
      }
    });

    els.clearChat.addEventListener('click', () => {
      if (!chat.length) return;
      if (!window.confirm('대화 기록을 모두 지울까요? (API 키는 그대로 남아요)')) return;
      chat = [];
      saveChat();
      renderChatHistory();
    });

    els.keyBannerBtn.addEventListener('click', () => openSettings(true));
    els.settingsBtn.addEventListener('click', () => openSettings(false));

    // v5 — 종이비행기 데모 (답장 없이도 애니메이션 확인)
    if (els.planeDemo) {
      els.planeDemo.addEventListener('click', () => {
        const a = pick(agents.filter((x) => x.state === 'work')) || pick(agents);
        launchPlane(a ? a.id : 'plan', 4000);
        toast('✉️ 종이비행기가 채팅 쪽으로 날아가요');
      });
    }
    els.modalClose.addEventListener('click', closeSettings);
    els.modal.querySelector('[data-close]').addEventListener('click', closeSettings);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.hidden) closeSettings();
    });

    els.toggleKey.addEventListener('click', () => {
      els.apiKeyInput.type = els.apiKeyInput.type === 'password' ? 'text' : 'password';
    });

    // v8.0 — 피드 비밀 토큰 보기·숨기기 · 앱 PIN 잠금
    if (els.toggleFeedToken && els.feedTokenInput) {
      els.toggleFeedToken.addEventListener('click', () => {
        els.feedTokenInput.type = els.feedTokenInput.type === 'password' ? 'text' : 'password';
      });
    }
    if (els.savePin) els.savePin.addEventListener('click', () => { setPinFromInput(); });
    if (els.clearPin) els.clearPin.addEventListener('click', clearPinLock);
    if (els.pinForm) els.pinForm.addEventListener('submit', (e) => { e.preventDefault(); tryUnlockPin(); });

    els.saveKey.addEventListener('click', saveKey);
    els.testKey.addEventListener('click', testKey);
    els.forgetKey.addEventListener('click', () => {
      els.apiKeyInput.value = '';
      apiKey = '';
      try { localStorage.removeItem(KEY_STORE); } catch (e) { /* noop */ }
      updateKeyBanner();
      els.testResult.className = 'test-result';
      els.testResult.textContent = '키를 지웠어요.';
    });

    els.recall.addEventListener('click', () => {
      const now = Date.now();
      agents.forEach((a) => {
        a.calledUntil = now + 60000;
        a.nextDecide = now + 60000;
        goState(a, 'meet');
      });
      updateStaffCards();
      if (!els.input.value.trim()) insertMention('전체');
      els.stageTip.classList.add('hide');
      addMessage({ system: true, text: '📣 모두 회의실로 모였어요!' });
    });

    // 캔버스 클릭 → 캐릭터 선택
    els.canvas.addEventListener('click', (e) => {
      const rect = els.canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * WORLD_W;
      const y = ((e.clientY - rect.top) / rect.height) * WORLD_H;
      let best = null;
      let bd = 50;
      agents.forEach((a) => {
        const d = Math.hypot(a.x - x, a.y - 40 - y);
        if (d < bd) { bd = d; best = a; }
      });
      if (best) selectAgent(best.id, true);
      els.stageTip.classList.add('hide');
    });

    els.canvas.addEventListener('pointermove', (e) => {
      const rect = els.canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * WORLD_W;
      const y = ((e.clientY - rect.top) / rect.height) * WORLD_H;
      const hit = agents.some((a) => Math.hypot(a.x - x, a.y - 40 - y) < 46);
      els.canvas.style.cursor = hit ? 'pointer' : 'default';
    });

    // 시계
    const tickClock = () => {
      const d = new Date();
      els.clock.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      els.clock.title = nowStr();
    };
    tickClock();
    setInterval(tickClock, 15000);
  }

  /* ---------------- 15. 시작 ---------------- */

  function init() {
    initPinLock(); // v8.0 — PIN 잠금이 켜져 있으면 먼저 잠금 화면을 띄운다
    try {
      const raw = localStorage.getItem(CHAT_STORE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) chat = parsed.filter((m) => m && typeof m.text === 'string');
      }
    } catch (e) { chat = []; }

    loadBoard();

    consumeFeedParam(); // v7.0 — care.html?feed=... 로 열었으면 주소를 먼저 저장하고 주소창을 지운다

    autoSyncFeedOnLoad(); // 저장된 피드 주소가 있으면 백그라운드로 새 데이터 확인

    loadSprites(); // 동화책 스프라이트 미리 불러오기 (도착 전에는 이모지로 표시)
    buildStaffCards();
    buildChips();
    updateStaffCards();
    updateKeyBanner();
    renderYesterday();
    renderChatHistory();
    bindEvents();
    bindBoardEvents();
    wireMemoPanel(); // v7.8 — 📝 메모 탭 한 줄 입력 · 체크박스 · 삭제
    bindSwipeEvents();
    applyCareMode(); // v7.0 — 육아 전용 앱이면 헤더·탭바를 육아 화면에 맞게

    // 마지막으로 보던 탭으로 복귀
    let lastTab = 'office';
    try { lastTab = localStorage.getItem(TAB_STORE) || 'office'; } catch (e) { lastTab = 'office'; }
    setTab(lastTab, { keepScroll: true });

    // 초기 배치: 섞여 있게
    agents.forEach((a, i) => {
      const s = ['work', 'work', 'rest', 'idle', 'slack', 'work', 'meet', 'idle'][i];
      const p = seatFor(a, s);
      a.x = p.x; a.y = p.y;
      a.state = s;
      a.path = [];
      a.nextDecide = Date.now() + 6000 + Math.random() * 20000;
    });
    updateStaffCards();

    resizeCanvas();
    setTimeout(() => els.stageTip.classList.add('hide'), 9000);
    if (window.ResizeObserver) {
      new ResizeObserver(() => resizeCanvas()).observe(els.canvas);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }
    window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 250));

    requestAnimationFrame((now) => { lastFrame = now; frame(now); });
    setInterval(tickStats, 1000);
    startCareLiveClock(); // v7.4 — 육아 배너의 '○시간 ○분 전' · 수면 경과를 1분마다

    // v6.3 — 첫 화면·글꼴·스프라이트가 다 올라온 뒤에도 채팅을 맨 아래에 붙여 둔다
    pinChatBottom();
    window.addEventListener('load', pinChatBottom);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pinChatBottom).catch(() => {});

    // 서비스 워커 (오프라인 캐시)
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
