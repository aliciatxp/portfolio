import { useState, useEffect, useRef } from "react";
import { ACCENT_HEX } from "../data/portfolioData";
import { GithubIcon, StreamlitIcon } from "./Icons";

// ── Screenshot placeholder ────────────────────────────────────────────────
function ScreenshotPlaceholder({ label, hex }) {
  return (
    <div style={{
      width: "100%", aspectRatio: "16/9",
      background: `linear-gradient(135deg, ${hex}18, ${hex}08)`,
      border: `1px solid ${hex}30`, borderRadius: "4px",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: "0.5rem", color: hex,
      fontFamily: "'DM Mono', monospace", fontSize: "0.72rem",
      letterSpacing: "0.1em", textAlign: "center", padding: "1rem",
    }}>
      <span style={{ fontSize: "2rem", opacity: 0.5 }}>🖼</span>
      <span style={{ opacity: 0.7 }}>{label}</span>
      <span style={{ fontSize: "0.6rem", opacity: 0.4 }}>screenshot</span>
    </div>
  );
}

// ── Link icon resolver ────────────────────────────────────────────────────
function LinkIcon({ type, size = 14 }) {
  if (type === "github")    return <GithubIcon size={size} />;
  if (type === "streamlit") return <StreamlitIcon size={size} />;
  return null;
}

// ── Project Modal ─────────────────────────────────────────────────────────
function ProjectModal({ project, onClose }) {
  const [activeImg, setActiveImg] = useState(0);
  const overlayRef = useRef(null);
  const hex = ACCENT_HEX[project.color] || "#ff5f2e";

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1.5rem",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <style>{`
        @keyframes fadeIn  { from { opacity:0 } to { opacity:1 } }
        @keyframes slideUp { from { opacity:0; transform:translateY(30px) } to { opacity:1; transform:translateY(0) } }
        .modal-scroll::-webkit-scrollbar { width:4px }
        .modal-scroll::-webkit-scrollbar-track { background:transparent }
        .modal-scroll::-webkit-scrollbar-thumb { background:#333; border-radius:4px }
      `}</style>

      <div
        className="modal-scroll"
        style={{
          background: "#111", border: `1px solid ${hex}30`,
          borderRadius: "6px", width: "100%", maxWidth: "820px",
          maxHeight: "90vh", overflowY: "auto",
          animation: "slideUp 0.25s ease", position: "relative",
        }}
      >
        {/* Header */}
        <div style={{
          padding: "2rem 2rem 1.5rem", borderBottom: "1px solid #222",
          position: "sticky", top: 0, background: "#111", zIndex: 10,
          display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem",
        }}>
          <div>
            <div style={{ fontSize:"0.62rem", letterSpacing:"0.18em", textTransform:"uppercase", color:hex, marginBottom:"0.5rem", fontFamily:"'DM Mono', monospace" }}>
              Project {project.id}
            </div>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:"clamp(1.1rem,3vw,1.6rem)", lineHeight:1.15, color:"#f0ece4", margin:0 }}>
              {project.emoji} {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{ background:"none", border:"1px solid #333", borderRadius:"2px", color:"#7a7570", cursor:"pointer", padding:"0.4rem 0.7rem", fontFamily:"'DM Mono', monospace", fontSize:"0.7rem", flexShrink:0, transition:"all 0.2s" }}
            onMouseEnter={e => { e.target.style.borderColor = hex; e.target.style.color = hex; }}
            onMouseLeave={e => { e.target.style.borderColor = "#333"; e.target.style.color = "#7a7570"; }}
          >
            ✕ close
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "2rem" }}>
          <p style={{ fontFamily:"'DM Mono', monospace", fontSize:"0.82rem", lineHeight:1.85, color:"#9a9590", marginBottom:"1.5rem" }}>
            {project.fullDesc}
          </p>

          {/* Tech pills */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.4rem", marginBottom:"1.8rem" }}>
            {project.tech.map(t => (
              <span key={t} style={{ fontFamily:"'DM Mono', monospace", fontSize:"0.62rem", padding:"0.2rem 0.65rem", borderRadius:"20px", background:project.pillBg, color:hex, border:`1px solid ${hex}40`, letterSpacing:"0.05em" }}>
                {t}
              </span>
            ))}
          </div>

          {/* External links */}
          <div style={{ display:"flex", gap:"0.8rem", flexWrap:"wrap", marginBottom:"2rem" }}>
            {project.links.map(link => (
              <a
                key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                style={{ display:"inline-flex", alignItems:"center", gap:"0.5rem", fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"0.75rem", letterSpacing:"0.08em", textTransform:"uppercase", padding:"0.65rem 1.2rem", borderRadius:"2px", textDecoration:"none", background:hex, color:"#0a0a0a", transition:"all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = `4px 4px 0 ${hex}50`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
              >
                <LinkIcon type={link.type} />
                {link.label}
              </a>
            ))}
          </div>

          {/* Embedded demo */}
          {project.demo && (
            <div>
              <div style={{ fontFamily:"'DM Mono', monospace", fontSize:"0.62rem", letterSpacing:"0.18em", textTransform:"uppercase", color:"#7a7570", marginBottom:"1rem" }}>
                Live Demo
              </div>
              <iframe
                src={project.demo}
                style={{
                  width: "100%",
                  height: "600px",
                  border: `1px solid ${hex}30`,
                  borderRadius: "4px",
                  display: "block",
                }}
                allow="fullscreen"
              />
            </div>
          )}

          {/* Screenshots */}
          {project.images.length > 0 && (
            <div>
              <div style={{ fontFamily:"'DM Mono', monospace", fontSize:"0.62rem", letterSpacing:"0.18em", textTransform:"uppercase", color:"#7a7570", marginBottom:"1rem" }}>
                Screenshots
              </div>
              <div style={{ display:"flex", gap:"0.5rem", marginBottom:"1rem", flexWrap:"wrap" }}>
                {project.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    style={{ fontFamily:"'DM Mono', monospace", fontSize:"0.6rem", letterSpacing:"0.08em", padding:"0.3rem 0.7rem", borderRadius:"2px", cursor:"pointer", background:activeImg === i ? hex : "transparent", color:activeImg === i ? "#0a0a0a" : "#7a7570", border:`1px solid ${activeImg === i ? hex : "#2a2a2a"}`, transition:"all 0.15s" }}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
              {project.images[activeImg].src ? (
                <img
                  src={project.images[activeImg].src}
                  alt={project.images[activeImg].label}
                  style={{
                    width: "100%",
                    borderRadius: "4px",
                    border: `1px solid ${hex}30`,
                    display: "block",
                  }}
                />
              ) : (
                <ScreenshotPlaceholder label={project.images[activeImg].label} hex={hex} />
              )}
              <p style={{ fontFamily:"'DM Mono', monospace", fontSize:"0.68rem", color:"#7a7570", marginTop:"0.5rem", textAlign:"center", fontStyle:"italic" }}>
                {project.images[activeImg].description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Project Card ──────────────────────────────────────────────────────────
export default function ProjectCard({ project }) {
  const [hovered, setHovered]       = useState(false);
  const [modalOpen, setModalOpen]   = useState(false);
  const hex = ACCENT_HEX[project.color] || "#ff5f2e";

  return (
    <>
      <div
        style={{
          background:   hovered ? "#1c1c1c" : "#181818",
          padding:      "2.2rem",
          position:     "relative",
          overflow:     "hidden",
          transition:   "background 0.2s",
          gridColumn:   project.highlight ? "1 / -1" : undefined,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Gradient overlay on hover */}
        <div style={{ position:"absolute", inset:0, background:`linear-gradient(135deg, ${hex}08, transparent 60%)`, opacity:hovered ? 1 : 0, transition:"opacity 0.3s", pointerEvents:"none" }} />

        {/* Big number */}
        <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:"4rem", lineHeight:1, color:hovered ? `${hex}38` : `${hex}18`, position:"absolute", top:"1rem", right:"1.5rem", pointerEvents:"none", transition:"color 0.3s" }}>
          {project.id}
        </div>

        <div style={{ fontSize:"1.8rem", marginBottom:"1rem" }}>{project.emoji}</div>
        <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"1.1rem", marginBottom:"0.7rem", lineHeight:1.2, color:"#f0ece4" }}>
          {project.title}
        </div>
        <div style={{ fontSize:"0.78rem", lineHeight:1.7, color:"#7a7570", marginBottom:"1.3rem" }}>
          {project.shortDesc}
        </div>

        {/* Tech pills */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:"0.4rem", marginBottom:"1.5rem" }}>
          {project.tech.map(t => (
            <span key={t} style={{ fontFamily:"'DM Mono', monospace", fontSize:"0.62rem", padding:"0.2rem 0.6rem", borderRadius:"20px", letterSpacing:"0.05em", background:project.pillBg, color:hex, border:`1px solid ${hex}40` }}>
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", alignItems:"center" }}>
          <button
            onClick={() => setModalOpen(true)}
            style={{ display:"inline-flex", alignItems:"center", gap:"0.45rem", fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"0.7rem", letterSpacing:"0.1em", textTransform:"uppercase", color:"#0a0a0a", background:hex, padding:"0.55rem 1.1rem", border:"none", borderRadius:"2px", cursor:"pointer", transition:"transform 0.2s, box-shadow 0.2s" }}
            onMouseOver={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = `4px 4px 0 ${hex}50`; }}
            onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
          >
            Learn More ↗
          </button>

          {project.links.map(link => (
            <a
              key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{ display:"inline-flex", alignItems:"center", gap:"0.4rem", fontSize:"0.7rem", letterSpacing:"0.1em", textTransform:"uppercase", color:hex, textDecoration:"none", transition:"gap 0.2s", fontFamily:"'DM Mono', monospace" }}
              onMouseOver={e => e.currentTarget.style.gap = "0.65rem"}
              onMouseOut={e => e.currentTarget.style.gap = "0.4rem"}
            >
              <LinkIcon type={link.type} size={13} />
              {link.label} →
            </a>
          ))}
        </div>
      </div>

      {modalOpen && <ProjectModal project={project} onClose={() => setModalOpen(false)} />}
    </>
  );
}