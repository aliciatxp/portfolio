import { useState, useEffect } from "react";
import Navbar        from "./components/Navbar";
import Hero          from "./components/Hero";
import Experience    from "./components/Experience";
import Projects      from "./components/Projects";
import Skills        from "./components/Skills";
import Education     from "./components/Education";
import Contact       from "./components/Contact";
import Footer        from "./components/Footer";
import { NAV_LINKS } from "./data/portfolioData";

const CSS_VARS = {
  "--bg":      "#0a0a0a",
  "--surface": "#111111",
  "--surface2":"#181818",
  "--border":  "#222",
  "--text":    "#f0ece4",
  "--muted":   "#7a7570",
  "--accent1": "#ff5f2e",
  "--accent2": "#ffd166",
  "--accent3": "#06d6a0",
  "--accent4": "#a78bfa",
  "--accent5": "#38bdf8",
};

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // Track which section is in view for nav highlighting
  useEffect(() => {
    const ids = ["hero", ...NAV_LINKS.map(l => l.id)];
    const obs  = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.3 }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ ...CSS_VARS, background: "var(--bg)", color: "var(--text)", fontFamily: "'DM Mono', monospace", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&family=Instrument+Serif:ital@0;1&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        a, button { cursor: pointer; }
        @keyframes pulse      { 0%,100%{opacity:1;transform:scale(1);}   50%{opacity:0.4;transform:scale(0.8);} }
        @keyframes blobFloat  { 0%,100%{transform:translateY(0) scale(1);} 50%{transform:translateY(-30px) scale(1.05);} }
        @keyframes scrollLine { 0%{transform:scaleY(0);transform-origin:top;} 50%{transform:scaleY(1);transform-origin:top;} 51%{transform:scaleY(1);transform-origin:bottom;} 100%{transform:scaleY(0);transform-origin:bottom;} }
      `}</style>

      <Navbar
        activeSection={activeSection}
        onNav={scrollTo}
      />

      <main>
        <Hero       onNav={scrollTo} />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}