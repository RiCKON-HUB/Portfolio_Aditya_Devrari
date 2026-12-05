import { personal, contact } from "../data/portfolioData.js";
import { asset, isPlaceholder } from "./utils.js";
import Icon from "./Icon.jsx";
import CVButton from "./CVButton.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="badge"><span className="dot" /> {personal.availability}</span>
          <h1>{personal.name.toUpperCase()}</h1>
          <p className="hero-role">{personal.role}</p>
          <p className="hero-headline">“{personal.headline}”</p>
          <p className="hero-intro">{personal.intro}</p>
          <div className="btn-row">
            <a href="#projects" className="btn btn-accent">Explore My Work <Icon name="ArrowRight" size={16} /></a>
            <CVButton className="btn btn-outline-light" label="Download My CV" />
          </div>
          <div className="social-row">
            {!isPlaceholder(contact.linkedin) && (
              <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="Linkedin" /></a>
            )}
            {!isPlaceholder(contact.github) && (
              <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="Github" /></a>
            )}
          </div>
        </div>
        <div className="hero-photo">
          <img src={asset(personal.photo)} alt={`Portrait of ${personal.name}`} />
        </div>
      </div>
    </section>
  );
}
