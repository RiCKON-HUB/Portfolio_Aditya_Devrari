import { career } from "../data/portfolioData.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

export default function Career() {
  return (
    <Section id="career" alt title="Career Direction" subtitle={career.description}>
      <div className="grid grid-3">
        {career.roles.map((r) => (
          <div className="card role" key={r.title}><div className="icon-box"><Icon name={r.icon} /></div><h3>{r.title}</h3></div>
        ))}
      </div>
      <div className="ambition"><strong>Long-term ambition</strong><p>“{career.ambition}”</p></div>
    </Section>
  );
}
