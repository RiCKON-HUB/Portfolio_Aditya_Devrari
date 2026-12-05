import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Education from "../components/Education.jsx";
import Projects from "../components/Projects.jsx";
import Skills from "../components/Skills.jsx";
import Certifications from "../components/Certifications.jsx";
import Leadership from "../components/Leadership.jsx";
import TravelExperience from "../components/TravelExperience.jsx";
import Entrepreneurship from "../components/Entrepreneurship.jsx";
import Career from "../components/Career.jsx";
import Learning from "../components/Learning.jsx";
import Achievements from "../components/Achievements.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Certifications />
        <Leadership />
        <TravelExperience />
        <Entrepreneurship />
        <Career />
        <Learning />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
