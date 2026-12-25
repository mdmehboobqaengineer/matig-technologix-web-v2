const skills = [
  { mark: "Z", name: "Zendesk", detail: "Customer support", color: "#03363d" },
  { mark: "S", name: "Shopify", detail: "Store operations", color: "#5e8e3e" },
  { mark: "17", name: "17TRACK", detail: "Order tracking", color: "#f97316" },
  { mark: "JS", name: "JavaScript", detail: "Web development", color: "#c9a227" },
  { mark: "N", name: "Node.js", detail: "APIs & backends", color: "#3c873a" },
  { mark: "</>", name: "HTML & CSS", detail: "Frontend build", color: "#2563eb" },
  { mark: "Py", name: "Python", detail: "Automation", color: "#3776ab" },
  { mark: "G", name: "Google Apps Script", detail: "Workspace automation", color: "#1a73e8" },
  { mark: "DB", name: "Databases", detail: "Data & reporting", color: "#5b3df0" },
  { mark: "in", name: "LinkedIn Lead Gen", detail: "B2B outreach", color: "#0a66c2" },
  { mark: "QA", name: "QA & API Testing", detail: "Quality checks", color: "#0f766e" },
  { mark: "↩", name: "Returns & Refunds", detail: "CX operations", color: "#12a83b" },
];

export function SkillsStrip() {
  return (
    <section className="skills-section" aria-label="MATIG skills and tools">
      <div className="wrap">
        <div className="skills-head">
          <div>
            <p className="eyebrow">Skills & tools</p>
            <h2>Skilled inside the tools your team already uses.</h2>
          </div>
          <p className="section-sub">Support, growth and automation skills in one accountable team.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-badge" key={skill.name} style={{ "--skill": skill.color } as React.CSSProperties}>
              <span className="skill-mark" aria-hidden="true">{skill.mark}</span>
              <span className="skill-copy"><strong>{skill.name}</strong><small>{skill.detail}</small></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
