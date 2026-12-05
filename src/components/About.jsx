import { about, personal } from "../data/portfolioData.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

export default function About() {
  return (
    <Section id="about" title="About Me" subtitle="Finance, analytics and strategy – with discipline and curiosity.">
      <div className="about-grid">
        <div>
          {about.paragraphs.map((p, i) => <p key={i} className="lead">{p}</p>)}
          <blockquote className="quote">{about.statement}</blockquote>
          <div className="chips">
            {personal.brandKeywords.map((k) => <span key={k} className="chip">{k}</span>)}
          </div>
        </div>
        <div className="stack">
          {about.highlights.map((h) => (
            <div className="card highlight" key={h.title}>
              <div className="icon-box"><Icon name={h.icon} /></div>
              <div><h3>{h.title}</h3><p>{h.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
