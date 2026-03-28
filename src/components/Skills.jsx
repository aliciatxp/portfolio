import { useState } from "react";
import { SKILLS, ACCENT_HEX } from "../data/portfolioData";
import { SectionLabel, sectionTitleStyle } from "./SectionHelpers";

function SkillCard({ skill }) {
  const [hovered, setHovered] = useState(false);
  const hex = ACCENT_HEX[skill.accent] || "#ff5f2e";

  return (
    <div
      style={{ background: hovered ? "#1d1d1d" : "#181818", padding: "2rem", transition: "background 0.2s", position: "relative", overflow: "hidden" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent line */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:"2px", background:hex, transform:hovered ? "scaleX(1)" : "scaleX(0)", transformOrigin:"left", transition:"transform 0.3s ease" }} />

      <div style={{ fontSize: "1.6rem", marginBottom: "0.8rem" }}>{skill.icon}</div>
      <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"0.85rem", letterSpacing:"0.05em", textTransform:"uppercase", marginBottom:"1rem", color:"#f0ece4" }}>
        {skill.title}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {skill.tags.map(tag => (
          <span key={tag} style={{ fontSize:"0.65rem", padding:"0.25rem 0.6rem", border:`1px solid ${hovered ? hex : "#222"}`, borderRadius:"2px", color:hovered ? "#f0ece4" : "#7a7570", transition:"border-color 0.2s, color 0.2s" }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "6rem 3rem", background: "#0a0a0a" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <SectionLabel index="03" text="Skills" />
        <h2 style={sectionTitleStyle}>What I Work With</h2>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:"1px", border:"1px solid #222" }}>
          {SKILLS.map(skill => <SkillCard key={skill.title} skill={skill} />)}
        </div>
      </div>
    </section>
  );
}