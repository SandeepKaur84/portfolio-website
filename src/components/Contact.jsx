import { useEffect, useState } from "react";
import { links } from "../data/portfolioData";
import CrossIcon from "./CrossIcon";

// EmailJS ids are meant to be public; they only allow sending these templates.
const emailjs = {
  service_id: "service_qlli30l",
  user_id: "KI82vtQl8EQpsF3G_",
};
const messageToMe = "template_4t6emye";
const thankYouReply = "template_kczzass";

const sendEmail = async (template_id, template_params) => {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...emailjs, template_id, template_params }),
  });
  if (!response.ok) throw new Error(await response.text());
};

// EmailJS allows one email per second, so the reply waits a moment.
const sendThankYou = async (fields) => {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  await sendEmail(thankYouReply, fields);
};

const Contact = () => {
  const [status, setStatus] = useState("idle");

  // The success alert closes by itself. An error stays until it's closed.
  useEffect(() => {
    if (status !== "sent") return;
    const timer = setTimeout(() => setStatus("idle"), 7000);
    return () => clearTimeout(timer);
  }, [status]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { website, ...fields } = Object.fromEntries(new FormData(form));
    // People can't see the "website" field, so only bots fill it in.
    if (website) return;

    setStatus("sending");
    try {
      await sendEmail(messageToMe, fields);
      form.reset();
      setStatus("sent");
      // The message has arrived, so a failed thank-you shouldn't look like an error.
      sendThankYou(fields).catch((error) => console.error("Auto-reply failed:", error));
    } catch (error) {
      console.error("Contact form failed:", error);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="section wrap">
      <div className="card contact">
        <div>
          <h2>Let&apos;s talk</h2>
          <p className="lead">
            I&apos;m open to full stack and React Native roles. Send me a message
            and I&apos;ll reply by email.
          </p>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${links.email}`}>
                <span className="contact-label">Email</span>
                <span className="contact-value">{links.email}</span>
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">Sandeep Kaur</span>
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noreferrer">
                <span className="contact-label">GitHub</span>
                <span className="contact-value">SandeepKaur84</span>
              </a>
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={sendMessage}>
          <label>
            Your name
            <input
              name="name"
              placeholder="e.g. Priya Sharma"
              autoComplete="name"
              maxLength={100}
              required
            />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              maxLength={200}
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              placeholder="Tell me about the role or project"
              rows={5}
              maxLength={4000}
              required
            />
          </label>
          <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="btn btn-main" disabled={status === "sending"}>
            {status === "sending" && <span className="spinner" aria-hidden="true" />}
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>

      <div className="alert-area" role="status">
        {(status === "sent" || status === "failed") && (
          <div className={`alert alert-${status}`}>
            <span className="alert-icon" aria-hidden="true">
              {status === "sent" ? "✓" : "!"}
            </span>
            {status === "sent" ? (
              <p>
                <strong>Message sent</strong>
                Thank you! I&apos;ll reply by email.
              </p>
            ) : (
              <p>
                <strong>Message not sent</strong>
                Please email me at{" "}
                <a href={`mailto:${links.email}`}>{links.email}</a> instead.
              </p>
            )}
            <button type="button" aria-label="Close alert" onClick={() => setStatus("idle")}>
              <CrossIcon />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
