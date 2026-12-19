import { motion, useReducedMotion } from "framer-motion";
import { education, recognition } from "../data/portfolioData";
import Rise from "./Rise";

const Motion = motion;

const icons = {
  trophy: "M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8M10 18h4",
  code: "m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  cup: "M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5ZM16 11h2a2 2 0 0 1 0 5h-2M8.5 3v3M12.5 3v3",
};

// A ring that fills up to the CGPA, where a full circle is 10.
const Grade = ({ cgpa }) => {
  const still = useReducedMotion();

  return (
    <div className="grade">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="53" />
        <Motion.circle
          className="grade-fill"
          cx="60"
          cy="60"
          r="53"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: cgpa / 10 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: still ? 0 : 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <p>
        <strong>{cgpa}</strong> CGPA
      </p>
    </div>
  );
};

const Education = () => (
  <section id="education" className="section wrap">
    <h2>Education</h2>
    <div className="degrees">
      {education.map((item, index) => (
        <Rise key={item.title} className="card degree" delay={index * 0.07}>
          <Grade cgpa={item.cgpa} />
          <div>
            <p className="degree-years">{item.period}</p>
            <h3>{item.title}</h3>
            <p className="quiet">{item.place}</p>
          </div>
        </Rise>
      ))}
    </div>

    <h3 className="awards-title">Awards and courses</h3>
    <ul className="awards">
      {recognition.map((item) => (
        <li key={item.title}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={icons[item.icon]} />
          </svg>
          <div>
            <h4>{item.title}</h4>
            <p className="quiet">{item.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Education;
