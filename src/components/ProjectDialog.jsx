import { useEffect, useRef, useState } from "react";
import { techIcons } from "../data/techIcons";
import CrossIcon from "./CrossIcon";
import TechTags from "./TechTags";

const ProjectDialog = ({ project, onClose }) => {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);
  const { screens } = project;
  const screen = screens[current];

  const move = (step) =>
    setCurrent((index) => (index + step + screens.length) % screens.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog.close();
    };
  }, []);

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  };

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
      onKeyDown={onKeyDown}
    >
      <div className="dialog-body">
        <header className="dialog-head">
          <div>
            <h3 id="dialog-title">{project.title}</h3>
            <p className="quiet">{project.kind}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close project">
            <CrossIcon />
          </button>
        </header>

        <div className="dialog-main">
          <div>
            <figure className={project.phone ? "viewer viewer-phone" : "viewer"}>
              <img src={screen.src} alt={`${project.title}: ${screen.caption}`} />
              <figcaption aria-live="polite">
                <button type="button" className="arrow" onClick={() => move(-1)} aria-label="Previous screen">
                  ←
                </button>
                <span>
                  {screen.caption} ({current + 1} of {screens.length})
                </span>
                <button type="button" className="arrow" onClick={() => move(1)} aria-label="Next screen">
                  →
                </button>
              </figcaption>
            </figure>

            <div className={project.phone ? "thumbs thumbs-phone" : "thumbs"}>
              {screens.map((item, index) => (
                <button
                  key={item.caption}
                  type="button"
                  aria-label={`Show screen: ${item.caption}`}
                  aria-current={index === current}
                  onClick={() => setCurrent(index)}
                >
                  <img src={item.src} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="dialog-info">
            <h4>What it does</h4>
            <ul className="features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <h4>Tech stack</h4>
            <TechTags stack={project.stack} />
            <div className="actions">
              {project.demoUrl && (
                <a className="btn btn-main" href={project.demoUrl} target="_blank" rel="noreferrer">
                  Live demo
                </a>
              )}
              <a className="btn" href={project.githubUrl} target="_blank" rel="noreferrer">
                <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={techIcons.GitHub.path} />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default ProjectDialog;
