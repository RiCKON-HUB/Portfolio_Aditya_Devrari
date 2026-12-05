import { education } from "../data/portfolioData.js";
import Section from "./Section.jsx";

export default function Education() {
  return (
    <Section id="education" alt title="Education" subtitle="Academic journey – awards and certificates are listed under Achievements & Recognition.">
      <div className="timeline">
        {education.map((e) => (
          <div className="timeline-item" key={e.degree}>
            <span className="timeline-dot" />
            <div className="card">
              <span className="tag">{e.status}</span>
              <h3>{e.degree}</h3>
              <p className="muted strong">{e.institution}</p>
              {e.detail && <p>{e.detail}</p>}
              {e.period && <p className="muted">{e.period}</p>}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
