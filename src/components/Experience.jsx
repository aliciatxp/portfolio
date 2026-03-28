import { useState, useEffect, useRef } from "react";
import { EXPERIENCE, ACCENT_HEX } from "../data/portfolioData";
import { SectionLabel, sectionTitleStyle } from "./SectionHelpers";

function ExpItem({ exp }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const hex = ACCENT_HEX[exp.badgeColor] || "#ff5f2e";

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "160px 1fr",
        gap: "2rem",
        padding: "2.5rem 0",
        borderBottom: "1px solid #222",
        opacity:   visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {/* Left: date + badge */}
      <div style={{ paddingTop: "0.2rem" }}>
        <div style={{ fontSize:"0.7rem", color:"#7a7570", letterSpacing:"0.1em", marginBottom:"0.6rem", lineHeight:1.6 }}>
          {exp.date}
        </div>
        <div style={{
          display: "inline-block",
          fontFamily: "'Syne', sans-serif", fontWeight: 700,
          fontSize: "0.68rem", letterSpacing: "0.08em", textTransform: "uppercase",
          padding: "0.3rem 0.7rem", borderRadius: "2px",
          color: hex, border: `1px solid ${hex}`,
        }}>
          {exp.badge}
        </div>
      </div>

      {/* Right: role + bullets */}
      <div>
        <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"1.3rem", marginBottom:"0.25rem", color:"#f0ece4" }}>
          {exp.role}
        </div>
        <div style={{ fontSize:"0.78rem", color:"#7a7570", marginBottom:"1rem" }}>
          {exp.company}
        </div>
        <ul style={{ listStyle: "none" }}>
          {exp.bullets.map((bullet, i) => (
            <li key={i} style={{ fontSize:"0.8rem", lineHeight:1.75, color:"#9a9590", paddingLeft:"1.2rem", marginBottom:"0.55rem", position:"relative" }}>
              <span style={{ position:"absolute", left:0, color:"#ff5f2e", fontSize:"0.7rem", top:"0.2rem" }}>→</span>
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" style={{ padding:"6rem 3rem", background:"#0a0a0a" }}>
      <div style={{ maxWidth:"900px", margin:"0 auto" }}>
        <SectionLabel index="01" text="Experience" />
        <h2 style={sectionTitleStyle}>Where I've Worked</h2>
        {EXPERIENCE.map((exp, i) => <ExpItem key={i} exp={exp} />)}
      </div>
    </section>
  );
}