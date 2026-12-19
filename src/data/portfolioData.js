import mediaidHome from "../assets/projects/mediaid-home.webp";
import coffeeHome from "../assets/projects/coffeespot-home.webp";
import feedbackForm from "../assets/projects/feedback-form.webp";

export const links = {
  email: "kaur190sandeep@gmail.com",
  linkedin: "https://www.linkedin.com/in/sandeep-kaur-5792b9233/",
  github: "https://github.com/SandeepKaur84",
  resume: "/Sandeep_Kaur_Resume.pdf",
};

export const experience = [
  {
    period: "Apr 2026 – Present",
    role: "Full Stack Web Developer",
    company: "Techcadd",
    points: [
      "Train students in full stack development: front-end frameworks, backend APIs and database management.",
      "Mentor them through database design and real project builds.",
    ],
  },
  {
    period: "Jan 2026 – Mar 2026",
    role: "React Native Developer Intern",
    company: "Sensation Software Solutions",
    points: [
      "Developed cross-platform mobile apps in React Native.",
      "Built reusable components and navigation flows.",
      "Integrated backend APIs and improved app performance.",
    ],
  },
  {
    period: "Jul 2025 – Aug 2025",
    role: "React Native Intern",
    company: "Sensation Software Solutions",
    points: [
      "Created responsive UI components in React Native.",
      "Improved app usability while learning component-based architecture.",
    ],
  },
];

// What my character says, one line per click.
export const mascotLines = [
  "Hi! Click me, I talk.",
  "By day I teach full stack development at Techcadd.",
  "I came 2nd in a blind coding contest. Yes, coding without seeing the screen.",
  "I finished my MCA with a 9.59 CGPA.",
  "React for web, React Native for mobile. I like both.",
  "Still here? You should email me!",
];

// TO ADD A PROJECT: copy one { ... } block, paste it at the top of this list
// and change the text. Put the picture in src/assets/projects and import it above.
// demoUrl is optional and adds a "Live demo" link.
export const projects = [
  {
    title: "MediAid",
    kind: "Full stack web app",
    summary:
      "Patients find a doctor and book a slot. Doctors and admins get their own panel to manage the bookings.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: mediaidHome,
    imageAlt: "MediAid home page with a Book Appointment button",
    githubUrl: "https://github.com/SandeepKaur84/MediAid",
  },
  {
    title: "CoffeeSpot",
    kind: "Mobile app",
    summary:
      "Browse coffees and beans, pick a size, fill the cart and look back at past orders.",
    stack: ["React Native", "Redux Toolkit", "REST APIs"],
    image: coffeeHome,
    imageAlt: "CoffeeSpot app home screen listing coffees and beans",
    phone: true,
    githubUrl: "https://github.com/SandeepKaur84/CoffeeSpot-App-",
  },
  {
    title: "EduFeedback",
    kind: "Front-end web app",
    summary:
      "Students answer one question at a time. Admins edit the questions and read the reports.",
    stack: ["React", "Tailwind CSS", "Recharts"],
    image: feedbackForm,
    imageAlt: "EduFeedback form asking one star-rating question",
    githubUrl: "https://github.com/SandeepKaur84/Student-Feedback-System",
  },
];

export const skills = [
  {
    title: "Mobile",
    items: ["React Native", "Redux Toolkit", "React Navigation", "Android Studio"],
    usedIn: "Sensation Software Solutions, CoffeeSpot",
  },
  {
    title: "Front end",
    items: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3"],
    usedIn: "MediAid, EduFeedback, this website",
  },
  {
    title: "Back end and data",
    items: ["Node.js", "Express", "REST APIs", "JWT", "MongoDB", "MySQL"],
    usedIn: "MediAid, teaching at Techcadd",
  },
  {
    title: "Computer science",
    items: ["Java", "Python", "SQL", "Data structures and algorithms", "OOP", "DBMS"],
    usedIn: "MCA and BCA",
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Render"],
    usedIn: "Day-to-day development",
  },
];

export const education = [
  {
    title: "Master of Computer Applications",
    place: "GNA University, Phagwara",
    period: "2024 – 2026",
    result: "9.59 CGPA",
  },
  {
    title: "Bachelor of Computer Applications",
    place: "GNA University, Phagwara",
    period: "2021 – 2024",
    result: "8.54 CGPA",
  },
];

export const recognition = [
  "2nd place, university Blind Coding competition",
  "Full Stack Development course, Simplilearn",
  "Java Programming Fundamentals, Sanfoundry",
];
