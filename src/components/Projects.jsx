import { useEffect, useState } from "react";
import { projects } from "../data/portfolioData.js";
import { asset } from "./utils.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

function Preview({ p }) {
  return p.image ? (
    <img className="proj-img" src={asset(p.image)} alt={`${p.title} preview`} />
  ) : (
    <div className="proj-img placeholder"><Icon name="ImageIcon" size={28} /><span>Project Preview Coming Soon</span></div>
  );
}

function Links({ p }) {
  return (
    <div className="btn-row">
      {p.report && <a className="btn btn-outline btn-sm" href={asset(p.report)} target="_blank" rel="noreferrer"><Icon name="FileText" size={15} /> Download Report</a>}
      {p.excel && <a className="btn btn-outline btn-sm" href={asset(p.excel)} download><Icon name="Table" size={15} /> Excel File</a>}
      {p.dashboard && <a className="btn btn-outline btn-sm" href={p.dashboard} target="_blank" rel="noreferrer"><Icon name="BarChart3" size={15} /> Dashboard</a>}
      {p.repo && <a className="btn btn-outline btn-sm" href={p.repo} target="_blank" rel="noreferrer"><Icon name="Github" size={15} /> Repository</a>}
    </div>
  );
}

function Modal({ p, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="X" /></button>
        <span className="tag">{p.category}</span>
        <h3>{p.title}</h3>
        <Preview p={p} />
        <p>{p.overview}</p>
        <h4>Objectives</h4>
        <ul>{p.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
        <h4>Key areas</h4>
        <div className="chips">{p.keyAreas.map((k) => <span className="chip" key={k}>{k}</span>)}</div>
        <h4>Tools & techniques</h4>
        <div className="chips">{p.tools.map((k) => <span className="chip chip-solid" key={k}>{k}</span>)}</div>
        <h4>Skills demonstrated</h4>
        <div className="chips">{p.skills.map((k) => <span className="chip" key={k}>{k}</span>)}</div>
        <h4>Findings & deliverables</h4>
        <div className="grid grid-2">
          {p.sections.map((s) => (
            <div className="slot" key={s.label}>
              <strong>{s.label}</strong>
              {s.content ? <p>{s.content}</p> : <p className="muted">Coming soon – not yet added.</p>}
            </div>
          ))}
        </div>
        <Links p={p} />
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(null);
  return (
    <Section id="projects" title="Projects & Practical Experience" subtitle="Academic projects in corporate finance, financial analysis, statistics and business research.">
      <div className="grid grid-2">
        {projects.map((p) => (
          <article className="card project" key={p.id}>
            <Preview p={p} />
            <span className="tag">{p.category}</span>
            <h3>{p.title}</h3>
            <p>{p.overview}</p>
            <div className="chips">{p.tools.map((t) => <span className="chip chip-solid" key={t}>{t}</span>)}</div>
            <div className="btn-row">
              <button className="btn btn-primary btn-sm" onClick={() => setActive(p)}>View Project <Icon name="ArrowRight" size={15} /></button>
              {p.report && <a className="btn btn-outline btn-sm" href={asset(p.report)} target="_blank" rel="noreferrer"><Icon name="Download" size={15} /> Download Report</a>}
            </div>
          </article>
        ))}
      </div>
      {active && <Modal p={active} onClose={() => setActive(null)} />}
    </Section>
  );
}
