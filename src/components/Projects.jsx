import { links, projects } from "../data/portfolioData";

const Projects = () => (
  <section id="projects" className="section wrap">
    <h2>Things I&apos;ve made</h2>
    <div className="projects">
      {projects.map((project) => (
        <article key={project.title} className="project pixel-box">
          <div className={project.phone ? "shot shot-phone" : "shot"}>
            <img src={project.image} alt={project.imageAlt} loading="lazy" />
          </div>
          <div className="project-body">
            <p className="project-kind">{project.kind}</p>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <p className="project-stack">{project.stack.join(", ")}</p>
            <div className="project-links">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  Live demo
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} code on GitHub`}
              >
                Code on GitHub
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
    <p className="more">
      More is on the way. Until then, have a look around{" "}
      <a href={links.github} target="_blank" rel="noreferrer">
        my GitHub
      </a>
      .
    </p>
  </section>
);

export default Projects;
