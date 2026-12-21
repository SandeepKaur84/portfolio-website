import { logoColor, techIcons } from "../data/techIcons";

const Logo = ({ icon }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ fill: logoColor(icon.hex) }}>
    <path d={icon.path} />
  </svg>
);

// A project's tech stack. Full tags (logo and name) in the project window;
// with logosOnly, just a row of logos for the cards, the name shown on hover.
const TechTags = ({ stack, label = "Tech stack", logosOnly = false }) => {
  if (logosOnly) {
    const seen = new Set();
    const logos = stack.filter((name) => {
      const icon = techIcons[name];
      if (!icon || seen.has(icon.path)) return false;
      seen.add(icon.path);
      return true;
    });
    return (
      <ul className="tech-logos" aria-label={label}>
        {logos.map((name) => (
          <li key={name} title={name} role="img" aria-label={name}>
            <Logo icon={techIcons[name]} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="tech-tags" aria-label={label}>
      {stack.map((name) => (
        <li key={name}>
          {techIcons[name] && <Logo icon={techIcons[name]} />}
          {name}
        </li>
      ))}
    </ul>
  );
};

export default TechTags;
