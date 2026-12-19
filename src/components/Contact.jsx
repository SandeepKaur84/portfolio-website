import { useState } from "react";
import { links } from "../data/portfolioData";

const Contact = () => {
  const [status, setStatus] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setStatus("Email copied");
    } catch {
      setStatus("Couldn't copy. Select the address above instead.");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Let&apos;s talk</h2>
        <p className="lead">
          Hiring, or just want to say hello? Email is the best way to reach me.
        </p>
        <a className="contact-email" href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <div className="actions">
          <button type="button" className="btn" onClick={copyEmail}>
            Copy email
          </button>
          <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn" href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p className="copy-status" role="status">
          {status}
        </p>
      </div>
    </section>
  );
};

export default Contact;
