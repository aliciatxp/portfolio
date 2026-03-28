import { PROJECTS } from "../data/portfolioData";
import ProjectCard from "./ProjectCard";
import { SectionLabel, sectionTitleStyle } from "./SectionHelpers";

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "6rem 3rem", background: "#111111" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <SectionLabel index="02" text="Projects" />
        <h2 style={sectionTitleStyle}>Things I've Built</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1px",
          border: "1px solid #222",
        }}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}