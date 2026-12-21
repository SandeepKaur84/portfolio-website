import { logoColor, techIcons } from "../data/techIcons";

// A project's tech stack as small tags, each with its logo when one exists.
const TechTags = ({ stack, label = "Tech stack" }) => (
  <ul className="tech-tags" aria-label={label}>
    {stack.map((name) => {
      const icon = techIcons[name];
      return (
        <li key={name}>
          {icon && (
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ fill: logoColor(icon.hex) }}>
              <path d={icon.path} />
            </svg>
          )}
          {name}
        </li>
      );
    })}
  </ul>
);

export default TechTags;
