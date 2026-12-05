import { travelExperience as t } from "../data/portfolioData.js";
import { asset, isPlaceholder } from "./utils.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

export default function TravelExperience() {
  return (
    <Section id="experience" title="Travel Management Experience" subtitle={t.type}>
      <div className="card">
        <div className="card-title"><div className="icon-box"><Icon name="Compass" /></div><h3>{t.title}</h3></div>
        {(!isPlaceholder(t.organisation) || !isPlaceholder(t.period)) && (
          <p className="muted strong">
            {[t.organisation, t.period].filter((v) => !isPlaceholder(v)).join(" · ")}
          </p>
        )}
        <p>{t.overview}</p>
        <div className="chips">{t.areas.map((a) => <span className="chip" key={a}>{a}</span>)}</div>
        <p className="quote-sm">{t.learning}</p>
      </div>
      <div className="gallery mt">
        {t.photos.map((p) => (
          <figure key={p.src}>
            <a href={asset(p.src)} target="_blank" rel="noreferrer">
              <img src={asset(p.src)} alt={p.caption} loading="lazy" />
            </a>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
