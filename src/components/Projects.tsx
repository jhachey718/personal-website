import { projects } from "../content";
import ProjectEntry from "./ProjectEntry";

export default function Projects() {
  return (
    <section
      className="section section-land"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="wrap section-grid">
        <h2 className="section-title" id="projects-title">
          Projects
        </h2>
        <ul className="project-list">
          {projects.map((project) => (
            <ProjectEntry key={project.title} project={project} />
          ))}
        </ul>
      </div>
    </section>
  );
}
