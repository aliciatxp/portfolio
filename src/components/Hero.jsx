export default function Hero({ onNav }) {
  const btnHover = (e, primary) => {
    e.currentTarget.style.transform  = "translate(-3px,-3px)";
    e.currentTarget.style.boxShadow  = primary ? "6px 6px 0 #ffd166" : "6px 6px 0 #222";
  };
  const btnLeave = (e) => {
    e.currentTarget.style.transform = "";
    e.currentTarget.style.boxShadow = "";
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display:   "flex",
        alignItems:"center",
        padding:   "8rem 3rem 4rem",
        position:  "relative",
        overflow:  "hidden",
      }}
    >
      {/* Grid background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage:
          "linear-gradient(rgba(255,95,46,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,95,46,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents:  "none",
      }} />

      {/* Blobs */}
      <div style={{ position:"absolute", width:"600px", height:"600px", borderRadius:"50%", background:"radial-gradient(circle, rgba(255,95,46,0.12) 0%, transparent 70%)", top:"-100px", right:"-100px", animation:"blobFloat 8s ease-in-out infinite", pointerEvents:"none" }} />
      <div style={{ position:"absolute", width:"400px", height:"400px", borderRadius:"50%", background:"radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)", bottom:"50px", left:"200px", animation:"blobFloat 11s ease-in-out infinite reverse", pointerEvents:"none" }} />

      {/* Content */}
      <div style={{ position:"relative", zIndex:1, maxWidth:"900px" }}>
        <div style={{
          display:"inline-flex", alignItems:"center", gap:"0.5rem",
          fontSize:"0.7rem", letterSpacing:"0.15em", textTransform:"uppercase",
          color:"#ff5f2e", marginBottom:"1.5rem",
          border:"1px solid rgba(255,95,46,0.3)", padding:"0.4rem 0.9rem", borderRadius:"2px",
        }}>
          <span style={{ width:"6px", height:"6px", background:"#ff5f2e", borderRadius:"50%", display:"inline-block", animation:"pulse 2s infinite" }} />
          Based in Singapore
        </div>

        <h1 style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:"clamp(4rem,10vw,8.5rem)", lineHeight:0.9, letterSpacing:"-0.03em", marginBottom:"0.3rem" }}>
          <span style={{ color:"#f0ece4" }}>Alicia</span><br />
          <span style={{ WebkitTextStroke:"2px #f0ece4", color:"transparent" }}>Tan.</span>
        </h1>

        <p style={{ fontFamily:"'Instrument Serif', serif", fontStyle:"italic", fontSize:"clamp(1.3rem,3vw,2rem)", color:"#ffd166", margin:"1rem 0 1.5rem" }}>
          Data Analyst
        </p>

        <p style={{ fontSize:"0.85rem", lineHeight:1.8, color:"#7a7570", maxWidth:"520px", marginBottom:"2.5rem" }}>
          I transform complex datasets into actionable insights — building dashboards, training ML models, and running geospatial analyses across government, transport, and maritime industries.
        </p>

        <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap" }}>
          {[
            { label: "View Experience →", target: "experience", primary: true },
            { label: "Get in Touch",       target: "contact",    primary: false },
          ].map(({ label, target, primary }) => (
            <button
              key={label}
              onClick={() => onNav(target)}
              onMouseOver={(e) => btnHover(e, primary)}
              onMouseOut={btnLeave}
              style={{
                fontFamily:    "'Syne', sans-serif",
                fontWeight:    700,
                fontSize:      "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                background:    primary ? "#ff5f2e" : "transparent",
                color:         primary ? "#fff" : "#f0ece4",
                padding:       "0.9rem 2rem",
                border:        primary ? "none" : "1px solid #222",
                borderRadius:  "2px",
                cursor:        "pointer",
                transition:    "transform 0.2s, box-shadow 0.2s",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position:"absolute", bottom:"2.5rem", right:"3rem", display:"flex", flexDirection:"column", alignItems:"center", gap:"0.6rem", fontSize:"0.65rem", letterSpacing:"0.15em", textTransform:"uppercase", color:"#7a7570" }}>
        <span>Scroll</span>
        <div style={{ width:"1px", height:"60px", background:"linear-gradient(to bottom, #ff5f2e, transparent)", animation:"scrollLine 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}