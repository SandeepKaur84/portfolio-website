import { useState } from "react";
import { alsoKnow, skills } from "../data/portfolioData";
import { techIcons } from "../data/techIcons";
import Rise from "./Rise";

const groups = ["All", ...new Set(skills.map((skill) => skill.group))];

// Near-black logos would disappear in dark mode, so they use the text colour.
const logoColor = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r + g + b < 120 ? "currentColor" : `#${hex}`;
};

const Skills = () => {
  const [active, setActive] = useState("All");

  return (
    <section id="skills" className="section wrap">
      <h2>Skills</h2>
      <div className="filters" role="group" aria-label="Highlight skills by type">
        {groups.map((group) => (
          <button
            key={group}
            type="button"
            aria-pressed={active === group}
            onClick={() => setActive(group)}
          >
            {group}
          </button>
        ))}
      </div>
      <Rise>
        <ul className="skills">
          {skills.map(({ name, group }) => {
            const icon = techIcons[name];
            const dim = active !== "All" && active !== group;
            return (
              <li key={name} className={dim ? "card skill is-dim" : "card skill"}>
                {icon && (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    style={{ fill: logoColor(icon.hex) }}
                  >
                    <path d={icon.path} />
                  </svg>
                )}
                {name}
              </li>
            );
          })}
        </ul>
      </Rise>
      <p className="also">
        <strong>I also know</strong> {alsoKnow}
      </p>
    </section>
  );
};

export default Skills;
