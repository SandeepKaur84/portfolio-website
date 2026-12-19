import { skills } from "../data/portfolioData";

const Skills = () => (
  <section id="skills" className="section wrap">
    <h2>What I work with</h2>
    <dl className="skills">
      {skills.map((group) => (
        <div key={group.title} className="skill-row">
          <dt>{group.title}</dt>
          <dd>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>Used in: {group.usedIn}</p>
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
