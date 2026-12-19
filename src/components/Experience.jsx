import { useState } from "react";
import { experience } from "../data/portfolioData";
import Rise from "./Rise";

const Experience = () => {
  // Phones show one job's details at a time. Bigger screens show them all.
  const [open, setOpen] = useState(null);

  return (
    <section id="experience" className="section wrap split">
      <h2>Experience</h2>
      <ol className="jobs">
        {experience.map((job, index) => (
          <li key={job.period}>
            <Rise>
              <div className="job-head">
                <h3>{job.role}</h3>
                <p className="quiet">{job.period}</p>
              </div>
              <p className="job-company">{job.company}</p>
              <ul
                id={`job-${index}`}
                className={open === index ? "job-points" : "job-points phone-hidden"}
              >
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <button
                type="button"
                className="job-toggle phone-only"
                aria-expanded={open === index}
                aria-controls={`job-${index}`}
                aria-label={`Details for ${job.role}`}
                onClick={() => setOpen(open === index ? null : index)}
              />
            </Rise>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
