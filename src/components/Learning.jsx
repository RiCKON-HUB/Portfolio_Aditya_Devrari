import { learning } from "../data/portfolioData.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

export default function Learning() {
  return (
    <Section id="learning" title="Currently Learning & Growing" subtitle="Ongoing learning objectives – completed courses are listed under Certifications.">
      <div className="grid grid-3">
        {learning.map((l, i) => (
          <div className="card learn" key={l.title}>
            <span className="step">{String(i + 1).padStart(2, "0")}</span>
            <div className="icon-box"><Icon name={l.icon} /></div>
            <h3>{l.title}</h3>
            <span className="level lvl-dev">In progress</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
