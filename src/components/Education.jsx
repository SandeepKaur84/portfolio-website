import { education, recognition } from "../data/portfolioData";

const Education = () => (
  <section id="education" className="section wrap">
    <h2>What I studied</h2>
    <div className="degrees">
      {education.map((item) => (
        <article key={item.title} className="degree pixel-box">
          <p className="degree-result">{item.result}</p>
          <h3>{item.title}</h3>
          <p>{item.place}</p>
          <p>{item.period}</p>
        </article>
      ))}
    </div>
    <h3 className="recognition-title">Also on the shelf</h3>
    <ul className="recognition">
      {recognition.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
);

export default Education;
