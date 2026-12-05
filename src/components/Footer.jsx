import { personal, contact, footer } from "../data/portfolioData.js";
import { isPlaceholder } from "./utils.js";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{personal.name}</strong>
          <p>{personal.role}</p>
          <p className="italic">“{footer.tagline}”</p>
        </div>
        <div className="social-row">
          {!isPlaceholder(contact.linkedin) && <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="Linkedin" /></a>}
          {!isPlaceholder(contact.github) && <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="Github" /></a>}
          <a href={`mailto:${contact.email}`} aria-label="Email"><Icon name="Mail" /></a>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
    </footer>
  );
}
