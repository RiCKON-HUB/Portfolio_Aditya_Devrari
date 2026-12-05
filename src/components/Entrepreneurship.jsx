import { entrepreneurship as e } from "../data/portfolioData.js";
import { asset } from "./utils.js";
import Section from "./Section.jsx";
import Icon from "./Icon.jsx";

const Slot = ({ label, icon }) => (
  <div className="mock placeholder"><Icon name={icon} size={24} /><span>{label}</span></div>
);

export default function Entrepreneurship() {
  return (
    <Section id="entrepreneurship" title="Entrepreneurial Initiative" subtitle={e.type}>
      <div className="card">
        <h3>{e.title}</h3>
        <p>{e.overview}</p>
        <div className="chips">{e.areas.map((a) => <span className="chip" key={a}>{a}</span>)}</div>
        <p className="quote-sm">{e.learning}</p>
      </div>

      <div className="brand-grid mt">
        <div className="card">
          <h4>Logo</h4>
          {e.logo ? <img className="mock" src={asset(e.logo)} alt="LASAPIEN logo" /> : <Slot label="Logo placeholder" icon="Sparkles" />}
          <h4>Brand colour palette</h4>
          <div className="swatches">
            {e.palette.map((c) => (
              <div key={c.hex} className="swatch"><span style={{ background: c.hex }} /><small>{c.name}<br />{c.hex}</small></div>
            ))}
          </div>
        </div>
        <div className="card">
          <h4>Clothing mockups & product concepts</h4>
          <div className="grid grid-2">
            {e.gallery.length
              ? e.gallery.map((g) => <img className="mock" key={g} src={asset(g)} alt="Product concept" />)
              : <><Slot label="Mockup placeholder" icon="Shirt" /><Slot label="Concept placeholder" icon="Palette" /></>}
          </div>
        </div>
        <div className="card">
          <h4>Instagram campaign preview</h4>
          <div className="grid grid-2">
            {e.instagram.length
              ? e.instagram.map((g) => <img className="mock" key={g} src={asset(g)} alt="Instagram campaign" />)
              : <><Slot label="Teaser post" icon="Instagram" /><Slot label="Campaign post" icon="Instagram" /></>}
          </div>
        </div>
      </div>
    </Section>
  );
}
