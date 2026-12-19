import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import mascot from "../assets/mascot.webp";
import { techIcons } from "../data/techIcons";

const Motion = motion;

// Each line is a list of [text, colour class] pieces.
const code = [
  [["<", ""], ["Developer", "tag"]],
  [["  name", "prop"], ["=", ""], ['"Sandeep Kaur"', "text"]],
  [["  photo", "prop"], ["={", ""], ["me", "tag"], ["}", ""]],
  [["  builds", "prop"], ["={[", ""], ['"Web"', "text"], [", ", ""], ['"Mobile"', "text"], ["]}", ""]],
  [["  openToWork", "prop"]],
  [["/>", ""]],
];

const lengths = code.map((line) => line.reduce((sum, [text]) => sum + text.length, 0));
const total = lengths.reduce((sum, length) => sum + length, 0);
// How many characters are typed once a given line is finished.
const endOf = lengths.map((_, i) => lengths.slice(0, i + 1).reduce((a, b) => a + b, 0));

const pop = {
  initial: { opacity: 0, scale: 0.6, y: 14 },
  animate: { opacity: 1, scale: 1, y: 0 },
  transition: { type: "spring", stiffness: 320, damping: 20 },
};

// Logos that fly out of the phone when the code is done. from = where the
// phone is, seen from each logo's final place.
const burst = [
  { name: "React", from: { x: -90, y: 260 } },
  { name: "Node.js", from: { x: 330, y: -60 } },
  { name: "MongoDB", from: { x: 230, y: -120 } },
  { name: "JavaScript (ES6+)", from: { x: 130, y: -50 } },
  { name: "Tailwind CSS", from: { x: 360, y: 60 } },
];

const spring = { stiffness: 110, damping: 16 };

const LiveBuild = () => {
  const still = useReducedMotion();
  const mouseX = useSpring(useMotionValue(0), spring);
  const mouseY = useSpring(useMotionValue(0), spring);
  const rotateY = useTransform(mouseX, (v) => v * 16);
  const rotateX = useTransform(mouseY, (v) => v * -12);
  // The phone moves more than the editor, so it seems closer.
  const phoneX = useTransform(mouseX, (v) => v * 30);
  const phoneY = useTransform(mouseY, (v) => v * 22);
  const [count, setCount] = useState(0);
  const typed = still ? total : count;
  const done = typed >= total;

  useEffect(() => {
    if (done) return undefined;
    const pause = count === 0 ? 700 : endOf.includes(count) ? 420 : 42;
    const timer = setTimeout(() => setCount(count + 1), pause);
    return () => clearTimeout(timer);
  }, [count, done]);

  const renderLine = (line, index) => {
    const start = index === 0 ? 0 : endOf[index - 1];
    let left = Math.max(0, typed - start);
    const hasCursor = !done && typed >= start && typed < endOf[index];
    return (
      <div key={index} className="code-line">
        {line.map(([text, color], i) => {
          const shown = text.slice(0, left);
          left = Math.max(0, left - text.length);
          return (
            <span key={i} className={color && `code-${color}`}>
              {shown}
            </span>
          );
        })}
        {hasCursor && <span className="cursor" />}
      </div>
    );
  };

  const follow = (event) => {
    if (still || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - box.left) / box.width - 0.5);
    mouseY.set((event.clientY - box.top) / box.height - 0.5);
  };

  const settle = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="build" onPointerMove={follow} onPointerLeave={settle}>
      <Motion.div
        className="sun"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
      />
      <Motion.div className="editor" style={{ rotateX, rotateY, rotate: -3 }}>
        <div className="editor-bar">
          <span>Sandeep.jsx</span>
          {done && !still && (
            <button type="button" onClick={() => setCount(0)}>
              Replay
            </button>
          )}
        </div>
        <pre aria-hidden="true">{code.map(renderLine)}</pre>
      </Motion.div>

      <Motion.div
        className="preview"
        style={{ x: phoneX, y: phoneY, rotateX, rotateY, rotate: 5 }}
      >
        <div className="preview-screen">
          <div className="preview-photo">
            {typed >= endOf[2] && (
              <Motion.img
                {...pop}
                src={mascot}
                width="640"
                height="640"
                alt="Pixel-art portrait of Sandeep"
              />
            )}
          </div>
          <div className="preview-name">
            {typed >= endOf[1] && <Motion.p {...pop}>Sandeep Kaur</Motion.p>}
          </div>
          <div className="preview-tags">
            {typed >= endOf[3] &&
              ["Web", "Mobile"].map((tag) => (
                <Motion.span key={tag} {...pop}>
                  {tag}
                </Motion.span>
              ))}
          </div>
          <div className="preview-action">
            {typed >= endOf[4] && (
              <Motion.a {...pop} href="#contact">
                Hire me
              </Motion.a>
            )}
          </div>
        </div>
      </Motion.div>

      {done &&
        burst.map(({ name, from }, index) => (
          <Motion.div
            key={name}
            className={`badge badge-${index + 1}`}
            initial={{ ...from, scale: 0, rotate: -180 }}
            animate={{ x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 130, damping: 13, delay: 0.15 + index * 0.08 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill={`#${techIcons[name].hex}`}>
              <path d={techIcons[name].path} />
            </svg>
          </Motion.div>
        ))}
    </div>
  );
};

export default LiveBuild;
