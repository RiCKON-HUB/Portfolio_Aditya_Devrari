import { useState } from "react";
import { certifications } from "../data/portfolioData.js";
import { asset, formatDate } from "./utils.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

const issuers = ["All", ...new Set(certifications.map((c) => c.issuer))];

export default function Certifications() {
  const [filter, setFilter] = useState("All");
  const list = certifications
    .filter((c) => filter === "All" || c.issuer === filter)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Section id="certifications" title="Certifications" subtitle={`${certifications.length} completed courses and programs, newest first.`}>
      <div className="filters">
        {issuers.map((i) => (
          <button key={i} className={`filter ${filter === i ? "active" : ""}`} onClick={() => setFilter(i)}>{i}</button>
        ))}
      </div>
      <div className="grid grid-3">
        {list.map((c) => (
          <article className="card cert" key={c.credentialId}>
            <div className="cert-top"><Icon name="BadgeCheck" /><span>{c.issuer}</span></div>
            <h3>{c.title}</h3>
            <p className="muted small">Completed {formatDate(c.date)} · {c.duration}</p>
            {c.skills && <div className="chips">{c.skills.map((s) => <span className="chip" key={s}>{s}</span>)}</div>}
            <p className="cert-id" title={c.credentialId}>ID: {c.credentialId.length > 18 ? c.credentialId.slice(0, 16) + "…" : c.credentialId}</p>
            {c.uploaded ? (
              <a className="btn btn-outline btn-sm" href={asset(c.file)} target="_blank" rel="noreferrer"><Icon name="ExternalLink" size={15} /> View Certificate</a>
            ) : (
              <span className="muted small">Certificate file coming soon</span>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
