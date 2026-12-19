import { motion } from "framer-motion";
import { links } from "../data/portfolioData";
import LiveBuild from "./LiveBuild";

const Motion = motion;
const ease = [0.16, 1, 0.3, 1];

const Hero = () => (
  <section id="top" className="hero wrap">
    <Motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
    >
      <p className="hello">Hi, I&apos;m</p>
      <h1>Sandeep Kaur</h1>
      <p className="lead">
        I&apos;m a full stack developer. I build websites with React and
        Node.js, and mobile apps with React Native.
      </p>
      <div className="actions">
        <a className="btn btn-main" href="#projects">
          See my projects
        </a>
        <a className="btn" href={links.resume} target="_blank" rel="noreferrer">
          My resume
        </a>
      </div>
    </Motion.div>
    <LiveBuild />
  </section>
);

export default Hero;
