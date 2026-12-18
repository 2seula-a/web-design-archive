const skillGroups = [
  { title: "Design", items: ["Figma", "Photoshop", "Illustrator"] },
  { title: "Web Development", items: ["HTML", "CSS", "JavaScript", "React", "Vite"] },
  { title: "Version Control & Deployment", items: ["Git", "GitHub", "GitHub Pages"] },
  { title: "Motion & Video", items: ["Premiere Pro", "After Effects"] },
  { title: "AI & Creative Tools", items: ["ChatGPT", "Codex", "Google Flow"] },
];

const processSteps = [
  ["Research", "레퍼런스 조사 및 사용자 분석"],
  ["Planning", "브랜드 콘셉트 및 콘텐츠 구조 설계"],
  ["Design", "비주얼 디자인 및 UI/UX 설계"],
  ["Implementation", "디자인 구현 및 인터랙션 제작"],
  ["Refinement", "테스트, 피드백 반영 및 완성도 개선"],
];

const interests = ["Editorial Web", "Brand Experience", "UI/UX Design", "Interactive Design", "Motion Graphics", "Visual Storytelling"];

export default function About() {
  return (
    <section className="content-page about-page page-enter">
      <p className="eyebrow">ABOUT THE ARCHIVE</p>
      <h1>Thoughtful design,<br />carefully archived.</h1>
      <section className="about-section about-introduction">
        <h2 className="section-label">Introduction</h2>
        <div className="section-content introduction-copy">
          <p className="intro-lead">디자인에서 구현까지,<br />경험을 만들어가는<br />웹디자이너 · 웹퍼블리셔입니다.</p>
          <div className="intro-detail">
            <p>디자인의 의도를 이해하고 이를 실제 사용자 경험으로 구현하는 웹디자이너 · 웹퍼블리셔입니다.</p>
            <p>브랜드 기획부터 UI/UX 디자인, 반응형 웹 구현까지 경험하며 디자인과 개발을 연결하는 역량을 쌓고 있습니다.</p>
            <p>최근에는 모션그래픽과 AI 기반 영상 제작으로 표현 영역을 확장하고 있으며, 개인 및 팀 프로젝트를 통해 다양한 형태의 디지털 콘텐츠를 제작하고 있습니다.</p>
          </div>
        </div>
      </section>
      <section className="about-section">
        <h2 className="section-label">Education</h2>
        <div className="section-content education-content">
          <dl className="education-list">
            <div><dt>교육기관</dt><dd>MBC 아카데미</dd></div>
            <div><dt>교육기간</dt><dd>2026.07 – Present</dd></div>
            <div><dt>교육상태</dt><dd>수강 중</dd></div>
            <div><dt>주요 교육 분야</dt><dd>UI/UX 디자인, 웹퍼블리싱, 프론트엔드, 모션그래픽 및 AI 기반 영상 제작</dd></div>
            <div><dt>주요 경험</dt><dd>개인 및 팀 프로젝트 기획, 디자인, 구현 및 콘텐츠 제작</dd></div>
          </dl>
        </div>
      </section>
      <section className="about-section">
        <h2 className="section-label">Tools &amp; Skills</h2>
        <div className="section-content skills-list">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="about-section process-section">
        <div className="process-heading">
          <h2 className="section-label">Design Process</h2>
          <p>의도를 발견하고, 경험으로 완성하는 과정</p>
        </div>
        <ol className="process-list">
          {processSteps.map(([title, description], index) => (
            <li key={title}>
              <span className="process-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="about-section">
        <h2 className="section-label">Design Interests</h2>
        <div className="section-content interests-list">
          {interests.map((interest) => <span key={interest}>{interest}</span>)}
        </div>
      </section>
      <section className="about-section career-section">
        <h2 className="section-label">Career Goal</h2>
        <div className="section-content career-copy">
          <p>디자인 의도를 정확하게 이해하고 이를 실제 웹 화면으로 구현할 수 있는 디자이너로 성장하고자 합니다.</p>
          <p>사용자 경험을 고려한 디자인과 웹 구현 역량을 발전시키며, 브랜드와 콘텐츠의 가치를 효과적으로 전달하는 디지털 경험을 만들고자 합니다.</p>
        </div>
      </section>
    </section>
  );
}
