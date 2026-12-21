import {
  siAndroidstudio,
  siAxios,
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMongoose,
  siMysql,
  siNodedotjs,
  siOpenjdk,
  siPostman,
  siPython,
  siReact,
  siReactrouter,
  siRedux,
  siRender,
  siTailwindcss,
  siVercel,
  siVite,
} from "simple-icons";

// Skill name (as written in portfolioData.js) -> logo. A skill without a logo
// still shows, just as text.
export const techIcons = {
  React: siReact,
  "React Native": siReact,
  "Redux Toolkit": siRedux,
  "Android Studio": siAndroidstudio,
  "JavaScript (ES6+)": siJavascript,
  "Tailwind CSS": siTailwindcss,
  HTML5: siHtml5,
  CSS3: siCss,
  "Node.js": siNodedotjs,
  Express: siExpress,
  MongoDB: siMongodb,
  MySQL: siMysql,
  JWT: siJsonwebtokens,
  Java: siOpenjdk,
  Python: siPython,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Vercel: siVercel,
  Render: siRender,
  Vite: siVite,
  Axios: siAxios,
  "React Router": siReactrouter,
  Mongoose: siMongoose,
  "React Navigation": siReact,
};

// Near-black logos would disappear in dark mode, so they use the text colour.
export const logoColor = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r + g + b < 120 ? "currentColor" : `#${hex}`;
};
