import { NAV_LINKS } from "../data/portfolioData";

export default function Navbar({ activeSection, onNav }) {
  return (
    <nav style={{
      position:   "fixed",
      top: 0, left: 0, right: 0,
      zIndex:     100,
      display:    "flex",
      justifyContent: "space-between",
      alignItems:     "center",
      padding:    "1.4rem 3rem",
      background: "rgba(10,10,10,0.85)",
      backdropFilter: "blur(16px)",
      borderBottom:   "1px solid #222",
    }}>

      <ul style={{ display: "flex", gap: "2.2rem", listStyle: "none" }}>
        {NAV_LINKS.map(({ id, label }) => (
          <li key={id}>
            <button
              onClick={() => onNav(id)}
              style={{
                fontFamily:    "'DM Mono', monospace",
                fontSize:      "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color:         activeSection === id ? "#ff5f2e" : "#7a7570",
                background:    "none",
                border:        "none",
                cursor:        "pointer",
                transition:    "color 0.2s",
              }}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}