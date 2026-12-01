/**
 * 합동 비서실 — 구글 시트 피드 + 부부 양방향 동기화 (v8.0)
 * =========================================================
 * 시트 '시트1'
 *   A1 : 비서실 피드 JSON      (아침 브리핑·가계부 스크립트가 채우는 자리 — 건드리지 않음)
 *   B1 : 부부 공유 값 JSON     (careSharedState — 이 스크립트만 씀)
 *
 * doGet  : A1 의 피드를 읽어 그대로 돌려주고, B1 의 careSharedState 가 있으면 함께 실어 보낸다.
 *          → 두 폰 모두 이 주소 하나로 브리핑·가계부·육아·공유 값을 한 번에 받는다.
 * doPost : { action: 'updateCareState', careSharedState: {...} } 를 받아 B1 에 저장한다.
 *          '제작 완료(갱신)'를 누르거나 배우자가 둘째 아이 준비물을 체크하면
 *          각 폰이 여기로 POST 하고, 다음 피드 동기화 때 서로의 폰에 반영된다.
 *
 * [v8.0 비밀 토큰 — 선택]
 *   스크립트 속성에 FEED_TOKEN 을 넣어 두면 doGet·doPost 모두 token 이 맞아야 응답한다.
 *   설정 방법(편집기에서 한 번 실행):
 *       setFeedToken('원하는-비밀문자열')      // 잠금 켜기
 *       setFeedToken('')                      // 잠금 끄기
 *   · 토큰을 넣은 뒤에는 비서실 ⚙️ 설정의 '피드 비밀 토큰'에도 같은 값을 넣어 주세요.
 *   · 토큰이 비어 있으면 예전처럼 그대로 동작한다(무중단 전환).
 *
 * [적용 방법]
 *   1) 시트에서 확장 프로그램 → Apps Script 를 연다.
 *   2) 기존 코드를 이 파일 내용으로 바꿔 넣고 저장(Ctrl+S).
 *   3) 배포 → **배포 관리** → 지금 쓰는 배포의 ✏️(수정) → 버전 '새 버전' → 배포.
 *        (이렇게 하면 주소가 그대로라 비서실 설정과 배우자 링크를 다시 만들 필요가 없다.
 *         새 배포를 만들면 주소가 바뀌므로 설정의 피드 URL 도 함께 바꿔야 한다.)
 *      · 실행 계정: 나 · 액세스 권한: 모든 사용자
 *   4) 비서실 ⚙️ 설정의 '비공개 JSON 피드 URL' 이 그 주소인지 확인하고 저장.
 *   5) 한 번 setupCareCells() 를 실행해 B1 칸을 준비해 두면 좋다 (선택 — 없으면 첫 POST 때 자동으로 만든다)
 */

var SHEET_NAME = '시트1';
var FEED_CELL = 'A1';
var SHARED_CELL = 'B1';
var SHARED_MAX_LENGTH = 40000; // 셀 한 칸에 넣을 수 있는 길이 (JSON 이 너무 커지면 잘라 보관)
var TOKEN_PROP = 'FEED_TOKEN';

/* ---------------- 비밀 토큰 ---------------- */

/** 스크립트 속성의 FEED_TOKEN 을 읽는다 (없으면 빈 문자열 = 잠금 꺼짐). */
function feedToken_() {
  try {
    return String(PropertiesService.getScriptProperties().getProperty(TOKEN_PROP) || '').trim();
  } catch (err) {
    return '';
  }
}

/** 편집기에서 한 번 실행해 비밀 토큰을 걸거나(잠금) 지운다(해제). */
function setFeedToken(token) {
  var value = String(token == null ? '' : token).trim();
  var props = PropertiesService.getScriptProperties();
  if (value) {
    props.setProperty(TOKEN_PROP, value);
    return '피드 잠금을 켰습니다. (=설정의 "피드 비밀 토큰"에도 같은 값을 넣어 주세요)';
  }
  props.deleteProperty(TOKEN_PROP);
  return '피드 잠금을 껐습니다.';
}

/** 요청에 실린 토큰이 서버 토큰과 같은지 — 잠금이 꺼져 있으면 늘 통과. */
function tokenOk_(given) {
  var expected = feedToken_();
  if (!expected) return true;
  return String(given == null ? '' : given).trim() === expected;
}

function authError_() {
  return json_({ ok: false, error: '인증 토큰이 올바르지 않아요', authRequired: true });
}

/* ---------------- GET : 피드 + 공유 값 ---------------- */

function doGet(e) {
  var param = (e && e.parameter) || {};
  if (!tokenOk_(param.token)) return authError_();
  var sheet = feedSheet_();
  var feed = readJson_(sheet, FEED_CELL);
  if (!feed || typeof feed !== 'object') {
    return json_({ ok: false, error: '시트 ' + FEED_CELL + ' 에 피드 JSON 이 없어요. 비서실 피드 갱신을 먼저 실행해 주세요.' });
  }
  var shared = readJson_(sheet, SHARED_CELL);
  if (shared && typeof shared === 'object') feed.careSharedState = shared;
  return json_(feed);
}

/* ---------------- POST : 부부 공유 값 저장 ---------------- */

function doPost(e) {
  var body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'JSON 을 읽지 못했어요' });
  }
  var param = (e && e.parameter) || {};
  if (!tokenOk_(body && body.token != null ? body.token : param.token)) return authError_();
  if (!body || body.action !== 'updateCareState') {
    return json_({ ok: false, error: '알 수 없는 action 이에요: ' + (body && body.action) });
  }
  var incoming = body.careSharedState;
  if (!incoming || typeof incoming !== 'object') {
    return json_({ ok: false, error: 'careSharedState 가 비어 있어요' });
  }

  var lock = LockService.getScriptLock();
  try { lock.waitLock(5000); } catch (err) { /* 잠금을 못 잡아도 아래에서 한 번 더 확인한다 */ }

  try {
    var sheet = feedSheet_();
    var prev = readJson_(sheet, SHARED_CELL);
    var prevAt = (prev && Number(prev.updatedAt)) || 0;
    var nextAt = Number(incoming.updatedAt) || Date.now();

    // 더 새 기록을 옛 기록으로 덮지 않는다 (두 폰이 동시에 눌러도 순서가 뒤집히지 않게)
    if (prevAt && nextAt < prevAt) {
      return json_({ ok: true, kept: 'newer', updatedAt: prevAt, careSharedState: prev });
    }

    var payload = {
      version: 1,
      updatedAt: nextAt,
      savedAt: new Date().toISOString(),
      prepOverrides: (incoming.prepOverrides && typeof incoming.prepOverrides === 'object') ? incoming.prepOverrides : {},
      dubokState: (incoming.dubokState && typeof incoming.dubokState === 'object') ? incoming.dubokState : {}
    };
    var text = JSON.stringify(payload);
    if (text.length > SHARED_MAX_LENGTH) {
      return json_({ ok: false, error: '공유 값이 너무 커요 (' + text.length + '자)' });
    }
    sheet.getRange(SHARED_CELL).setValue(text);
    return json_({ ok: true, updatedAt: nextAt, careSharedState: payload });
  } finally {
    try { lock.releaseLock(); } catch (err) {}
  }
}

/* ---------------- 도우미 ---------------- */

function feedSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  return sheet || ss.getSheets()[0];
}

function readJson_(sheet, a1) {
  // getDisplayValue 는 칸 너비에 따라 잘려 보일 수 있어 실제 값을 쓴다
  var v = sheet.getRange(a1).getValue();
  var text = (v == null ? '' : String(v)).trim();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (err) {
    return null;
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * B1 칸을 미리 만들어 두는 함수 (선택).
 * 시트 편집기에서 한 번 실행하면 권한 승인 후 B1 에 빈 공유 값을 넣는다.
 */
function setupCareCells() {
  var sheet = feedSheet_();
  if (!readJson_(sheet, SHARED_CELL)) {
    sheet.getRange(SHARED_CELL).setValue(JSON.stringify({
      version: 1,
      updatedAt: 0,
      savedAt: new Date().toISOString(),
      prepOverrides: {},
      dubokState: {}
    }));
  }
  // B1 은 길어서 칸을 넓게, 줄바꿈 없이 두면 읽기 편하다
  sheet.getRange(SHARED_CELL).setWrap(false);
  return 'B1 준비 완료';
}
