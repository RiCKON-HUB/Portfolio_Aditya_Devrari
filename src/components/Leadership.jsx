import { leadership } from "../data/portfolioData.js";
import { asset } from "./utils.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

export default function Leadership() {
  return (
    <Section id="leadership" alt title="Leadership Experience" subtitle={leadership.type}>
      <div className="card feature">
        <div className="icon-box big"><Icon name="Users" size={28} /></div>
        <div>
          <h3>{leadership.title}</h3>
          <p>{leadership.overview}</p>
          {leadership.proof && <p className="small"><a href={asset(leadership.proof)} target="_blank" rel="noreferrer">View Certificate of Appreciation →</a></p>}
          <div className="chips">{leadership.competencies.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
        </div>
      </div>
    </Section>
  );
}
