import { useEffect } from "react";
import { theme } from "./data/portfolioData.js";
import Home from "./pages/Home.jsx";

export default function App() {
  // Apply theme colours from portfolioData.js as CSS variables
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--navy", theme.navy);
    r.setProperty("--white", theme.white);
    r.setProperty("--bg", theme.background);
    r.setProperty("--accent", theme.accent);
    r.setProperty("--text", theme.text);
  }, []);
  return <Home />;
}
