import { useState } from "react";

const surveyData = [
  {
    name: "박홍근", team: "MD팀", role: "리오더 물량 기획 및 세일즈",
    aiFreq: "거의 매일", tools: ["Claude Code", "Claude", "Codex", "Claude Cowork"],
    purposes: ["업무 자동화", "데이터 분석", "아이디어 브레인스토밍"],
    skills: { "VS Code": "전혀 모름", "터미널": "전혀 모름", "HTML/CSS": "전혀 모름", "엑셀 함수": "약간 할 수 있음", "DB/SQL": "들어봤지만 못함", "API": "약간 할 수 있음", "서버/클라우드": "전혀 모름", "Git/GitHub": "전혀 모름" },
    coding: "전혀 없음", vibeCoding: "들어봤지만 안 해봄",
    painPoints: "모든 항목 데이터 대시보드 부재 및 틀린 내용으로 작성되어 있는 사항",
    excelWork: "",
    dataTypes: ["재고/자산", "프로젝트 현황", "매출/비용"],
    wantToLearn: ["배포 방법", "데이터베이스 설계", "클로드 코드 사용법", "업무용 CRM 제작", "바이브코딩 원리", "프롬프트 작성법"]
  },
  {
    name: "김소연", team: "오프라인팀", role: "오프라인 고객/세일즈 분석 및 제안",
    aiFreq: "거의 매일", tools: ["Gemini", "Claude", "Claude Cowork"],
    purposes: ["문서 작성/교정", "아이디어 브레인스토밍", "데이터 분석"],
    skills: { "VS Code": "전혀 모름", "터미널": "전혀 모름", "HTML/CSS": "전혀 모름", "엑셀 함수": "약간 할 수 있음", "DB/SQL": "전혀 모름", "API": "들어봤지만 못함", "서버/클라우드": "전혀 모름", "Git/GitHub": "전혀 모름" },
    coding: "전혀 없음", vibeCoding: "처음 듣는다",
    painPoints: "고객 데이터 정리 / VOC 취합처럼 루틴한 업무 / 프로젝트 일정·공유 누락",
    excelWork: "고객 분석 대시보드, 통합 매출 분석 대시보드",
    dataTypes: ["프로젝트 현황", "매출/비용", "일정/스케줄", "고객/거래처"],
    wantToLearn: ["업무용 CRM 제작", "프롬프트 작성법", "데이터베이스 설계"]
  },
  {
    name: "김민지", team: "MD팀 컨텐츠파트", role: "컨텐츠 기획",
    aiFreq: "거의 매일", tools: ["Claude", "ChatGPT", "Gemini"],
    purposes: ["문서 작성/교정", "아이디어 브레인스토밍", "데이터 분석"],
    skills: { "VS Code": "들어봤지만 못함", "터미널": "들어봤지만 못함", "HTML/CSS": "들어봤지만 못함", "엑셀 함수": "약간 할 수 있음", "DB/SQL": "들어봤지만 못함", "API": "약간 할 수 있음", "서버/클라우드": "들어봤지만 못함", "Git/GitHub": "들어봤지만 못함" },
    coding: "전혀 없음", vibeCoding: "들어봤지만 안 해봄",
    painPoints: "컨텐츠 성과 기록 및 분석, 효율적인 룩북 착장안 디벨롭",
    excelWork: "컨텐츠 성과 기록 및 분석",
    dataTypes: ["광고 데이터", "일정/스케줄", "프로젝트 현황"],
    wantToLearn: ["클로드 코드 사용법", "프롬프트 작성법", "바이브코딩 원리"]
  },
  {
    name: "하유진", team: "MD팀 컨텐츠파트", role: "컨텐츠 기획, 분석 및 SNS 운영",
    aiFreq: "거의 매일", tools: ["Claude", "Claude Cowork", "Gemini"],
    purposes: ["문서 작성/교정", "데이터 분석", "업무 자동화", "코드 작성", "아이디어 브레인스토밍", "이메일/메시지 작성"],
    skills: { "VS Code": "들어봤지만 못함", "터미널": "약간 할 수 있음", "HTML/CSS": "약간 할 수 있음", "엑셀 함수": "약간 할 수 있음", "DB/SQL": "전혀 모름", "API": "들어봤지만 못함", "서버/클라우드": "약간 할 수 있음", "Git/GitHub": "전혀 모름" },
    coding: "AI로 간단한 코드 만들어봄", vibeCoding: "들어봤지만 안 해봄",
    painPoints: "컨텐츠 게시물 결과 값 수동 기재, 인사이트 분석, 주관적인 분석, 매번 달라지는 분석 기준",
    excelWork: "컨텐츠 성과 및 판매량 분석",
    dataTypes: ["프로젝트 현황", "광고 데이터", "일정/스케줄"],
    wantToLearn: ["바이브코딩 원리", "클로드 코드 사용법", "프롬프트 작성법", "데이터베이스 설계", "업무용 CRM 제작"]
  },
  {
    name: "구현수", team: "세일즈팀", role: "매출 분석 및 재고 관리",
    aiFreq: "거의 매일", tools: ["ChatGPT", "Claude Cowork", "Gemini", "Claude"],
    purposes: ["데이터 분석", "업무 자동화", "문서 작성/교정"],
    skills: { "VS Code": "전혀 모름", "터미널": "전혀 모름", "HTML/CSS": "약간 할 수 있음", "엑셀 함수": "능숙함", "DB/SQL": "들어봤지만 못함", "API": "전혀 모름", "서버/클라우드": "전혀 모름", "Git/GitHub": "전혀 모름" },
    coding: "업무에서 스크립트 사용해봄", vibeCoding: "처음 듣는다",
    painPoints: "재고 관리 / 데이터 분석(주제 다양) / 각 판매처 기획전 리스트 생성 및 제출",
    excelWork: "재고 관리, 판매처별 매출 관리",
    dataTypes: ["고객/거래처", "프로젝트 현황", "매출/비용", "재고/자산", "일정/스케줄"],
    wantToLearn: ["클로드 코드 사용법", "데이터베이스 설계", "바이브코딩 원리", "프롬프트 작성법"]
  },
  {
    name: "이연주", team: "MD-세일즈", role: "매출/리포트/운영/재고",
    aiFreq: "거의 매일", tools: ["ChatGPT", "Claude", "Gemini", "Claude Cowork"],
    purposes: ["문서 작성/교정", "데이터 분석", "아이디어 브레인스토밍", "업무 자동화"],
    skills: { "VS Code": "들어봤지만 못함", "터미널": "들어봤지만 못함", "HTML/CSS": "약간 할 수 있음", "엑셀 함수": "능숙함", "DB/SQL": "전혀 모름", "API": "들어봤지만 못함", "서버/클라우드": "들어봤지만 못함", "Git/GitHub": "전혀 모름" },
    coding: "전혀 없음", vibeCoding: "처음 듣는다",
    painPoints: "재고 관리 / 매번 반복하는 매출 리포트",
    excelWork: "",
    dataTypes: ["재고/자산", "매출/비용", "일정/스케줄", "프로젝트 현황", "광고 데이터"],
    wantToLearn: ["클로드 코드 사용법", "업무용 CRM 제작", "데이터베이스 설계", "프롬프트 작성법", "바이브코딩 원리", "배포 방법"]
  },
  {
    name: "강수경", team: "경영지원", role: "재무회계",
    aiFreq: "주 2~3회", tools: ["ChatGPT", "Claude", "Perplexity"],
    purposes: ["문서 작성/교정", "데이터 분석", "이메일/메시지 작성", "아이디어 브레인스토밍"],
    skills: { "VS Code": "들어봤지만 못함", "터미널": "들어봤지만 못함", "HTML/CSS": "약간 할 수 있음", "엑셀 함수": "약간 할 수 있음", "DB/SQL": "약간 할 수 있음", "API": "들어봤지만 못함", "서버/클라우드": "들어봤지만 못함", "Git/GitHub": "전혀 모름" },
    coding: "독학/강의로 기초 배워봄", vibeCoding: "들어봤지만 안 해봄",
    painPoints: "결산보고서 작성 및 분석, 타 팀에 재고확인요청",
    excelWork: "재고 트래킹, 재고관리",
    dataTypes: ["매출/비용", "재고/자산", "문서/계약"],
    wantToLearn: ["클로드 코드 사용법", "프롬프트 작성법", "데이터베이스 설계"]
  }
];

/* ─────────────────────────────────────────────────────────────
   교육 후 설문 (2026.07.13 ~ 07.16, 응답 5명)

   사전 설문 7명 중 5명이 사후에도 응답했다. 김소연·강수경은 미응답이라
   전후 비교에서 제외한다.

   주의: 사전 설문의 skills(4점 척도, 도구 숙련도)와 아래 역량 문항
   (5점 척도, 과업 수행)은 서로 다른 측정 도구다. 하나의 선으로 이으면
   없는 연속성을 지어내는 것이므로, 같은 개념을 물은 항목(바이브코딩 인지,
   학습 수요 → 역량)만 직접 비교한다.
   ───────────────────────────────────────────────────────────── */
const POST_QUESTIONS = [
  "클로드코드에 프롬프트를 작성하여 원하는 결과물(코드, 문서, 분석 등)을 얻어낼 수 있다",
  "클로드코드를 활용하여 업무용 웹페이지나 사내 도구를 직접 만들 수 있다",
  "클로드코드를 활용하여 내부 전략 및 의사결정을 위한 업무 대시보드를 구축할 수 있다",
  "클로드코드를 활용하여 반복 업무(보고서 작성, 데이터 정리 등)를 자동화할 수 있다",
  "클로드코드가 생성한 코드나 결과물의 오류를 검토하고 수정 지시를 내릴 수 있다",
  "클로드코드를 활용하여 외부 API 연동, 데이터 수집·분석 등 기술적 업무를 수행할 수 있다",
  "내 업무 프로세스에서 클로드코드로 개선할 수 있는 영역을 구체적으로 파악하고 있다",
];

const postData = [
  {
    name: "구현수",
    expect: [4, 5, 4], timeSaving: "주 1~2시간",
    pre: [3, 1, 1, 3, 2, 1, 4], post: [5, 4, 4, 4, 4, 4, 4],
    understood: true, followUp: true,
    applyPlan: "매출 대시보드 생성",
    outcome: "대시보드 생성 test, API연동 시도",
  },
  {
    name: "하유진",
    expect: [4, 5, 4], timeSaving: "주 3~5시간",
    pre: [3, 1, 1, 4, 4, 1, 3], post: [4, 5, 5, 4, 4, 4, 4],
    understood: true, followUp: true,
    applyPlan: "컨텐츠 지표 수집 자동화 및 분석 대시보드 구축",
    outcome: "API 연동, 대시보드 제작",
  },
  {
    name: "김민지",
    expect: [4, 4, 4], timeSaving: "주 3~5시간",
    pre: [4, 3, 3, 4, 4, 2, 4], post: [5, 4, 4, 4, 4, 4, 4],
    understood: true, followUp: true,
    applyPlan: "컨텐츠 성과지표 작성 및 인사이트 도출 자동화 / 컨텐츠 발행 전후 판매율 비교",
    outcome: "",
  },
  {
    name: "박홍근",
    expect: [4, 4, 4], timeSaving: "주 3~5시간",
    pre: [3, 3, 3, 3, 3, 3, 3], post: [3, 3, 3, 3, 3, 3, 3],
    understood: true, followUp: true,
    applyPlan: "이미 사용중인 대시보드 더 활성화",
    outcome: "서버",
    note: "이지어드민을 통해 서버, 데이터베이스, API 활용 실습 중심의 교육진행",
  },
  {
    name: "이연주",
    expect: [3, 3, 3], timeSaving: "주 3~5시간",
    pre: [4, 4, 3, 4, 4, 4, 4], post: [4, 4, 3, 4, 4, 4, 4],
    understood: true, followUp: true,
    applyPlan: "주간 매출 리포터 집계 및 대시보드화",
    outcome: "",
    /* 업무 일정으로 실습 후반부에 참여하지 못했다.
       역량 변화가 0인 것을 '교육 효과 없음'으로 읽으면 안 되는 이유. */
    partial: true,
    partialNote: "업무 일정으로 일부 세션 참여",
    note: "업무 일정이 겹쳐 실습 후반부에는 함께하지 못했습니다.",
  },
];

/* 교육 내용 활용 기대 효과 (5점 척도) 및 주당 예상 절감 시간 */
const EXPECT_QUESTIONS = [
  { short: "산출물 품질 향상", full: "클로드코드 활용으로 업무 산출물의 품질(정확도, 완성도)이 향상될 것이다" },
  { short: "데이터 분석·시각화 속도", full: "클로드코드 활용으로 의사결정에 필요한 데이터 분석·시각화 속도가 빨라질 것이다" },
  { short: "바이브코딩을 통한 업무 시스템 직접 제작 계획", full: "클로드코드 활용으로 신규 업무 도구나 시스템을 직접 만들어 업무에 투입할 수 있을 것이다" },
];

/* 절감 시간은 구간 선택지다. 막대 높이는 구간의 순서를 나타낼 뿐이므로
   실제 구간 문구를 막대 위에 그대로 적어 오해가 없게 한다. */
const TIME_RANK = { "주 1~2시간": 1, "주 3~5시간": 2, "주 6~10시간": 3, "주 10시간 이상": 4 };

const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const fmt1 = (v) => v.toFixed(2);

/* 상단 카드는 실습 전 과정을 이수한 참가자만으로 집계한다.
   일부 세션만 참여한 응답자를 섞으면 '교육을 받았는데 안 늘었다'와
   '교육을 덜 받았다'가 한 평균에 들어가 해석이 흐려진다.
   기준이 달라지는 만큼 화면에도 반드시 그 사실을 적는다. */
const COMPLETERS = postData.filter((p) => !p.partial);
const EXCLUDED = postData.filter((p) => p.partial);

/* 문항 k의 사전/사후 평균. 값을 박아두지 않고 계산해
   응답이 갱신되면 상단 카드도 함께 따라오게 한다. */
const itemMean = (k, which) => avg(COMPLETERS.map((p) => p[which][k]));

/* 상단 카드에 올릴 문항 — 상승폭 상위 3개(전부 +1.60, '직접 만드는' 역량).
   교육 전 가장 낮았던 영역이 그대로 최대 상승한 지점이라 전후 대비가 가장 크다. */
const ITEM_LABELS = [
  "프롬프트로 원하는 결과물 얻기",
  "업무용 웹페이지·사내 도구 직접 제작",
  "업무 대시보드 구축",
  "반복 업무 자동화",
  "결과물 오류 검토·수정 지시",
  "외부 API 연동·데이터 수집·분석",
  "개선 영역 파악",
];
const HEADLINE_ITEMS = ITEM_LABELS
  .map((_, k) => k)
  .sort((a, b) => (itemMean(b, "post") - itemMean(b, "pre")) - (itemMean(a, "post") - itemMean(a, "pre")))
  .slice(0, 3);
const withPre = postData.map((p) => {
  const base = surveyData.find((s) => s.name === p.name);
  const preM = avg(p.pre), postM = avg(p.post);
  return {
    ...p,
    team: base.team,
    painPoints: base.painPoints,
    vibeCoding: base.vibeCoding,
    coding: base.coding,
    wantToLearn: base.wantToLearn,
    preMean: preM, postMean: postM, delta: postM - preM,
    noChange: p.pre.every((v, i) => v === p.post[i]),
  };
});

const skillLevelColor = (level) => {
  if (level === "능숙함") return { bg: "#dcfce7", text: "#166534", dot: "#22c55e" };
  if (level === "약간 할 수 있음") return { bg: "#fef9c3", text: "#854d0e", dot: "#eab308" };
  if (level === "들어봤지만 못함") return { bg: "#fee2e2", text: "#991b1b", dot: "#f87171" };
  return { bg: "#f3f4f6", text: "#6b7280", dot: "#d1d5db" };
};

function countItems(arr) {
  const counts = {};
  arr.forEach(items => {
    items.forEach(item => { counts[item] = (counts[item] || 0) + 1; });
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

const Bar = ({ label, count, max, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
    <span style={{ width: 160, fontSize: 13, textAlign: "right", color: "#374151", flexShrink: 0 }}>{label}</span>
    <div style={{ flex: 1, background: "#f3f4f6", borderRadius: 4, height: 22, position: "relative", overflow: "hidden" }}>
      <div style={{ width: `${(count / max) * 100}%`, background: color, height: "100%", borderRadius: 4, transition: "width 0.5s ease" }} />
      <span style={{ position: "absolute", right: 8, top: 2, fontSize: 12, fontWeight: 600, color: "#374151" }}>{count}명</span>
    </div>
  </div>
);

const PieChart = ({ data, title, size = 160 }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = size / 2 - 8;
  const cx = size / 2, cy = size / 2;
  let cumAngle = -Math.PI / 2;

  const slices = data.map((d) => {
    const angle = (d.value / total) * 2 * Math.PI;
    const startX = cx + r * Math.cos(cumAngle);
    const startY = cy + r * Math.sin(cumAngle);
    cumAngle += angle;
    const endX = cx + r * Math.cos(cumAngle);
    const endY = cy + r * Math.sin(cumAngle);
    const largeArc = angle > Math.PI ? 1 : 0;
    const pct = Math.round((d.value / total) * 100);
    const midAngle = cumAngle - angle / 2;
    const labelR = r * 0.65;
    const lx = cx + labelR * Math.cos(midAngle);
    const ly = cy + labelR * Math.sin(midAngle);
    return { ...d, path: `M${cx},${cy} L${startX},${startY} A${r},${r} 0 ${largeArc} 1 ${endX},${endY} Z`, pct, lx, ly, showLabel: pct >= 12 };
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <h4 style={{ fontSize: 13, fontWeight: 700, color: "#374151", margin: 0 }}>{title}</h4>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {slices.map((s, i) => (
          <g key={i}>
            <path d={s.path} fill={s.color} stroke="#fff" strokeWidth={2} />
            {s.showLabel && <text x={s.lx} y={s.ly} textAnchor="middle" dominantBaseline="central" style={{ fontSize: 12, fontWeight: 700, fill: "#fff", pointerEvents: "none" }}>{s.pct}%</text>}
          </g>
        ))}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: d.color, flexShrink: 0 }} />
            <span style={{ color: "#374151" }}>{d.label}</span>
            <span style={{ color: "#9ca3af", fontWeight: 600, marginLeft: "auto", paddingLeft: 8 }}>{d.value}명</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 교육 전후 변화 탭에서만 쓰는 조각들 */
const StatTile = ({ label, before, after, highlight }) => (
  <div style={{
    background: highlight ? "#eff6ff" : "#fff",
    border: `1px solid ${highlight ? "#bfdbfe" : "#e5e7eb"}`,
    borderRadius: 12, padding: 18,
  }}>
    <p style={{
      fontSize: 12, fontWeight: 700, color: "#111827", margin: "0 0 12px",
      letterSpacing: 0.3, lineHeight: 1.45, minHeight: 34,
    }}>{label}</p>
    <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
      {/* 이전 값은 취소선으로 구분한다 — 색이 아니라 형태가 구분을 담당 */}
      <span style={{ fontSize: 15, color: "#111827", textDecoration: "line-through", opacity: 0.55 }}>{before}</span>
      <span style={{ fontSize: 13, color: "#111827", opacity: 0.55 }}>→</span>
      <span style={{ fontSize: 28, fontWeight: 800, color: "#111827" }}>{after}</span>
    </div>
  </div>
);

/* 1–5 척도 위의 사전/사후 위치를 한 줄로 보여주는 트랙 */
const ScaleTrack = ({ pre, post }) => {
  const pct = (v) => ((v - 1) / 4) * 100;
  const changed = pre !== post;
  return (
    <div style={{ position: "relative", height: 18, flex: 1, minWidth: 90 }}>
      <div style={{ position: "absolute", top: 8, left: 0, right: 0, height: 2, background: "#e5e7eb", borderRadius: 2 }} />
      {changed && (
        <div style={{
          position: "absolute", top: 8, height: 2, borderRadius: 2, background: "#93c5fd",
          left: `${Math.min(pct(pre), pct(post))}%`, width: `${Math.abs(pct(post) - pct(pre))}%`,
        }} />
      )}
      {changed && (
        <span style={{
          position: "absolute", top: 5, left: `${pct(pre)}%`, width: 8, height: 8, marginLeft: -4,
          borderRadius: "50%", background: "#cbd5e1", border: "2px solid #fff",
        }} />
      )}
      <span style={{
        position: "absolute", top: 4, left: `${pct(post)}%`, width: 10, height: 10, marginLeft: -5,
        borderRadius: "50%", background: "#1d4ed8", border: "2px solid #fff",
      }} />
    </div>
  );
};

/* 참가자별 세로막대. 길이가 값을 뜻하므로 축은 0에서 시작한다.
   막대 위 캡에 값을 적고, 아래 축에는 참가자 이름을 둔다. */
const ColumnChart = ({ items, max, plotH = 128, capLabel }) => (
  <div>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: plotH, position: "relative" }}>
      {/* 눈금선 — 실선 헤어라인, 후퇴 */}
      {Array.from({ length: max + 1 }, (_, t) => (
        <div key={t} style={{
          position: "absolute", left: 0, right: 0, bottom: (t / max) * plotH,
          height: 1, background: t === 0 ? "#d1d5db" : "#f3f4f6",
        }} />
      ))}
      {items.map((it) => (
        <div key={it.name} style={{
          flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "flex-end", height: "100%", position: "relative", zIndex: 1,
        }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: "#111827", marginBottom: 4 }}>
            {capLabel ? capLabel(it) : it.value}
          </span>
          <div style={{
            width: "100%", maxWidth: 24,
            height: Math.max(2, (it.value / max) * (plotH - 22)),
            background: "#3b82f6", borderRadius: "4px 4px 0 0",
          }} />
        </div>
      ))}
    </div>
    <div style={{ display: "flex", gap: 8, marginTop: 8, borderTop: "1px solid #e5e7eb", paddingTop: 8 }}>
      {items.map((it) => (
        <div key={it.name} style={{ flex: 1, textAlign: "center" }}>
          <span style={{ fontSize: 11.5, color: "#111827" }}>{it.name}</span>
          {it.partial && (
            <span style={{ display: "block", fontSize: 9.5, color: "#b45309", lineHeight: 1.3, marginTop: 1 }}>
              일부 세션
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
);

const tabs = ["교육 전후 설문 결과", "개별 사전 설문 결과", "개별 활용도 사전 조사", "사전 결과 종합 분석"];

export default function SurveyDashboard() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPerson, setSelectedPerson] = useState(0);

  const toolCounts = countItems(surveyData.map(d => d.tools));
  const purposeCounts = countItems(surveyData.map(d => d.purposes));
  const learnCounts = countItems(surveyData.map(d => d.wantToLearn));
  const dataCounts = countItems(surveyData.map(d => d.dataTypes));

  const person = surveyData[selectedPerson];

  return (
    <div style={{ fontFamily: "'Pretendard', -apple-system, sans-serif", maxWidth: 920, margin: "0 auto", padding: "28px 20px" }}>
      {/* 브랜드 워드마크. 로고가 이미지가 아니라 자간이 넓은 워드마크라
          텍스트로 조판했다 — 어느 배율에서도 선명하고 별도 파일이 필요 없다.
          실제 로고 파일을 쓰려면 이 블록을 <img>로 교체하면 된다. */}
      <div style={{
        display: "flex", justifyContent: "center",
        padding: "18px 0 22px", borderBottom: "1px solid #e5e7eb", marginBottom: 26,
      }}>
        <div role="img" aria-label="FACADE PATTERN" style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 5, color: "#111827", lineHeight: 1,
        }}>
          <span aria-hidden="true" style={{ fontSize: 17, fontWeight: 300, letterSpacing: "0.34em", textIndent: "0.34em" }}>FACADE</span>
          <span aria-hidden="true" style={{ fontSize: 17, fontWeight: 300, letterSpacing: "0.34em", textIndent: "0.34em" }}>PATTERN</span>
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111827", margin: 0 }}>FACADE PATTERN 사전/사후 역량 비교 및 실습 결과물</h1>
        <p style={{ fontSize: 14, color: "#6b7280", margin: "4px 0 0" }}>
          바이브코딩 사전/사후 비교 및 실습 결과
        </p>
        {/* 인쇄물에는 어느 탭을 뽑은 것인지 남는다 */}
        <p className="print-only" style={{ fontSize: 12, color: "#6b7280", margin: "6px 0 0" }}>
          {tabs[activeTab]}
        </p>
      </div>

      <div className="no-print" style={{
        display: "flex", alignItems: "flex-end", justifyContent: "space-between",
        gap: 12, flexWrap: "wrap", marginBottom: 24, borderBottom: "2px solid #e5e7eb",
      }}>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {tabs.map((tab, i) => (
            <button key={i} onClick={() => setActiveTab(i)}
              style={{
                padding: "10px 18px", fontSize: 14, fontWeight: activeTab === i ? 700 : 500,
                color: activeTab === i ? "#1d4ed8" : "#6b7280", background: "none", border: "none",
                borderBottom: activeTab === i ? "2px solid #1d4ed8" : "2px solid transparent",
                cursor: "pointer", marginBottom: -2, transition: "all 0.2s"
              }}>{tab}</button>
          ))}
        </div>

        {/* 현재 탭만 인쇄한다 — 비활성 탭은 애초에 렌더되지 않으므로
            인쇄 CSS에서 버튼류만 걷어내면 그대로 보고서가 된다. */}
        <button onClick={() => window.print()}
          title={`'${tabs[activeTab]}' 탭을 PDF로 저장합니다`}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "7px 14px", marginBottom: 8, fontSize: 12.5, fontWeight: 600,
            color: "#374151", background: "#fff", border: "1px solid #d1d5db",
            borderRadius: 8, cursor: "pointer",
          }}>
          <span aria-hidden="true" style={{ fontSize: 13 }}>⇩</span>
          PDF 다운로드
        </button>
      </div>

      {activeTab === 0 && (
        <div style={{ display: "grid", gap: 24 }}>

          {/* 핵심 전환 */}
          {/* 집계 기준은 남긴다 — 아래 참가자별 섹션은 5명이라 기준을 밝히지 않으면
              같은 화면에서 숫자가 어긋나 보인다. 다만 특정인을 지목하지는 않는다. */}
          <p style={{
            fontSize: 11.5, fontWeight: 600, color: "#6b7280",
            margin: "0 0 8px", letterSpacing: 0.2,
          }}>
            실습 완주 {COMPLETERS.length}명 기준
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
            <StatTile highlight
              label="클로드코드 바이브코딩 직접 실행"
              before="0명" after={`${COMPLETERS.length}명`} />
            {HEADLINE_ITEMS.map((k) => (
              <StatTile key={k}
                label={ITEM_LABELS[k]}
                before={fmt1(itemMean(k, "pre"))}
                after={fmt1(itemMean(k, "post"))} />
            ))}
          </div>

          {/* 바이브코딩 인지 전환 */}
          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 16px" }}>클로드코드 바이브코딩 전/후 결과</h3>

            {/* 열 머리글 */}
            <div style={{
              display: "grid", gridTemplateColumns: "104px 1fr 24px 1fr", alignItems: "center",
              gap: 12, padding: "0 14px 8px", borderBottom: "1px solid #e5e7eb", marginBottom: 8,
            }}>
              <span />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", textAlign: "center", letterSpacing: 0.3 }}>교육 전 응답</span>
              <span />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#1d4ed8", textAlign: "center", letterSpacing: 0.3 }}>교육 후 응답</span>
            </div>

            <div style={{ display: "grid", gap: 8 }}>
              {withPre.map((p) => (
                <div key={p.name} style={{
                  display: "grid", gridTemplateColumns: "104px 1fr 24px 1fr", alignItems: "center",
                  gap: 12, padding: "10px 14px", background: "#f9fafb", borderRadius: 8,
                }}>
                  <span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{p.name}</span>
                    {p.partial && (
                      <span style={{
                        display: "block", fontSize: 10.5, color: "#b45309", marginTop: 2, lineHeight: 1.3,
                      }}>일부 세션 참여</span>
                    )}
                  </span>
                  <span style={{
                    fontSize: 12, padding: "4px 10px", borderRadius: 10, textAlign: "center",
                    background: p.vibeCoding === "처음 듣는다" ? "#fee2e2" : "#fef9c3",
                    color: p.vibeCoding === "처음 듣는다" ? "#991b1b" : "#854d0e",
                  }}>{p.vibeCoding}</span>
                  <span style={{ fontSize: 13, color: "#9ca3af", textAlign: "center" }}>→</span>
                  <span style={{
                    fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 10, textAlign: "center",
                    background: "#dcfce7", color: "#166534",
                  }}>스스로 할 수 있다</span>
                </div>
              ))}
            </div>
          </div>

          {/* 기대 효과 · 예상 절감 시간 */}
          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 4px" }}>교육 내용 활용 기대 효과 및 예상 절감 시간</h3>
            <p style={{ fontSize: 12.5, color: "#6b7280", margin: "0 0 20px", lineHeight: 1.6 }}>
              교육 후 설문 · 참가자별 응답 (5점 척도 · 5에 가까울수록 강하게 동의)
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
              {EXPECT_QUESTIONS.map((q, k) => (
                <div key={q.short}>
                  <p style={{ fontSize: 12.5, fontWeight: 700, color: "#111827", margin: "0 0 12px" }}>{q.short}</p>
                  <ColumnChart
                    max={5}
                    items={withPre.map((p) => ({ name: p.name, value: p.expect[k], partial: p.partial }))}
                  />
                </div>
              ))}

              <div>
                <p style={{ fontSize: 12.5, fontWeight: 700, color: "#111827", margin: "0 0 12px" }}>주당 예상 절감 시간</p>
                <ColumnChart
                  max={4}
                  capLabel={(it) => it.label}
                  items={withPre.map((p) => ({
                    name: p.name, value: TIME_RANK[p.timeSaving] || 0,
                    label: p.timeSaving.replace("주 ", ""), partial: p.partial,
                  }))}
                />
              </div>
            </div>
          </div>

          {/* 페인포인트 → 적용 계획 */}
          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 4px" }}>사전 페인포인트 → 교육 후 적용 계획</h3>
            <p style={{ fontSize: 12.5, color: "#6b7280", margin: "0 0 16px", lineHeight: 1.6 }}>
              교육 전 스스로 꼽은 문제를, 교육 후 무엇으로 풀겠다고 했는지 나란히 놓았습니다.
            </p>
            <div style={{ display: "grid", gap: 12 }}>
              {withPre.map((p) => (
                <div className="avoid-break" key={p.name} style={{ border: "1px solid #f3f4f6", borderRadius: 10, padding: 14 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 10 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{p.name}</span>
                    <span style={{ fontSize: 11.5, color: "#9ca3af" }}>{p.team}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div style={{ background: "#fef2f2", borderRadius: 8, padding: "10px 12px" }}>
                      <p style={{ fontSize: 11, fontWeight: 700, color: "#991b1b", margin: "0 0 4px" }}>교육 전 · 페인포인트</p>
                      <p style={{ fontSize: 12.5, color: "#7f1d1d", margin: 0, lineHeight: 1.6 }}>{p.painPoints}</p>
                    </div>
                    <div style={{ background: "#f0fdf4", borderRadius: 8, padding: "10px 12px" }}>
                      <p style={{ fontSize: 11, fontWeight: 700, color: "#166534", margin: "0 0 4px" }}>교육 후 · 적용 계획</p>
                      <p style={{ fontSize: 12.5, color: "#14532d", margin: 0, lineHeight: 1.6 }}>{p.applyPlan}</p>
                      {p.outcome && (
                        <p style={{ fontSize: 11.5, color: "#166534", margin: "6px 0 0", opacity: 0.85 }}>
                          실습 산출물: {p.outcome}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 참가자별 역량 문항 */}
          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 16px" }}>참가자별 역량 문항 사전/사후</h3>
            <div style={{ display: "grid", gap: 14 }}>
              {/* 변화량 표기를 걷어냈으므로 점선 테두리(변화 없음 표시)도 함께 없앴다.
                  설명 없는 시각적 구분만 남으면 읽는 사람이 의미를 추측하게 된다. */}
              {withPre.slice().sort((a, b) => b.delta - a.delta).map((p) => (
                <div key={p.name} className="avoid-break" style={{
                  border: "1px solid #e5e7eb", borderRadius: 10, overflow: "hidden",
                }}>
                  <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "baseline",
                    gap: 10, flexWrap: "wrap", padding: "12px 14px", background: "#f9fafb",
                    borderBottom: "1px solid #e5e7eb",
                  }}>
                    <span>
                      <span style={{ fontSize: 13.5, fontWeight: 700, color: "#111827" }}>{p.name}</span>
                      <span style={{ fontSize: 11.5, color: "#9ca3af", marginLeft: 8 }}>{p.team}</span>
                      {p.partial && (
                        <span style={{
                          marginLeft: 8, fontSize: 11, fontWeight: 600, padding: "2px 8px",
                          borderRadius: 8, background: "#fef3c7", color: "#b45309",
                        }}>{p.partialNote}</span>
                      )}
                    </span>
                    <span style={{ fontSize: 12.5, color: "#6b7280" }}>
                      평균 {fmt1(p.preMean)} → <b style={{ color: "#111827", fontSize: 14 }}>{fmt1(p.postMean)}</b>
                    </span>
                  </div>
                  {/* 참가자별 참고 문구. partial(참여 사정)은 주의 톤,
                      그 외(교육 내용 안내)는 정보 톤으로 구분한다. */}
                  {p.note && (
                    <p style={{
                      margin: 0, padding: "9px 14px", fontSize: 12, lineHeight: 1.6,
                      color: p.partial ? "#92400e" : "#1e40af",
                      background: p.partial ? "#fffbeb" : "#eff6ff",
                      borderBottom: `1px solid ${p.partial ? "#fde68a" : "#bfdbfe"}`,
                    }}>
                      {p.note}
                    </p>
                  )}
                  <div>
                    {POST_QUESTIONS.map((q, k) => {
                      const a = p.pre[k], b = p.post[k];
                      return (
                        <div key={k} style={{
                          display: "grid", gridTemplateColumns: "28px 1fr 110px 74px",
                          alignItems: "center", gap: 10, padding: "10px 14px",
                          borderBottom: k < POST_QUESTIONS.length - 1 ? "1px solid #f3f4f6" : "none",
                        }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af" }}>Q{k + 1}</span>
                          <span style={{ fontSize: 12.5, color: "#374151", lineHeight: 1.5 }}>{q}</span>
                          <ScaleTrack pre={a} post={b} />
                          <span style={{ fontSize: 12.5, color: "#6b7280", whiteSpace: "nowrap", textAlign: "right" }}>
                            {a} <span style={{ color: "#d1d5db" }}>→</span> <b style={{ color: "#111827", fontSize: 14 }}>{b}</b>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {activeTab === 1 && (
        <div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {surveyData.map((d, i) => (
              <button key={i} onClick={() => setSelectedPerson(i)}
                style={{
                  padding: "8px 16px", borderRadius: 20, fontSize: 13, fontWeight: selectedPerson === i ? 700 : 500,
                  background: selectedPerson === i ? "#1d4ed8" : "#f3f4f6",
                  color: selectedPerson === i ? "#fff" : "#374151",
                  border: "none", cursor: "pointer", transition: "all 0.2s"
                }}>{d.name} <span style={{ opacity: 0.7, fontWeight: 400 }}>· {d.team}</span></button>
            ))}
          </div>

          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>{person.name}</h2>
                <p style={{ fontSize: 14, color: "#6b7280", margin: "2px 0 0" }}>{person.team} · {person.role}</p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ padding: "4px 12px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: "#dbeafe", color: "#1e40af" }}>AI {person.aiFreq}</span>
                <span style={{ padding: "4px 12px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: person.coding === "전혀 없음" ? "#f3f4f6" : "#dcfce7", color: person.coding === "전혀 없음" ? "#6b7280" : "#166534" }}>{person.coding}</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div style={{ background: "#f9fafb", borderRadius: 8, padding: 16 }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "#6b7280", textTransform: "uppercase", margin: "0 0 8px", letterSpacing: 0.5 }}>사용 AI 도구</h3>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {person.tools.map((t, i) => <span key={i} style={{ padding: "3px 10px", borderRadius: 10, fontSize: 12, background: "#e0e7ff", color: "#3730a3" }}>{t}</span>)}
                </div>
              </div>
              <div style={{ background: "#f9fafb", borderRadius: 8, padding: 16 }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "#6b7280", textTransform: "uppercase", margin: "0 0 8px", letterSpacing: 0.5 }}>AI 활용 용도</h3>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {person.purposes.map((p, i) => <span key={i} style={{ padding: "3px 10px", borderRadius: 10, fontSize: 12, background: "#fef3c7", color: "#92400e" }}>{p}</span>)}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "#6b7280", margin: "0 0 10px", letterSpacing: 0.5 }}>역량 자가진단</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {Object.entries(person.skills).map(([skill, level]) => {
                  const c = skillLevelColor(level);
                  return (
                    <div key={skill} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 6, background: c.bg }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.dot, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, color: c.text, fontWeight: 600, flexShrink: 0 }}>{skill}</span>
                      <span style={{ fontSize: 11, color: c.text, marginLeft: "auto" }}>{level}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "#6b7280", margin: "0 0 8px", letterSpacing: 0.5 }}>바이브코딩 인지</h3>
                <span style={{ padding: "4px 12px", borderRadius: 10, fontSize: 12, fontWeight: 600,
                  background: person.vibeCoding === "처음 듣는다" ? "#fee2e2" : "#fef3c7",
                  color: person.vibeCoding === "처음 듣는다" ? "#991b1b" : "#92400e"
                }}>{person.vibeCoding}</span>
              </div>
              <div>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "#6b7280", margin: "0 0 8px", letterSpacing: 0.5 }}>관리 데이터 유형</h3>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {person.dataTypes.map((d, i) => <span key={i} style={{ padding: "3px 10px", borderRadius: 10, fontSize: 12, background: "#ecfdf5", color: "#065f46" }}>{d}</span>)}
                </div>
              </div>
            </div>

            <div style={{ background: "#fef2f2", borderRadius: 8, padding: 16, marginBottom: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "#991b1b", margin: "0 0 6px", letterSpacing: 0.5 }}>업무 페인포인트</h3>
              <p style={{ fontSize: 13, color: "#7f1d1d", margin: 0, lineHeight: 1.6 }}>{person.painPoints}</p>
            </div>

            <div style={{ background: "#eff6ff", borderRadius: 8, padding: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "#1e40af", margin: "0 0 8px", letterSpacing: 0.5 }}>배우고 싶은 것</h3>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {person.wantToLearn.map((l, i) => <span key={i} style={{ padding: "4px 12px", borderRadius: 10, fontSize: 12, fontWeight: 600, background: "#dbeafe", color: "#1e40af" }}>{l}</span>)}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 2 && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700, color: "#374151", borderBottom: "2px solid #e5e7eb", position: "sticky", left: 0, background: "#f9fafb", minWidth: 70 }}>이름</th>
                {Object.keys(surveyData[0].skills).map(sk => (
                  <th key={sk} style={{ padding: "10px 8px", textAlign: "center", fontWeight: 600, color: "#6b7280", borderBottom: "2px solid #e5e7eb", minWidth: 80, fontSize: 11 }}>{sk}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {surveyData.map((d, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "10px 12px", fontWeight: 700, color: "#111827", position: "sticky", left: 0, background: "#fff" }}>{d.name}</td>
                  {Object.values(d.skills).map((level, j) => {
                    const c = skillLevelColor(level);
                    return (
                      <td key={j} style={{ padding: "6px 4px", textAlign: "center" }}>
                        <span style={{ padding: "3px 8px", borderRadius: 8, fontSize: 11, background: c.bg, color: c.text, whiteSpace: "nowrap" }}>
                          {level === "전혀 모름" ? "✕" : level === "들어봤지만 못함" ? "△" : level === "약간 할 수 있음" ? "○" : "◎"}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: "flex", gap: 16, marginTop: 12, fontSize: 12, color: "#6b7280", justifyContent: "center" }}>
            <span><span style={{ color: "#d1d5db" }}>✕</span> 전혀 모름</span>
            <span><span style={{ color: "#f87171" }}>△</span> 들어봤지만 못함</span>
            <span><span style={{ color: "#eab308" }}>○</span> 약간 할 수 있음</span>
            <span><span style={{ color: "#22c55e" }}>◎</span> 능숙함</span>
          </div>
        </div>
      )}

      {activeTab === 3 && (
        <div style={{ display: "grid", gap: 24 }}>
          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "24px 16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
              <PieChart title="AI 사용 빈도" data={[
                { label: "거의 매일", value: 6, color: "#3b82f6" },
                { label: "주 2~3회", value: 1, color: "#93c5fd" },
              ]} />
              <PieChart title="코딩 경험" data={[
                { label: "전혀 없음", value: 4, color: "#ef4444" },
                { label: "AI로 코드 제작", value: 1, color: "#f59e0b" },
                { label: "스크립트 사용", value: 1, color: "#22c55e" },
                { label: "독학/강의 기초", value: 1, color: "#8b5cf6" },
              ]} />
              <PieChart title="바이브코딩 인지도" data={[
                { label: "처음 듣는다", value: 3, color: "#ef4444" },
                { label: "들어봤지만 안 해봄", value: 4, color: "#f59e0b" },
              ]} />
              <PieChart title="소속팀 분포" data={[
                { label: "MD팀 계열", value: 4, color: "#6366f1" },
                { label: "세일즈팀", value: 1, color: "#14b8a6" },
                { label: "오프라인팀", value: 1, color: "#f97316" },
                { label: "경영지원", value: 1, color: "#ec4899" },
              ]} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>사용 AI 도구 분포</h3>
              {toolCounts.map(([tool, count]) => <Bar key={tool} label={tool} count={count} max={7} color="#6366f1" />)}
            </div>
            <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>AI 활용 용도</h3>
              {purposeCounts.map(([p, count]) => <Bar key={p} label={p} count={count} max={7} color="#f59e0b" />)}
            </div>
          </div>

          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>배우고 싶은 것 (수요 순위)</h3>
            {learnCounts.map(([item, count]) => <Bar key={item} label={item} count={count} max={7} color="#3b82f6" />)}
          </div>

          <div className="avoid-break" style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>관리 데이터 유형</h3>
            {dataCounts.map(([item, count]) => <Bar key={item} label={item} count={count} max={7} color="#10b981" />)}
          </div>

          <div className="avoid-break" style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#92400e", margin: "0 0 12px" }}>핵심 인사이트 요약</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "AI 사용 빈도", value: "86%가 거의 매일 사용", icon: "🔥" },
                { label: "코딩 경험", value: "57%가 전혀 없음 (4/7명)", icon: "💡" },
                { label: "바이브코딩 인지도", value: "43%가 처음 듣는다 (3/7명)", icon: "🎯" },
                { label: "최고 학습 수요", value: "클로드 코드 + 프롬프트 작성법", icon: "📚" },
                { label: "공통 페인포인트", value: "재고관리·매출분석 반복작업", icon: "⚡" },
                { label: "엑셀 함수 역량", value: "71%가 약간~능숙 (5/7명)", icon: "📊" }
              ].map(({ label, value, icon }) => (
                <div key={label} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "#92400e", margin: 0 }}>{label}</p>
                    <p style={{ fontSize: 13, color: "#78350f", margin: "2px 0 0" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
