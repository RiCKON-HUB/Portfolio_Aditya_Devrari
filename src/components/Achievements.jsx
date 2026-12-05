import { achievements } from "../data/portfolioData.js";
import { asset } from "./utils.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

export default function Achievements() {
  return (
    <Section id="achievements" alt title="Achievements & Recognition" subtitle="Academic and leadership recognition, with certificates where available.">
      <div className="grid grid-2">
        {achievements.map((a) => (
          <article className="card ach" key={a.title}>
            {a.image && (
              <a className="ach-thumb" href={asset(a.image)} target="_blank" rel="noreferrer" title="Open certificate">
                <img src={asset(a.image)} alt={`Certificate: ${a.title}`} loading="lazy" />
              </a>
            )}
            <div className="ach-body">
              <div className="card-title"><div className="icon-box"><Icon name={a.icon} /></div><h3>{a.title}</h3></div>
              {(a.issuer || a.date) && <p className="muted small strong">{[a.issuer, a.date].filter(Boolean).join(" · ")}</p>}
              <p>{a.text}</p>
              {a.image && (
                <a className="btn btn-outline btn-sm" href={asset(a.image)} target="_blank" rel="noreferrer"><Icon name="ExternalLink" size={15} /> View Certificate</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
