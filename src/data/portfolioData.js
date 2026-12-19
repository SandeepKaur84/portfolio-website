import mediaidHome from "../assets/projects/mediaid-home.webp";
import mediaidDoctors from "../assets/projects/mediaid-doctors.webp";
import mediaidBooking from "../assets/projects/mediaid-booking.webp";
import mediaidLogin from "../assets/projects/mediaid-login.webp";
import coffeeHome from "../assets/projects/coffeespot-home.webp";
import coffeeDetails from "../assets/projects/coffeespot-details.webp";
import coffeeWelcome from "../assets/projects/coffeespot-welcome.webp";
import feedbackForm from "../assets/projects/feedback-form.webp";
import feedbackStudent from "../assets/projects/feedback-student.webp";
import feedbackReports from "../assets/projects/feedback-reports.webp";
import feedbackAdmin from "../assets/projects/feedback-admin.webp";
import feedbackRanking from "../assets/projects/feedback-ranking.webp";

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

// TO ADD A PROJECT: copy one { ... } block, paste it at the top of this list
// and change the text. Put its pictures in src/assets/projects and import them
// above. The first screen is also the picture on the card.
// Optional: demoUrl adds an "Open live demo" button. phone: true is for tall app screens.
export const projects = [
  {
    title: "MediAid",
    kind: "Full stack web app",
    summary:
      "Patients find a doctor and book a slot. Doctors and admins get their own panel to manage the bookings.",
    features: [
      "Patient sign-up and login with JWT, and passwords hashed with bcrypt",
      "Browse doctors and filter them by speciality",
      "Book a date and time slot and describe your symptoms",
      "See your appointments and cancel them",
      "A separate panel for doctors and admins, where doctors approve or cancel bookings",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    screens: [
      { src: mediaidHome, caption: "Home page" },
      { src: mediaidDoctors, caption: "All doctors, with a speciality filter" },
      { src: mediaidBooking, caption: "Choosing a date and time slot" },
      { src: mediaidLogin, caption: "Patient login" },
    ],
    githubUrl: "https://github.com/SandeepKaur84/MediAid",
  },
  {
    title: "CoffeeSpot",
    kind: "Mobile app",
    summary:
      "Browse coffees and beans, pick a size, fill the cart and look back at past orders.",
    features: [
      "12 screens, from sign-up to order success",
      "Search, favourites and product details with size-based prices",
      "A cart that keeps each size of the same coffee separate",
      "Payment screen and order history",
      "Stays logged in after you close the app",
    ],
    stack: ["React Native", "Redux Toolkit", "React Navigation", "REST APIs"],
    phone: true,
    screens: [
      { src: coffeeHome, caption: "Home, with coffees and beans" },
      { src: coffeeDetails, caption: "Details and size options" },
      { src: coffeeWelcome, caption: "Welcome message" },
    ],
    githubUrl: "https://github.com/SandeepKaur84/CoffeeSpot-App-",
  },
  {
    title: "EduFeedback",
    kind: "Front-end web app",
    summary:
      "Students answer one question at a time. Admins edit the questions and read the reports.",
    features: [
      "Separate student and admin views, plus a form for alumni",
      "One question at a time, with progress tracking",
      "Admins can add, edit or remove questions and open or close the portal",
      "Reports with charts, filtered by category and course",
      "Answers are saved in the browser, so no server is needed",
    ],
    stack: ["React", "Tailwind CSS", "Recharts", "Vite"],
    screens: [
      { src: feedbackReports, caption: "Admin reports (sample data)" },
      { src: feedbackForm, caption: "Student feedback form" },
      { src: feedbackStudent, caption: "Student dashboard" },
      { src: feedbackAdmin, caption: "Admin question editor" },
      { src: feedbackRanking, caption: "Ranking page (sample data)" },
    ],
    demoUrl: "/demos/edufeedback/index.html",
    githubUrl: "https://github.com/SandeepKaur84/Student-Feedback-System",
  },
];

// Logos are matched by name in techIcons.js.
export const skills = [
  { name: "React", group: "Front end" },
  { name: "React Native", group: "Mobile" },
  { name: "Node.js", group: "Back end" },
  { name: "Express", group: "Back end" },
  { name: "MongoDB", group: "Back end" },
  { name: "JavaScript (ES6+)", group: "Front end" },
  { name: "Redux Toolkit", group: "Mobile" },
  { name: "Tailwind CSS", group: "Front end" },
  { name: "HTML5", group: "Front end" },
  { name: "CSS3", group: "Front end" },
  { name: "MySQL", group: "Back end" },
  { name: "JWT", group: "Back end" },
  { name: "Java", group: "Languages" },
  { name: "Python", group: "Languages" },
  { name: "Android Studio", group: "Mobile" },
  { name: "Git", group: "Tools" },
  { name: "GitHub", group: "Tools" },
  { name: "Postman", group: "Tools" },
  { name: "Vercel", group: "Tools" },
  { name: "Render", group: "Tools" },
];

export const alsoKnow =
  "REST APIs, SQL, MVC architecture, React Navigation, data structures and algorithms, OOP, DBMS and VS Code.";

export const education = [
  {
    title: "Master of Computer Applications",
    place: "GNA University, Phagwara",
    period: "2024 – 2026",
    cgpa: 9.59,
  },
  {
    title: "Bachelor of Computer Applications",
    place: "GNA University, Phagwara",
    period: "2021 – 2024",
    cgpa: 8.54,
  },
];

export const recognition = [
  { icon: "trophy", title: "2nd place", detail: "University Blind Coding competition" },
  { icon: "code", title: "Full Stack Development", detail: "Course, Simplilearn" },
  { icon: "cup", title: "Java Programming Fundamentals", detail: "Course, Sanfoundry" },
];
