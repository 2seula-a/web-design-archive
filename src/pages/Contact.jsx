const CONTACT_LINKS = {
  email: "mailto:seula2025@gmail.com",
  github: "https://github.com/2seula-a",
  notion: "https://app.notion.com/p/39f11c694e2a80fbbdb1c0189051df9d?source=copy_link",
  resume: "",
};

const contactItems = [
  { label: "Email", value: "seula2025@gmail.com", href: CONTACT_LINKS.email },
  { label: "GitHub", value: "github.com/2seula-a", href: CONTACT_LINKS.github, external: true },
  {
    label: "Notion",
    value: "Project Archive & Planning",
    description: "프로젝트별 기획서, 디자인 과정 및 제작 기록을 확인할 수 있는 링크",
    href: CONTACT_LINKS.notion,
    external: true,
  },
];

export default function Contact() {
  return (
    <section className="content-page contact-page page-enter">
      <p className="eyebrow">GET IN TOUCH</p>
      <h1>Let’s make something<br />thoughtful together.</h1>
      <p className="contact-intro">
        프로젝트 및 협업에 관한 문의를 환영합니다.<br />
        아래 링크에서 작업물과 기획 과정, 개발 기록을 확인하실 수 있습니다.
      </p>
      <div className="contact-list">
        {contactItems.map((item) => {
          const isActive = Boolean(item.href);
          const content = isActive ? (
            <a className="contact-link" href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined}>
              <span>{item.value}</span>
              <span className="external-arrow" aria-hidden="true">↗</span>
            </a>
          ) : (
            <div className="contact-pending">
              <span>{item.value}</span>
              {item.description && <small>{item.description}</small>}
            </div>
          );
          return (
            <div className={"contact-item" + (isActive ? " is-active" : "")} key={item.label}>
              <span className="contact-label">{item.label}</span>
              <div className="contact-value">{content}</div>
            </div>
          );
        })}
        {CONTACT_LINKS.resume && (
          <div className="contact-item is-active">
            <span className="contact-label">Resume</span>
            <div className="contact-value">
              <a className="contact-link" href={CONTACT_LINKS.resume} target="_blank" rel="noopener noreferrer">
                <span>Resume PDF</span><span className="external-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
