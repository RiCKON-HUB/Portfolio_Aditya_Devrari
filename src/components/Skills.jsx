import { skills } from "../data/portfolioData.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

const levelClass = { Foundational: "lvl-found", Developing: "lvl-dev", "Core strength": "lvl-core" };

export default function Skills() {
  return (
    <Section id="skills" alt title="Technical & Professional Skills" subtitle="Foundational knowledge is shown separately from tools I am currently developing.">
      <div className="grid grid-2">
        {skills.map((g) => (
          <div className="card" key={g.category}>
            <div className="card-title"><div className="icon-box"><Icon name={g.icon} /></div><h3>{g.category}</h3></div>
            <ul className="skill-list">
              {g.items.map((s) => (
                <li key={s.name}><span>{s.name}</span><span className={`level ${levelClass[s.level]}`}>{s.level}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
