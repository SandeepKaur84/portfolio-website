import { motion } from "framer-motion";

const Motion = motion;

// Slides a block up a little the first time it scrolls into view.
const Rise = ({ className, delay = 0, children }) => (
  <Motion.div
    className={className}
    initial={{ y: 48 }}
    whileInView={{ y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </Motion.div>
);

export default Rise;
