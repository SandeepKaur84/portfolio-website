import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import mascot from "../assets/mascot.webp";
import { links, mascotLines } from "../data/portfolioData";

const Motion = motion;

// Fixed positions (percent) so the sky looks the same on every visit.
const stars = [
  [2, 12], [5, 46], [12, 6], [3, 82], [27, 9], [39, 5], [44, 32], [52, 14],
  [54, 70], [58, 44], [49, 90], [66, 7], [88, 22], [91, 64], [96, 38], [83, 88],
];

const Hero = () => {
  const [line, setLine] = useState(0);

  return (
    <section id="top" className="hero">
      <div className="sky" aria-hidden="true">
        {stars.map(([x, y], i) => (
          <span
            key={`${x}-${y}`}
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.4}s` }}
          />
        ))}
      </div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            Hi, I&apos;m <span>Sandeep Kaur.</span>
          </h1>
          <p className="lead">
            I&apos;m a full stack and React Native developer. I build websites
            and mobile apps, and I teach other people how to build them too.
          </p>
          <div className="actions">
            <a className="btn btn-main" href="#contact">
              Get in touch
            </a>
            <a className="btn" href={links.resume} target="_blank" rel="noreferrer">
              See my resume
            </a>
          </div>
          <p className="status">Open to full stack and React Native roles</p>
        </div>

        <div className="mascot">
          <div className="bubble" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <Motion.p
                key={line}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {mascotLines[line]}
              </Motion.p>
            </AnimatePresence>
          </div>
          <Motion.button
            type="button"
            className="mascot-btn"
            aria-label="Hear something else about Sandeep"
            onClick={() => setLine((line + 1) % mascotLines.length)}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.96 }}
          >
            <img
              src={mascot}
              width="640"
              height="640"
              alt="Pixel-art portrait of Sandeep in a suit and glasses"
            />
          </Motion.button>
        </div>
      </div>
      <div className="ground" aria-hidden="true" />
    </section>
  );
};

export default Hero;
