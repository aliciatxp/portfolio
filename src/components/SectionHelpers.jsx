export function SectionLabel({ index, text, center = false }) {
  return (
    <div style={{
      fontSize: "0.65rem",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "#ff5f2e",
      marginBottom: "0.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: center ? "center" : "flex-start",
      gap: "0.7rem",
    }}>
      {index} / {text}
      {!center && (
        <span style={{ flex:1, maxWidth:"60px", height:"1px", background:"#ff5f2e", opacity:0.4, display:"block" }} />
      )}
    </div>
  );
}

export const sectionTitleStyle = {
  fontFamily:    "'Syne', sans-serif",
  fontWeight:    800,
  fontSize:      "clamp(2rem,5vw,3.5rem)",
  lineHeight:    1,
  letterSpacing: "-0.02em",
  marginBottom:  "3rem",
  color:         "#f0ece4",
};