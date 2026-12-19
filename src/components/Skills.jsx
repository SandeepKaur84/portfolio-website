import { useState } from "react";
import { alsoKnow, skills } from "../data/portfolioData";
import { techIcons } from "../data/techIcons";
import Rise from "./Rise";

// How many skills a phone shows before "Show all" is tapped.
const phoneLimit = 9;

const groups = ["All", ...new Set(skills.map((skill) => skill.group))];

// Near-black logos would disappear in dark mode, so they use the text colour.
const logoColor = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r + g + b < 120 ? "currentColor" : `#${hex}`;
};

const Skills = () => {
  const [active, setActive] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const shortList = active === "All" && !showAll;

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
          {skills.map(({ name, group }, index) => {
            const icon = techIcons[name];
            const dim = active !== "All" && active !== group;
            const extra = shortList && index >= phoneLimit;
            return (
              <li
                key={name}
                className={`card skill ${dim ? "is-dim" : ""} ${extra ? "phone-hidden" : ""}`}
              >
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
      {active === "All" && (
        <button
          type="button"
          className="btn skills-more phone-only"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show fewer" : `Show all ${skills.length} skills`}
        </button>
      )}
      <p className={shortList ? "also phone-hidden" : "also"}>
        <strong>I also know</strong> {alsoKnow}
      </p>
    </section>
  );
};

export default Skills;
