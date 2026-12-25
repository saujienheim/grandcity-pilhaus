/* 천안아산역 그랑시티 필하우스 — 분양 안내 어시스턴트(AI) · 견본주택 모델하우스 방문예약 위젯
 * 외부 유료 API 없이 내장 규칙/키워드 기반으로 동작합니다.
 * 답변 데이터는 이 사이트 HTML(사업개요·입지·단지·평면·커뮤니티·분양안내)에 기록된 검증 정보만 사용합니다.
 */
(function () {
  "use strict";
  if (window.__phWidget) return;
  window.__phWidget = true;

  var TEL_HREF = "tel:15551903";
  var TEL_TEXT = "1555-1903";
  var RESERVE_URL = "https://naver.me/GVVFnUeY";
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/sinhwa9865@naver.com";
  var FORM_SUBJECT = "[그랑시티 필하우스] 새 방문예약 접수";
  var COMPLEX_NAME = "천안아산역 그랑시티 필하우스";
  var FALLBACK_TEXT = "문의하신 내용은 현재 안내 자료에서 확인되지 않습니다. 실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다.";

  var ICON_SPARK = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3l1.9 5.3L19 10.2l-5.1 1.9L12 17.4l-1.9-5.3L5 10.2l5.1-1.9L12 3z" fill="currentColor"/><path d="M18.6 15.2l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" fill="currentColor" opacity=".65"/></svg>';
  var ICON_SPARKLE = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 0c.72 6.62 4.66 10.56 12 12-7.34 1.44-11.28 5.38-12 12-.72-6.62-4.66-10.56-12-12C7.34 10.56 11.28 6.62 12 0z" fill="currentColor"/></svg>';
  var AVATAR_SRC = "assets/ai-bot-cutout.webp";
  var ICON_PHONE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  var ICON_PHONE_LG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_MIC = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.8" width="6" height="10.6" rx="3"/><path d="M5.2 11a6.8 6.8 0 0 0 13.6 0"/><path d="M12 17.8v3.2"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5.5"/><path d="M5.8 11.7L12 5.5l6.2 6.2"/></svg>';

  /* ───────── 상담 지식 데이터 (사이트 HTML 기록 기준) ───────── */
  var TOPICS = [
    { id: "price", label: "분양가가 궁금해요" },
    { id: "contract", label: "계약금·납부 조건" },
    { id: "area", label: "84·103㎡ 타입별 차이" },
    { id: "option", label: "발코니 확장비" },
    { id: "schedule", label: "분양 일정·입주 시기" },
    { id: "dongho", label: "동·호수·세대 배치" },
    { id: "location", label: "입지·교통·학군" },
    { id: "visit", label: "견본주택 방문·위치" }
  ];

  var KB = [
    {
      id: "greet",
      keys: ["안녕", "하이", "반가", "헬로", "hello"],
      text: "안녕하세요! 천안아산역 그랑시티 필하우스 분양 안내 어시스턴트입니다.\n아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요."
    },
    {
      id: "price",
      topic: "분양가",
      keys: ["분양가", "분양 금액", "분양금액", "공급금액", "가격", "얼마", "금액", "시세", "평당", "84a", "84b", "84c", "84d", "103a", "103b"],
      text: "입주자모집공고(2026.10.08) 기준 타입별 공급금액(최저~최고)입니다.\n• 전용 84㎡: 4억 5,330만 ~ 4억 8,290만원\n• 전용 103㎡: 5억 3,840만 ~ 6억 2,440만원\n• 84A(558세대): 4억 5,530만 ~ 4억 8,060만원\n• 84B(244세대): 4억 5,770만 ~ 4억 8,290만원\n• 84C(243세대): 4억 5,330만 ~ 4억 7,840만원\n• 84D(237세대): 4억 5,400만 ~ 4억 7,930만원\n• 103A(51세대): 5억 3,840만 ~ 6억 2,230만원\n• 103B(47세대): 5억 4,110만 ~ 6억 2,440만원\n공급금액은 1층 최저가~16층 이상 최고가 기준이며 층·향에 따라 달라질 수 있습니다. 취득세 등 부대비용과 발코니 확장비 등 유상옵션은 별도입니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "contract",
      topic: "계약금·납부 조건",
      keys: ["계약금", "계약 조건", "계약조건", "납부", "납부 조건", "납부조건", "중도금", "잔금", "분납", "2차 계약금", "납부일"],
      text: "분양대금 납부 조건은 계약금 5% · 중도금 60% · 잔금 35%입니다.\n• 계약금 5%: 계약 시 500만원, 2차 계약금 2026.12.11\n• 중도금 60%: 10%씩 6회 (2027.03.22 · 2027.07.20 · 2027.11.22 · 2028.04.20 · 2028.09.20 · 2029.02.20)\n• 잔금 35%: 입주 시\n납부 일정·금액은 공식 홈페이지 공급안내 및 입주자모집공고 기준이며, 세부 사항은 1555-1903 또는 모델하우스 방문예약으로 확인해 주세요."
    },
    {
      id: "area",
      topic: "면적·타입",
      keys: ["면적", "평면", "평수", "평형", "전용", "전용면적", "공급면적", "계약면적", "구조", "타입", "타입별", "84", "103", "평면도", "차이"],
      text: "전용 84㎡ 4타입(84A~84D)과 전용 103㎡ 2타입(103A·103B), 총 6개 타입입니다.\n• 84A: 전용 84.7493㎡ · 공급 113.7053㎡ · 계약 173.5148㎡ · 단지 내 626세대(이번 분양 558세대)\n• 84B: 전용 84.9394㎡ · 공급 112.1241㎡ · 계약 172.0677㎡ · 단지 내 263세대(이번 분양 244세대)\n• 84C: 전용 84.8936㎡ · 공급 115.4173㎡ · 계약 175.3286㎡ · 단지 내 272세대(이번 분양 243세대)\n• 84D: 전용 84.9855㎡ · 공급 115.7507㎡ · 계약 175.7269㎡ · 단지 내 275세대(이번 분양 237세대)\n• 103A: 전용 103.9572㎡ · 공급 137.7130㎡ · 계약 211.0779㎡ · 51세대\n• 103B: 전용 103.9213㎡ · 공급 135.3774㎡ · 계약 208.7170㎡ · 47세대\n타입별 평면도는 페이지의 '전용 84·103㎡ 6개 타입 평면도'에서 크게 보실 수 있습니다. 단지 내 세대수는 임대 154세대를 포함한 전체 기준입니다."
    },
    {
      id: "option",
      topic: "발코니 확장비",
      keys: ["옵션", "발코니", "확장", "확장비", "유상", "마감", "유상옵션", "발코니 확장"],
      text: "발코니 확장비는 타입별 별도 금액입니다.\n• 84A 1,500만원 · 84B 1,700만원 · 84C 1,200만원 · 84D 1,400만원\n• 103A 1,900만원 · 103B 2,000만원\n취득세 등 부대비용 및 유상옵션은 별도입니다. 세부 유상옵션 품목과 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "schedule",
      topic: "분양 일정",
      keys: ["일정", "청약", "청약일", "접수", "당첨", "발표", "계약일", "모집공고", "공고", "특별공급", "일반공급", "순위", "입주", "입주일", "입주시기", "언제", "개관"],
      text: "입주자모집공고(2026.10.08) 기준 분양 일정입니다.\n• 2026.10.08 입주자모집공고 · 10.16 견본주택 개관\n• 2026.10.19 특별공급 접수 · 10.20 일반공급 1순위 접수 · 10.21 일반공급 2순위 접수\n• 2026.10.27 당첨자 발표 · 10.29~11.02 당첨자 서류접수 · 11.09~11.11 정당계약\n• 입주 예정: 2029년 8월 (정확한 입주일자는 추후 통보)\n청약 일정은 종료되었습니다. 현재 분양 조건과 잔여 세대는 실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "dongho",
      topic: "동·호수·세대",
      keys: ["동호수", "동·호수", "호수", "동호", "몇동", "몇층", "층수", "최고층", "고층", "저층", "세대수", "총세대", "규모", "배치", "동 배치", "14개동", "임대"],
      text: "지하 2층~지상 28층 아파트 14개동, 총 1,534세대입니다. 이 중 임대 154세대를 제외한 일반분양은 1,380세대(특별공급 716 · 일반공급 664)입니다.\n• 타입별 일반분양 세대수: 84A 558 · 84B 244 · 84C 243 · 84D 237 · 103A 51 · 103B 47\n단지 배치도와 동호수 배치도는 페이지의 '단지 배치도 · 동호수'에서 탭하여 크게 확인하실 수 있습니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "location",
      topic: "입지·교통",
      keys: ["입지", "교통", "지하철", "ktx", "srt", "천안아산역", "아산역", "탕정역", "전철", "학교", "학군", "초등학교", "유치원", "설화", "이순신고", "충남외고", "갤러리아", "이마트", "모다아울렛", "배방터미널", "삼성전자", "산업단지", "아산디스플레이", "세교", "신방신흥", "개발", "번영로", "고속도로", "입지환경", "프리미엄", "둘레길", "천안천"],
      text: "천안아산역 남측 휴대지구 1블록, KTX·SRT 천안아산역 생활권입니다.\n• 교통: KTX·SRT 천안아산역, 수도권 전철 1호선 아산역·탕정역, 번영로, 당진청주고속도로(아산~천안), 광역복합환승센터(예정)\n• 생활: 갤러리아백화점(센터시티), 이마트 트레이더스, 이마트 천안점, 모다아울렛, 배방터미널\n• 교육: 단지 인근 유치원·초등학교(2029년 개교 예정), 설화중·설화고·이순신고·충남외고\n• 산업·개발: 아산디스플레이시티1·2 일반산업단지, 삼성전자 온양사업장(HBM 첨단 패키징 공장 중심), 세교지구(예정)·신방신흥지구, AI 특화 시범도시 추진(불당·탕정·배방 1단계)\n• 휴대지구 그랑시티 약 4,500세대 중 1BL 1,534세대\n입지·개발·학교 등 외부 계획사항은 관계기관의 인·허가에 따라 변경·지연·취소될 수 있습니다."
    },
    {
      id: "visit",
      topic: "방문·위치",
      keys: ["방문예약", "방문 예약", "예약", "방문", "견본주택", "견본", "모델하우스", "홍보관", "오시는길", "찾아오는", "위치", "주소", "불당동", "1413", "상담시간", "몇시", "방문신청"],
      text: "견본주택은 충청남도 천안시 서북구 불당동 1413 (천안아산역 인근)에 있습니다.\n• 사업 현장: 충청남도 아산시 배방읍 휴대지구 공동1블럭 — 견본주택과 사업 현장은 서로 다른 위치입니다.\n• 견본주택 개관: 2026.10.16\n견본주택 방문예약은 아래 <b>견본주택 방문예약</b> 버튼에서 바로 신청하실 수 있고, 전화 상담은 1555-1903입니다. 운영 시간 등 방문 전 세부 사항은 1555-1903으로 확인해 주세요."
    },
    {
      id: "community",
      topic: "커뮤니티",
      keys: ["커뮤니티", "수영장", "실내수영장", "피트니스", "골프", "골프연습장", "gx", "요가", "필라테스", "작은도서관", "독서실", "공유오피스", "다목적실", "주민회의실", "게스트하우스", "필카페", "시니어센터", "다함께", "돌봄", "어린이집", "조경", "수경시설", "중앙광장", "놀이터", "시설"],
      text: "커뮤니티센터에는 피트니스, 골프연습장, GX룸·요가, 수영장, 필라테스, 작은도서관, 독서실/공유오피스, 다목적실/주민회의실, 관리사무소, 게스트하우스와 필카페가 계획돼 있습니다.\n• 별도: 시니어센터, 다함께 돌봄센터, 어린이집\n• 단지 조경: 중앙광장, 조경특화 수경시설, 어린이 놀이터, 단지 내 녹지, 천안천과 공원\n구성·운영 방식은 인허가 및 시공 상황에 따라 변경될 수 있으며, 집기류는 제공되지 않습니다."
    },
    {
      id: "system",
      topic: "스페셜 시스템",
      keys: ["시스템", "스마트", "공기청정", "환기", "전기차", "홈 컨트롤", "원패스", "주차유도", "태양광", "led", "대기전력", "도어폰", "cctv", "차량번호", "주차", "안전", "친환경", "에너지", "스페셜"],
      text: "스페셜 시스템은 4개 분야로 구성됩니다.\n• HEALTH & ENVIRONMENT: 세대 공기청정 시스템, 지하주차장 CO센서 자동환기, 전기차 충전설비\n• CONVENIENCE: 홈 컨트롤 시스템, 원패스 시스템, 주차유도 시스템\n• ENERGY SAVING: LED 조명, 대기전력 차단, 친환경 태양광 발전시스템\n• SAFETY: 안심형 도어폰, 차량번호인식 주차관제, 고화질 CCTV"
    },
    {
      id: "complex",
      topic: "사업개요",
      keys: ["사업개요", "시행", "시공", "시공사", "건설사", "한성개발", "한성건설", "대지면적", "건축면적", "연면적", "주택형", "브랜드", "그랑시티", "휴대지구", "사업명", "주차대수"],
      text: "천안아산역 그랑시티 필하우스 1BL 사업개요입니다.\n• 위치: 충청남도 아산시 배방읍 휴대지구 공동1블럭(34블럭2롯트, 2-1롯트)\n• 규모: 지하 2층~지상 28층 아파트 14개동 및 부대시설, 총 1,534세대(일반분양 1,380세대)\n• 주택형: 전용 84㎡ 4타입 · 103㎡ 2타입 (총 6개 타입)\n• 대지면적 83,312.0000㎡ · 건축면적 13,200.7997㎡ · 연면적 272,095.9335㎡\n• 주차대수: 아파트 2,228대 (근린생활시설 포함 총 2,245대)\n• 시행·시공: 한성개발(주) · 한성건설(주) · 입주예정: 2029년 8월 예정"
    },
    {
      id: "leftover",
      topic: "잔여 세대",
      keys: ["잔여", "남은", "가능 세대", "가능세대", "분양중", "계약 가능", "계약가능", "현황", "남아", "남았", "선착순", "추가 모집", "추가모집"],
      text: "청약 일정은 종료되었습니다. 현재 분양 조건과 잔여 세대는 분양 문의로 확인하시기 바랍니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "contact",
      topic: "문의",
      keys: ["전화", "번호", "문의", "연락", "상담", "1555", "1903", "대표번호"],
      text: "분양문의·방문예약 대표번호는 1555-1903입니다. 전화 상담 또는 모델하우스 방문예약으로 분양 조건과 세부 사항을 안내해 드립니다."
    }
  ];

  function kbById(id) {
    for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i];
    return null;
  }
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/\s+/g, "");
  }
  function answerFor(q) {
    var n = normalize(q);
    if (!n) return null;
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var e = KB[i], score = 0;
      for (var j = 0; j < e.keys.length; j++) {
        var k = normalize(e.keys[j]);
        if (k && n.indexOf(k) !== -1) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = e; }
    }
    return bestScore > 0 ? best : null;
  }

  /* ───────── DOM 구성 ───────── */
  var root = document.createElement("div");
  root.className = "ph-root";
  root.id = "phRoot";
  root.innerHTML = [
    '<button type="button" class="ph-fab" id="phFab" aria-haspopup="dialog" aria-controls="phBotModal" aria-expanded="false" aria-label="24시간 대기중 · 분양 안내 AI 어시스턴트 열기">',
      '<span class="ph-fab-top"><img src="' + AVATAR_SRC + '" alt="" width="64" height="77"></span>',
      '<span class="ph-fab-sparkle ph-sp1" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="ph-fab-sparkle ph-sp2" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="ph-fab-sparkle ph-sp3" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="ph-fab-txt"><span class="ph-fab-sheen" aria-hidden="true"></span><small><i class="ph-fab-live" aria-hidden="true"></i>24시간 대기중!</small><strong>AI 상담</strong></span>',
    '</button>',

    '<div class="ph-bot-modal" id="phBotModal" role="dialog" aria-modal="true" aria-labelledby="phBotTitle" hidden>',
      '<div class="ph-bot-backdrop" data-ph-close-bot></div>',
      '<section class="ph-bot-panel" id="phBotPanel" tabindex="-1">',
        '<header class="ph-bot-head">',
          '<div class="ph-bot-id">',
            '<span class="ph-bot-avatar"><img src="' + AVATAR_SRC + '" alt="" width="38" height="46"></span>',
            '<div class="ph-bot-brand"><span class="ph-bot-eyebrow">CHEONAN ASAN STATION · PILHAUS 1BL</span><strong id="phBotTitle">분양 안내 어시스턴트</strong></div>',
          '</div>',
          '<button type="button" class="ph-x" data-ph-close-bot aria-label="분양 안내 어시스턴트 닫기">×</button>',
        '</header>',
        '<div class="ph-util-bar">',
          '<button type="button" class="ph-util" id="phVoiceToggle" role="switch" aria-checked="false"><span>음성 안내</span><span class="ph-switch" aria-hidden="true"></span><span class="ph-state" id="phVoiceState">꺼짐</span></button>',
          '<span class="ph-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="ph-util" id="phNewChat">대화 초기화</button>',
          '<span class="ph-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="ph-util" id="phPrevQ">이전 질문</button>',
          '<button type="button" class="ph-util gold" data-ph-open-visit>방문예약</button>',
        '</div>',
        '<div class="ph-topics"><div class="ph-topics-label">자주 찾는 질문</div><div class="ph-topic-grid" id="phTopicGrid"></div></div>',
        '<div class="ph-chat" id="phChat" aria-live="polite"></div>',
        '<div class="ph-bot-foot">',
          '<div class="ph-composer">',
            '<input class="ph-input" id="phInput" type="text" autocomplete="off" placeholder="궁금한 내용을 입력해 주세요" aria-label="질문 입력">',
            '<button type="button" class="ph-c-btn ph-mic" id="phMic" aria-label="음성 입력">' + ICON_MIC + '</button>',
            '<button type="button" class="ph-c-btn send" id="phSend" aria-label="전송">' + ICON_SEND + '</button>',
          '</div>',
          '<p class="ph-foot-note">개인정보를 입력하지 마세요. 음성 입력은 브라우저의 음성 인식을 이용합니다.</p>',
        '</div>',
      '</section>',
    '</div>',

    '<div class="ph-visit-modal" id="phVisitModal" role="dialog" aria-modal="true" aria-labelledby="phVisitTitle" hidden>',
      '<div class="ph-visit-backdrop" data-ph-close-visit></div>',
      '<section class="ph-visit-panel" id="phVisitPanel" tabindex="-1">',
        '<div class="ph-vm-grip" aria-hidden="true"></div>',
        '<header class="ph-vm-head">',
          '<div class="ph-vm-heading">',
            '<span class="ph-vm-eyebrow">MODEL HOUSE PRIVATE TOUR</span>',
            '<h3 class="ph-vm-title" id="phVisitTitle">견본주택 사전 방문 예약</h3>',
            '<p class="ph-vm-sub">1:1 맞춤 상담 · 천안아산역 그랑시티 필하우스</p>',
          '</div>',
          '<button type="button" class="ph-x ph-vm-close" data-ph-close-visit aria-label="방문예약 닫기">×</button>',
        '</header>',
        '<ol class="ph-steps" aria-label="예약 진행 단계">',
          '<li class="ph-step is-active" data-step="1" aria-current="step"><span class="ph-step-no">1</span><span class="ph-step-txt">일시 선택</span></li>',
          '<li class="ph-step-line" aria-hidden="true"></li>',
          '<li class="ph-step" data-step="2"><span class="ph-step-no">2</span><span class="ph-step-txt">예약자 정보</span></li>',
        '</ol>',
        '<div class="ph-vm-body" id="phVisitBody">',
          '<section class="ph-vm-step" id="phStep1" aria-label="1단계 일시 선택">',
            '<div class="ph-cal">',
              '<div class="ph-cal-head">',
                '<button type="button" class="ph-cal-nav" id="phCalPrev" aria-label="이전 달">‹</button>',
                '<strong class="ph-cal-month" id="phCalLabel">2026년 12월</strong>',
                '<button type="button" class="ph-cal-nav" id="phCalNext" aria-label="다음 달">›</button>',
              '</div>',
              '<div class="ph-cal-dow" aria-hidden="true"><span class="sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="sat">토</span></div>',
              '<div class="ph-cal-grid" id="phCalGrid" role="group" aria-label="방문 날짜 선택"></div>',
            '</div>',
            '<div class="ph-time-wrap" id="phTimeWrap">',
              '<div class="ph-time-group">',
                '<div class="ph-time-label"><span class="ph-time-label-en">AM</span>오전</div>',
                '<div class="ph-time-grid" id="phTimeAm" role="group" aria-label="오전 시간 선택"></div>',
              '</div>',
              '<div class="ph-time-group">',
                '<div class="ph-time-label"><span class="ph-time-label-en">PM</span>오후</div>',
                '<div class="ph-time-grid" id="phTimePm" role="group" aria-label="오후 시간 선택"></div>',
              '</div>',
            '</div>',
            '<p class="ph-vm-err" id="phStep1Err" role="alert"></p>',
            '<button type="button" class="ph-vm-primary" id="phStep1Next" disabled>다음 · 예약자 정보 입력</button>',
          '</section>',
          '<section class="ph-vm-step" id="phStep2" aria-label="2단계 예약자 정보" hidden>',
            '<div class="ph-pickbar">',
              '<div class="ph-pickbar-txt"><span class="ph-pickbar-label">선택한 일시</span><strong id="phPickSummary">—</strong></div>',
              '<button type="button" class="ph-pickbar-change" id="phPickChange">변경</button>',
            '</div>',
            '<form id="phVisitForm" novalidate>',
              '<div class="ph-hp" aria-hidden="true"><label for="phHoney">회사명</label><input id="phHoney" name="_honey" type="text" tabindex="-1" autocomplete="off"></div>',
              '<div class="ph-ul-field" id="phFName">',
                '<label for="phName">예약자 성함</label>',
                '<input id="phName" type="text" placeholder="성함을 입력해 주세요" autocomplete="name" maxlength="20">',
              '</div>',
              '<div class="ph-ul-field" id="phFPhone">',
                '<label for="phPhone">휴대폰 번호</label>',
                '<input id="phPhone" type="tel" inputmode="numeric" placeholder="010-0000-0000" autocomplete="tel" maxlength="13">',
              '</div>',
              '<label class="ph-consent-v2" for="phAgree">',
                '<input type="checkbox" id="phAgree">',
                '<span class="ph-chk" aria-hidden="true"></span>',
                '<span class="ph-consent-txt">방문 상담 안내를 위한 개인정보 수집·이용에 동의합니다.</span>',
              '</label>',
              '<p class="ph-vm-err" id="phErr" role="alert"></p>',
              '<div class="ph-vm-actions">',
                '<button type="button" class="ph-vm-back" id="phStep2Back">이전</button>',
                '<button type="submit" class="ph-vm-primary ph-vm-submit" id="phSubmitBtn">사전 방문예약 접수하기</button>',
              '</div>',
            '</form>',
          '</section>',
          '<section class="ph-vm-step ph-done" id="phStep3" aria-label="예약 접수 확인" hidden>',
            '<div class="ph-done-ic" id="phDoneIc"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg></div>',
            '<h4 class="ph-done-title" id="phDoneTitle">방문예약이 접수되었습니다.</h4>',
            '<p class="ph-done-sub" id="phDoneSub">확인 후 대표번호 1555-1903으로 안내 연락드리겠습니다.</p>',
            '<div class="ph-summary"><div><span>방문 희망일</span><b id="phSumDate"></b></div><div><span>방문 희망시간</span><b id="phSumTime"></b></div><div><span>예약자 성함</span><b id="phSumName"></b></div><div><span>연락처</span><b id="phSumPhone"></b></div></div>',
            '<a class="ph-done-go" id="phGoReserve" href="' + TEL_HREF + '">' + ICON_PHONE + '전화 문의 · ' + TEL_TEXT + '</a>',
            '<button type="button" class="ph-done-copy" id="phRetry" hidden>다시 시도</button>',
            '<p class="ph-done-note" id="phDoneNote" hidden></p>',
            '<button type="button" class="ph-done-back" id="phBackEdit" hidden>일정 수정하기</button>',
            '<button type="button" class="ph-done-close" id="phDoneClose" data-ph-close-visit>닫기</button>',
          '</section>',
        '</div>',
      '</section>',
    '</div>'
  ].join("");
  document.body.appendChild(root);

  var fabBtn = root.querySelector("#phFab");
  var botModal = root.querySelector("#phBotModal");
  var panel = root.querySelector("#phBotPanel");
  var chatEl = root.querySelector("#phChat");
  var topicGrid = root.querySelector("#phTopicGrid");
  var inputEl = root.querySelector("#phInput");
  var sendBtn = root.querySelector("#phSend");
  var micBtn = root.querySelector("#phMic");
  var newChatBtn = root.querySelector("#phNewChat");
  var prevBtn = root.querySelector("#phPrevQ");
  var voiceToggle = root.querySelector("#phVoiceToggle");
  var voiceState = root.querySelector("#phVoiceState");

  var visitModal = root.querySelector("#phVisitModal");
  var visitPanel = root.querySelector("#phVisitPanel");
  var visitBody = root.querySelector("#phVisitBody");
  var stepsEl = root.querySelector(".ph-steps");
  var step1El = root.querySelector("#phStep1");
  var step2El = root.querySelector("#phStep2");
  var step3El = root.querySelector("#phStep3");
  var form = root.querySelector("#phVisitForm");
  var nameField = root.querySelector("#phFName");
  var phoneField = root.querySelector("#phFPhone");
  var nameInput = root.querySelector("#phName");
  var phoneInput = root.querySelector("#phPhone");
  var agreeInput = root.querySelector("#phAgree");
  var errEl = root.querySelector("#phErr");
  var step1Err = root.querySelector("#phStep1Err");
  var calPrev = root.querySelector("#phCalPrev");
  var calNext = root.querySelector("#phCalNext");
  var calLabel = root.querySelector("#phCalLabel");
  var calGrid = root.querySelector("#phCalGrid");
  var timeWrap = root.querySelector("#phTimeWrap");
  var timeAm = root.querySelector("#phTimeAm");
  var timePm = root.querySelector("#phTimePm");
  var pickSummary = root.querySelector("#phPickSummary");
  var pickChange = root.querySelector("#phPickChange");
  var step1Next = root.querySelector("#phStep1Next");
  var step2Back = root.querySelector("#phStep2Back");
  var doneIc = root.querySelector("#phDoneIc");
  var doneTitle = root.querySelector("#phDoneTitle");
  var doneSub = root.querySelector("#phDoneSub");
  var sumName = root.querySelector("#phSumName");
  var sumPhone = root.querySelector("#phSumPhone");
  var sumDate = root.querySelector("#phSumDate");
  var sumTime = root.querySelector("#phSumTime");
  var goReserve = root.querySelector("#phGoReserve");
  var backEdit = root.querySelector("#phBackEdit");
  var retryBtn = root.querySelector("#phRetry");
  var doneNote = root.querySelector("#phDoneNote");
  var honeyInput = root.querySelector("#phHoney");
  var submitBtn = root.querySelector("#phSubmitBtn");

  /* 주제 버튼 */
  TOPICS.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ph-topic";
    b.setAttribute("data-topic", t.id);
    b.textContent = t.label;
    topicGrid.appendChild(b);
  });

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ───────── 날짜 유틸 ───────── */
  var DOW = ["일", "월", "화", "수", "목", "금", "토"];
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  var TODAY = startOfDay(new Date());
  function ymd(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function parseISO(s) {
    var p = String(s || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso;
    return d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + DOW[d.getDay()] + ")";
  }

  function fmtShortDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso || "";
    return d.getFullYear() + "." + pad2(d.getMonth() + 1) + "." + pad2(d.getDate()) + " (" + DOW[d.getDay()] + ")";
  }

  /* ───────── AI 상담사 ───────── */
  var askedStack = [];
  var voiceOn = false;

  function renderAnswer(text) {
    var lines = String(text).split("\n");
    var out = "";
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (l.indexOf("• ") === 0) out += '<span class="ph-li">' + l.slice(2) + "</span>";
      else out += '<span class="ph-line">' + l + "</span>";
    }
    out += '<span class="ph-actions"><a class="ph-act" href="' + TEL_HREF + '">' + ICON_PHONE + "전화 상담 " + TEL_TEXT + '</a><button type="button" class="ph-act visit" data-ph-open-visit>견본주택 방문예약</button></span>';
    return out;
  }
  function plainText(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }
  function speakIfOn(html) {
    if (!voiceOn) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(plainText(html));
      u.lang = "ko-KR";
      u.rate = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* noop */ }
  }
  function addMsg(role, content) {
    var d = document.createElement("div");
    d.className = "ph-msg " + role;
    if (role === "user") d.textContent = content;
    else d.innerHTML = content;
    chatEl.appendChild(d);
    chatEl.scrollTop = chatEl.scrollHeight;
    if (role === "bot") speakIfOn(content);
    return d;
  }
  function setActiveTopic(id) {
    var btns = topicGrid.querySelectorAll(".ph-topic");
    for (var i = 0; i < btns.length; i++) {
      if (id && btns[i].getAttribute("data-topic") === id) btns[i].classList.add("active");
      else btns[i].classList.remove("active");
    }
  }
  function askText(q, opts) {
    q = (q || "").trim();
    if (!q) return;
    opts = opts || {};
    addMsg("user", q);
    panel.classList.add("chatting");
    var entry = opts.topicId ? kbById(opts.topicId) : answerFor(q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    if (!opts.noPush) askedStack.push({ q: q, topicId: opts.topicId || null });
    setActiveTopic(opts.topicId || null);
  }
  function greet() {
    addMsg("bot", "안녕하세요! 천안아산역 그랑시티 필하우스 <b>분양 안내 어시스턴트</b>입니다.<br>아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요. 24시간 언제든 안내해 드립니다.<br>실시간 잔여 동·호수와 세부 조건도 " + TEL_TEXT + " 또는 방문예약으로 바로 확인하실 수 있습니다.");
  }

  topicGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".ph-topic") : null;
    if (!b) return;
    askText(b.textContent, { topicId: b.getAttribute("data-topic") });
  });

  function submitInput() {
    var q = inputEl.value.trim();
    if (!q) { try { inputEl.focus(); } catch (e) {} return; }
    inputEl.value = "";
    askText(q);
  }
  sendBtn.addEventListener("click", submitInput);
  inputEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); submitInput(); }
  });

  newChatBtn.addEventListener("click", function () {
    chatEl.innerHTML = "";
    askedStack = [];
    panel.classList.remove("chatting");
    setActiveTopic(null);
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    greet();
  });

  prevBtn.addEventListener("click", function () {
    if (!askedStack.length) {
      addMsg("bot", "아직 이전 질문 내역이 없습니다. 위 주제 버튼을 누르거나 궁금한 내용을 입력해 보세요.");
      return;
    }
    var item = askedStack.length >= 2 ? askedStack[askedStack.length - 2] : askedStack[askedStack.length - 1];
    panel.classList.add("chatting");
    addMsg("user", "이전 질문 · " + item.q);
    var entry = item.topicId ? kbById(item.topicId) : answerFor(item.q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    setActiveTopic(item.topicId || null);
  });

  /* 음성 상담 토글 (Web Speech Synthesis) */
  voiceToggle.addEventListener("click", function () {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      addMsg("bot", "이 브라우저에서는 음성 안내(답변 읽어주기)를 지원하지 않습니다.");
      return;
    }
    voiceOn = !voiceOn;
    voiceToggle.setAttribute("aria-checked", voiceOn ? "true" : "false");
    voiceState.textContent = voiceOn ? "켜짐" : "꺼짐";
    if (!voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    else addMsg("bot", "음성 안내를 켰습니다. 이제 답변을 소리로 읽어 드립니다.");
  });

  /* 음성 입력 (Web Speech API SpeechRecognition) */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognizer = null;
  var listening = false;
  function setListening(on) {
    listening = on;
    micBtn.classList.toggle("listening", on);
    micBtn.setAttribute("aria-label", on ? "음성 입력 중지" : "음성 입력");
  }
  micBtn.addEventListener("click", function () {
    if (!SR) {
      addMsg("bot", "이 브라우저에서는 음성 입력을 지원하지 않습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      return;
    }
    if (listening) { try { recognizer && recognizer.stop(); } catch (e) {} return; }
    try {
      recognizer = new SR();
      recognizer.lang = "ko-KR";
      recognizer.interimResults = false;
      recognizer.maxAlternatives = 1;
      recognizer.onstart = function () { setListening(true); };
      recognizer.onresult = function (ev) {
        var text = "";
        try { text = ev.results[0][0].transcript || ""; } catch (e) {}
        text = text.trim();
        if (text) { inputEl.value = text; askText(text); inputEl.value = ""; }
      };
      recognizer.onerror = function (ev) {
        setListening(false);
        if (ev && ev.error === "not-allowed") addMsg("bot", "마이크 권한이 필요합니다. 브라우저의 마이크 권한을 허용한 뒤 다시 눌러 주세요.");
        else addMsg("bot", "음성 입력을 사용할 수 없습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      };
      recognizer.onend = function () { setListening(false); };
      recognizer.start();
    } catch (e) {
      setListening(false);
      addMsg("bot", "음성 입력을 시작하지 못했습니다. 키보드로 궁금한 내용을 입력해 주세요.");
    }
  });

  /* ───────── 모달 열기/닫기 ───────── */
  function hideMenu() {
    var mo = document.getElementById("menuOverlay");
    if (mo && !mo.hidden) {
      mo.hidden = true;
      document.body.classList.remove("menu-open");
      var mb = document.getElementById("menuBtn");
      if (mb) mb.setAttribute("aria-expanded", "false");
    }
  }
  function syncLock() {
    var locked = !botModal.hidden || !visitModal.hidden;
    if (locked) document.body.classList.add("ph-lock");
    else document.body.classList.remove("ph-lock");
  }
  function openBot() {
    visitModal.hidden = true;
    hideMenu();
    botModal.hidden = false;
    fabBtn.setAttribute("aria-expanded", "true");
    syncLock();
    chatEl.scrollTop = chatEl.scrollHeight;
    try { panel.focus({ preventScroll: true }); } catch (e) { try { panel.focus(); } catch (e2) {} }
  }
  function closeBot() {
    if (botModal.hidden) return;
    botModal.hidden = true;
    fabBtn.setAttribute("aria-expanded", "false");
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (listening && recognizer) { try { recognizer.stop(); } catch (e) {} }
    syncLock();
  }
  function openVisit() {
    closeBot();
    hideMenu();
    if (completed) resetVisitForm();
    visitModal.hidden = false;
    syncLock();
    try { visitPanel.focus({ preventScroll: true }); } catch (e) { try { visitPanel.focus(); } catch (e2) {} }
  }
  function closeVisit() {
    if (visitModal.hidden) return;
    visitModal.hidden = true;
    syncLock();
  }

  fabBtn.addEventListener("click", function () {
    if (botModal.hidden) openBot(); else closeBot();
  });
  root.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("[data-ph-open-visit]")) { e.preventDefault(); openVisit(); return; }
    if (t.closest("[data-ph-close-bot]")) { e.preventDefault(); closeBot(); return; }
    if (t.closest("[data-ph-close-visit]")) { e.preventDefault(); closeVisit(); return; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!visitModal.hidden) closeVisit();
    else if (!botModal.hidden) closeBot();
  });

  /* 기존 페이지의 방문예약 링크는 방문예약 모달로 연결 (위젯 내부 링크는 제외) */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    if (root.contains(a)) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("naver.me/GVVFnUeY") !== -1) {
      e.preventDefault();
      openVisit();
    }
  });

  /* ───────── 방문예약 폼 v2 (2단계 위저드 + 접수 확인) ───────── */
  var selDate = "";
  var selTime = "";
  var completed = false;
  var currentStep = 1;
  var lastCopyStr = "";
  var submitting = false;
  var viewYear = TODAY.getFullYear();
  var viewMonth = TODAY.getMonth();
  var MAX_MONTHS = 6;
  var AM_SLOTS = ["10:00", "11:00", "12:00"];
  var PM_SLOTS = ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  function fmtPhone(d) {
    if (d.indexOf("02") === 0) {
      if (d.length > 6) return d.slice(0, 2) + "-" + d.slice(2, 6) + "-" + d.slice(6, 10);
      if (d.length > 2) return d.slice(0, 2) + "-" + d.slice(2);
      return d;
    }
    if (d.length > 7) return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7, 11);
    if (d.length > 3) return d.slice(0, 3) + "-" + d.slice(3);
    return d;
  }
  phoneInput.addEventListener("input", function () {
    var d = phoneInput.value.replace(/\D/g, "").slice(0, 11);
    phoneInput.value = fmtPhone(d);
  });

  function fmtPick(iso, time) {
    return fmtShortDate(iso) + " · " + time;
  }
  function monthIdx(y, m) { return y * 12 + m; }

  function buildTimeButtons() {
    timeAm.innerHTML = "";
    timePm.innerHTML = "";
    [[timeAm, AM_SLOTS], [timePm, PM_SLOTS]].forEach(function (pair) {
      var box = pair[0], slots = pair[1];
      slots.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "ph-time-btn";
        b.setAttribute("data-time", t);
        b.setAttribute("aria-pressed", t === selTime ? "true" : "false");
        b.textContent = t;
        box.appendChild(b);
      });
    });
  }

  function renderCal() {
    calLabel.textContent = viewYear + "년 " + (viewMonth + 1) + "월";
    var curIdx = monthIdx(TODAY.getFullYear(), TODAY.getMonth());
    var idx = monthIdx(viewYear, viewMonth);
    calPrev.disabled = idx <= curIdx;
    calNext.disabled = idx >= curIdx + (MAX_MONTHS - 1);
    calGrid.innerHTML = "";
    var firstDow = new Date(viewYear, viewMonth, 1).getDay();
    var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (var p = 0; p < firstDow; p++) {
      var padCell = document.createElement("span");
      padCell.className = "ph-cal-pad";
      padCell.setAttribute("aria-hidden", "true");
      calGrid.appendChild(padCell);
    }
    for (var dd = 1; dd <= daysInMonth; dd++) {
      var date = new Date(viewYear, viewMonth, dd);
      var iso = ymd(date);
      var dow = date.getDay();
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ph-cal-day";
      if (dow === 0) btn.classList.add("is-sun");
      if (dow === 6) btn.classList.add("is-sat");
      if (iso === ymd(TODAY)) btn.classList.add("is-today");
      if (date < TODAY) { btn.disabled = true; btn.classList.add("is-off"); }
      if (iso === selDate) { btn.classList.add("is-selected"); btn.setAttribute("aria-pressed", "true"); }
      else btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("data-date", iso);
      btn.setAttribute("aria-label", date.getFullYear() + "년 " + (date.getMonth() + 1) + "월 " + dd + "일 " + DOW[dow] + "요일");
      btn.innerHTML = '<span class="d">' + dd + '</span>';
      calGrid.appendChild(btn);
    }
  }

  function updateStep1State() {
    step1Next.disabled = !(selDate && selTime);
    if (selDate && selTime) pickSummary.textContent = fmtPick(selDate, selTime);
    else if (selDate) pickSummary.textContent = fmtShortDate(selDate) + " · 시간 선택";
    else pickSummary.textContent = "—";
  }

  function selectDate(iso) {
    if (!iso) return;
    selDate = iso;
    step1Err.textContent = "";
    renderCal();
    updateStep1State();
  }

  function selectTime(t) {
    if (!t) return;
    selTime = t;
    step1Err.textContent = "";
    var btns = timeWrap.querySelectorAll(".ph-time-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-time") === t ? "true" : "false");
    }
    updateStep1State();
  }

  function goStep(n) {
    currentStep = n;
    step1El.hidden = n !== 1;
    step2El.hidden = n !== 2;
    step3El.hidden = n !== 3;
    var items = stepsEl.querySelectorAll(".ph-step");
    for (var i = 0; i < items.length; i++) {
      var s = +items[i].getAttribute("data-step");
      items[i].classList.toggle("is-active", s === n);
      items[i].classList.toggle("is-done", s < n);
      if (s === n) items[i].setAttribute("aria-current", "step");
      else items[i].removeAttribute("aria-current");
    }
    visitBody.scrollTop = 0;
  }

  calGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".ph-cal-day") : null;
    if (!b || b.disabled) return;
    selectDate(b.getAttribute("data-date"));
  });
  calPrev.addEventListener("click", function () {
    if (calPrev.disabled) return;
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    renderCal();
  });
  calNext.addEventListener("click", function () {
    if (calNext.disabled) return;
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    renderCal();
  });
  timeWrap.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".ph-time-btn") : null;
    if (!b) return;
    selectTime(b.getAttribute("data-time"));
  });
  step1Next.addEventListener("click", function () {
    if (step1Next.disabled) return;
    goStep(2);
    try { nameInput.focus({ preventScroll: true }); } catch (e) {}
  });
  pickChange.addEventListener("click", function () { goStep(1); });
  step2Back.addEventListener("click", function () { goStep(1); });

  function resetVisitForm() {
    form.reset();
    selDate = "";
    selTime = "";
    completed = false;
    lastCopyStr = "";
    errEl.textContent = "";
    step1Err.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    step3El.classList.remove("is-success", "is-fallback");
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    if (honeyInput) honeyInput.value = "";
    setSubmitting(false);
    viewYear = TODAY.getFullYear();
    viewMonth = TODAY.getMonth();
    buildTimeButtons();
    renderCal();
    updateStep1State();
    goStep(1);
  }

  function setSubmitting(on) {
    submitting = on;
    submitBtn.disabled = on;
    submitBtn.classList.toggle("is-loading", on);
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
    submitBtn.textContent = on ? "접수 중..." : "사전 방문예약 접수하기";
    retryBtn.disabled = on;
    retryBtn.textContent = on ? "접수 중..." : "다시 시도";
    pickChange.disabled = on;
    step2Back.disabled = on;
  }

  function fillSummary(data) {
    sumName.textContent = data.name;
    sumPhone.textContent = data.phone;
    sumDate.textContent = fmtShortDate(data.date);
    sumTime.textContent = data.time;
  }

  function showSuccess(data) {
    completed = true;
    step3El.classList.remove("is-fallback");
    step3El.classList.add("is-success");
    doneIc.innerHTML = ICON_CHECK;
    doneTitle.textContent = "방문예약이 접수되었습니다.";
    doneSub.textContent = "확인 후 대표번호 " + TEL_TEXT + "으로 안내 연락드리겠습니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화 문의 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function showFallback(data, copied) {
    step3El.classList.remove("is-success");
    step3El.classList.add("is-fallback");
    doneIc.innerHTML = ICON_PHONE_LG;
    doneTitle.textContent = "방문예약 접수 연결이 원활하지 않습니다.";
    doneSub.textContent = copied
      ? "선택하신 방문 일정이 클립보드에 자동으로 복사되었습니다. 아래 버튼으로 전화 연결 후 말씀해 주시면 방문예약을 도와드립니다."
      : "아래 버튼으로 전화 연결 후, 선택하신 일정과 성함·연락처를 말씀해 주시면 방문예약을 도와드립니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화로 방문예약 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    retryBtn.hidden = false;
    doneNote.hidden = false;
    doneNote.textContent = "잠시 후 다시 시도하시거나, 전화로 바로 예약해 주세요.";
    backEdit.hidden = false;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function fail(msg, fieldEl, focusEl) {
    errEl.textContent = msg;
    if (fieldEl) fieldEl.classList.add("err");
    if (focusEl && focusEl.focus) { try { focusEl.focus(); } catch (e) {} }
  }

  function copyText(text) {
    return new Promise(function (resolve) {
      var fallback = function () {
        var ok = false;
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, text.length);
          ok = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) { ok = false; }
        resolve(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, fallback);
      } else fallback();
    });
  }

  function buildPayload(data) {
    return {
      "단지명": COMPLEX_NAME,
      "방문 희망일": fmtShortDate(data.date),
      "방문 희망시간": data.time,
      "예약자 성함": data.name,
      "연락처": data.phone,
      "_subject": FORM_SUBJECT,
      "_template": "table",
      "_captcha": "false",
      "_honey": honeyInput ? honeyInput.value : ""
    };
  }

  function submitVisit() {
    if (submitting) return;
    errEl.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    var name = nameInput.value.trim();
    var digits = phoneInput.value.replace(/\D/g, "");
    if (name.length < 1) { fail("예약자 성함을 입력해 주세요.", nameField, nameInput); return; }
    if (digits.length < 9 || digits.length > 11 || digits.charAt(0) !== "0") { fail("휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)", phoneField, phoneInput); return; }
    if (!agreeInput.checked) { fail("방문 상담 안내를 위한 개인정보 수집·이용에 동의해 주세요.", null, agreeInput); return; }
    if (!selDate || !selTime) { goStep(1); return; }

    var data = { name: name, phone: phoneInput.value, date: selDate, time: selTime };
    var copyStr = [
      "[천안아산역 그랑시티 필하우스 모델하우스 사전 방문 예약]",
      "방문 희망일: " + fmtShortDate(data.date),
      "방문 희망시간: " + data.time,
      "예약자 성함: " + data.name,
      "연락처: " + data.phone
    ].join("\n");
    lastCopyStr = copyStr;
    var payload = buildPayload(data);
    /* 클립보드 복사는 사용자 제스처(제출 클릭) 안에서 바로 시작해 두고, 전송 실패 시 폴백 안내에 사용 */
    var copiedPromise = copyText(copyStr);
    setSubmitting(true);

    var finished = false;
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 15000) : null;
    function finish(ok) {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      setSubmitting(false);
      if (ok) {
        showSuccess(data);
      } else {
        copiedPromise.then(function (copied) { showFallback(data, copied); });
      }
    }

    try {
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        return res.json().catch(function () { return null; }).then(function (json) {
          var good = !!(res.ok && json && (json.success === true || json.success === "true"));
          finish(good);
        });
      }).catch(function () {
        finish(false);
      });
    } catch (e) {
      finish(false);
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitVisit();
  });

  retryBtn.addEventListener("click", function () {
    submitVisit();
  });

  backEdit.addEventListener("click", function () {
    goStep(1);
  });

  buildTimeButtons();
  renderCal();
  updateStep1State();
  goStep(1);

  greet();
})();
