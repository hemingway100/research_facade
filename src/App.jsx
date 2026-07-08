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

const tabs = ["개인별 프로필", "역량 진단 매트릭스", "종합 분석"];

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
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111827", margin: 0 }}>파사드패턴 AI/AX 교육 사전설문 결과</h1>
        <p style={{ fontSize: 14, color: "#6b7280", margin: "4px 0 0" }}>응답자 {surveyData.length}명 · 2026.07.02 ~ 07.07</p>
      </div>

      <div style={{ display: "flex", gap: 4, marginBottom: 24, borderBottom: "2px solid #e5e7eb" }}>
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

      {activeTab === 0 && (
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

          <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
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

      {activeTab === 1 && (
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

      {activeTab === 2 && (
        <div style={{ display: "grid", gap: 24 }}>
          <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "24px 16px" }}>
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
            <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>사용 AI 도구 분포</h3>
              {toolCounts.map(([tool, count]) => <Bar key={tool} label={tool} count={count} max={7} color="#6366f1" />)}
            </div>
            <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>AI 활용 용도</h3>
              {purposeCounts.map(([p, count]) => <Bar key={p} label={p} count={count} max={7} color="#f59e0b" />)}
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>배우고 싶은 것 (수요 순위)</h3>
            {learnCounts.map(([item, count]) => <Bar key={item} label={item} count={count} max={7} color="#3b82f6" />)}
          </div>

          <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 14px" }}>관리 데이터 유형</h3>
            {dataCounts.map(([item, count]) => <Bar key={item} label={item} count={count} max={7} color="#10b981" />)}
          </div>

          <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: 20 }}>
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
