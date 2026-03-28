import { SectionLabel, sectionTitleStyle } from "./SectionHelpers";

export default function Education() {
  return (
    <section id="education" style={{ padding: "6rem 3rem", background: "#111111" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <SectionLabel index="04" text="Education" />
        <h2 style={sectionTitleStyle}>Academic Background</h2>

        <div style={{ display:"flex", gap:"2rem", alignItems:"flex-start", background:"#181818", border:"1px solid #222", padding:"2rem", position:"relative", overflow:"hidden" }}>
          {/* Left accent bar */}
          <div style={{ position:"absolute", top:0, left:0, bottom:0, width:"3px", background:"linear-gradient(to bottom, #ffd166, #a78bfa)" }} />

          <div style={{ width:"56px", height:"56px", flexShrink:0, background:"#111", border:"1px solid #222", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem", borderRadius:"2px" }}>
            🎓
          </div>

          <div>
            <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"1.2rem", marginBottom:"0.3rem", color:"#f0ece4" }}>
              B.Sc. Data Science and Analytics
            </div>
            <div style={{ fontSize:"0.8rem", color:"#ffd166", marginBottom:"0.3rem" }}>
              National University of Singapore (NUS)
            </div>
            <div style={{ fontSize:"0.72rem", color:"#7a7570", marginBottom:"0.8rem" }}>
              Aug 2022 – Jul 2026 · Minor in Computer Science
            </div>
            <div style={{ fontSize:"0.72rem", color:"#6a6560", lineHeight:1.6 }}>
              <span style={{ color:"#7a7570" }}>Relevant coursework: </span>
              Machine Learning · Database Systems · Data Structures & Algorithms · Statistical Modelling · High-Dimensional Statistics · Data Visualisation · Data Science in Practice
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}