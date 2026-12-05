import { useEffect, useState } from "react";
import { personal } from "../data/portfolioData.js";
import Icon from "./Icon.jsx";
import CVButton from "./CVButton.jsx";

const links = [
  ["Home", "home"], ["About", "about"], ["Education", "education"], ["Projects", "projects"],
  ["Skills", "skills"], ["Certifications", "certifications"], ["Leadership", "leadership"], ["Experience", "experience"],
  ["Entrepreneurship", "entrepreneurship"], ["Achievements", "achievements"], ["Contact", "contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>{personal.name}</a>
        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <CVButton className="btn btn-primary btn-sm nav-cv" />
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "X" : "Menu"} size={24} />
        </button>
      </div>
    </header>
  );
}
