import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { experience } from "../data/portfolioData";

const Motion = motion;

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <section id="experience" className="section wrap">
      <h2>Where I&apos;ve worked</h2>
      <div className="path" ref={ref}>
        <div className="path-line" aria-hidden="true">
          <Motion.div style={{ scaleY: scrollYProgress }} />
        </div>
        <ol>
          {experience.map((job) => (
            <li key={job.period} className="job">
              <p className="job-period">{job.period}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="job-company">{job.company}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
