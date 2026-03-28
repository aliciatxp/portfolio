import { SectionLabel, sectionTitleStyle } from "./SectionHelpers";
import { GithubIcon, LinkedInIcon } from "./Icons";

const CONTACT_LINKS = [
  { href: "https://github.com/aliciatxp",          icon: <GithubIcon size={16} />,   label: "GitHub" },
  { href: "https://www.linkedin.com/in/aliciatxp/", icon: <LinkedInIcon size={16} />, label: "LinkedIn" },
];

export default function Contact() {
  return (
    <section id="contact" style={{ padding:"6rem 3rem", background:"#0a0a0a", textAlign:"center", position:"relative", overflow:"hidden" }}>
      {/* Background text */}
      <div style={{ position:"absolute", fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:"clamp(6rem,18vw,16rem)", color:"rgba(255,255,255,0.02)", letterSpacing:"-0.05em", lineHeight:1, top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none", whiteSpace:"nowrap" }}>
        LET'S TALK
      </div>

      <div style={{ position:"relative", zIndex:1, maxWidth:"600px", margin:"0 auto" }}>
        <SectionLabel index="05" text="Contact" center />
        <h2 style={{ ...sectionTitleStyle, marginBottom:"2rem", textAlign:"center" }}>Get In Touch</h2>

        <a
          href="mailto:aliciatxp@u.nus.edu"
          onMouseOver={e => e.target.style.color = "#ff5f2e"}
          onMouseOut={e => e.target.style.color = "#f0ece4"}
          style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:"clamp(1rem,2.5vw,1.6rem)", color:"#f0ece4", textDecoration:"none", display:"block", marginBottom:"2rem", transition:"color 0.2s", wordBreak:"break-all" }}
        >
          aliciatxp@u.nus.edu
        </a>

        <div style={{ display:"flex", justifyContent:"center", gap:"1rem", flexWrap:"wrap" }}>
          {CONTACT_LINKS.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseOver={e => { const el = e.currentTarget; el.style.color = "#f0ece4"; el.style.borderColor = "#ff5f2e"; el.style.transform = "translate(-2px,-2px)"; }}
              onMouseOut={e => { const el = e.currentTarget; el.style.color = "#7a7570"; el.style.borderColor = "#222"; el.style.transform = ""; }}
              style={{ display:"flex", alignItems:"center", gap:"0.5rem", fontSize:"0.72rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"#7a7570", textDecoration:"none", border:"1px solid #222", padding:"0.7rem 1.2rem", borderRadius:"2px", transition:"color 0.2s, border-color 0.2s, transform 0.2s" }}
            >
              {icon} {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}