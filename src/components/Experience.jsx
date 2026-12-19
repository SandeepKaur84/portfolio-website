import { experience } from "../data/portfolioData";
import Rise from "./Rise";

const Experience = () => (
  <section id="experience" className="section wrap split">
    <h2>Experience</h2>
    <ol className="jobs">
      {experience.map((job) => (
        <li key={job.period}>
          <Rise>
            <div className="job-head">
              <h3>{job.role}</h3>
              <p className="quiet">{job.period}</p>
            </div>
            <p className="job-company">{job.company}</p>
            <ul className="job-points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Rise>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
