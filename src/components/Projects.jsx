import { useState } from "react";
import { projects } from "../data/portfolioData";
import { techIcons } from "../data/techIcons";
import ProjectDialog from "./ProjectDialog";
import Rise from "./Rise";
import TechTags from "./TechTags";

const Projects = () => {
  const [open, setOpen] = useState(null);

  return (
    <section id="projects" className="section wrap">
      <h2>Projects</h2>
      <div className="cards project-row">
        {projects.map((project, index) => (
          <Rise key={project.title} className="card project" delay={(index % 3) * 0.07}>
            <div className={project.phone ? "shot shot-phone" : "shot"}>
              {project.screens.slice(0, project.phone ? 2 : 1).map((screen) => (
                <img
                  key={screen.caption}
                  src={screen.src}
                  alt={`${project.title}: ${screen.caption}`}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="project-copy">
              <div className="project-head">
                <h3>{project.title}</h3>
                <a
                  className="github-link"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} code on GitHub`}
                  title="View code on GitHub"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={techIcons.GitHub.path} />
                  </svg>
                </a>
              </div>
              <p>{project.summary}</p>
              <TechTags stack={project.stack} label={`${project.title} tech stack`} logosOnly />
              <div className="project-links">
                <button
                  type="button"
                  className="btn btn-main open-btn"
                  onClick={() => setOpen(project)}
                  aria-label={`Open ${project.title}`}
                >
                  Open project
                </button>
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noreferrer">
                    Live demo
                  </a>
                )}
              </div>
            </div>
          </Rise>
        ))}
      </div>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

export default Projects;
