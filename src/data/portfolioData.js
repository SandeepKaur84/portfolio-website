import recruitDashboard from "../assets/projects/recruitflow-admin-dashboard.webp";
import recruitCandidates from "../assets/projects/recruitflow-candidates.webp";
import recruitApplications from "../assets/projects/recruitflow-applications.webp";
import recruitCandidateHome from "../assets/projects/recruitflow-candidate-dashboard.webp";
import recruitLogin from "../assets/projects/recruitflow-login.webp";
import mediaidHome from "../assets/projects/mediaid-home.webp";
import mediaidSymptoms from "../assets/projects/mediaid-symptom-checker.webp";
import mediaidEmergency from "../assets/projects/mediaid-emergency.webp";
import mediaidAppointments from "../assets/projects/mediaid-my-appointments.webp";
import mediaidDoctorDash from "../assets/projects/mediaid-doctor-dashboard.webp";
import mediaidDoctors from "../assets/projects/mediaid-doctors.webp";
import mediaidDetails from "../assets/projects/mediaid-doctor-details.webp";
import mediaidAdmin from "../assets/projects/mediaid-admin-dashboard.webp";
import coffeeHome from "../assets/projects/coffeespot-home.webp";
import coffeeDetails from "../assets/projects/coffeespot-details.webp";
import coffeeWelcome from "../assets/projects/coffeespot-welcome.webp";
import feedbackReports from "../assets/projects/edufeedback-admin-reports.webp";
import feedbackLogin from "../assets/projects/edufeedback-login.webp";
import feedbackStudent from "../assets/projects/edufeedback-student-dashboard.webp";
import feedbackForm from "../assets/projects/edufeedback-student-feedback.webp";
import feedbackAdmin from "../assets/projects/edufeedback-admin-dashboard.webp";
import feedbackManage from "../assets/projects/edufeedback-admin-manage-form.webp";
import feedbackRanking from "../assets/projects/edufeedback-admin-ranking.webp";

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
    title: "RecruitFlow",
    kind: "Full stack web app",
    summary:
      "One place for hiring. Recruiters find candidates and send offers, candidates apply and reply, and admins oversee it all.",
    features: [
      "Three roles with their own dashboards: admin, recruiter and candidate",
      "Recruiters search candidates by skill and send job offers",
      "Candidates build a skills profile, apply to companies and accept or decline offers",
      "Admins manage users, recruiters and companies and review every application",
      "Hiring history and insights, such as how many requests became hires",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT", "Render"],
    screens: [
      { src: recruitDashboard, caption: "Admin dashboard" },
      { src: recruitCandidates, caption: "Searching candidates by skill" },
      { src: recruitApplications, caption: "Reviewing applications" },
      { src: recruitCandidateHome, caption: "Candidate dashboard" },
      { src: recruitLogin, caption: "Login" },
    ],
    demoUrl: "https://recruitflow-app.onrender.com",
    githubUrl: "https://github.com/SandeepKaur84/recruitFlow",
  },
  {
    title: "MediAid",
    kind: "Full stack web app",
    summary:
      "Patients describe their symptoms, get matched to the right specialist, book a free slot and follow their place in the queue live.",
    features: [
      "Symptom checker that ranks specialities by match and flags emergencies",
      "Live slots: booked times are greyed out, so double booking is impossible",
      "Queue tokens with patients ahead and an estimated wait, refreshed every 30 seconds",
      "Verified ratings: only patients who had the visit can review a doctor",
      "Separate staff panel where doctors run their queue and admins manage doctors",
      "Role-based access with JWT, and passwords hashed with bcrypt",
    ],
    stack: ["React", "React Router", "Vite", "Tailwind CSS", "Axios", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Nodemailer", "Render"],
    screens: [
      { src: mediaidHome, caption: "Home page" },
      { src: mediaidSymptoms, caption: "Symptom checker matching a specialist" },
      { src: mediaidEmergency, caption: "Emergency warning" },
      { src: mediaidAppointments, caption: "Queue token and live wait time" },
      { src: mediaidDoctorDash, caption: "Doctor dashboard with today's queue" },
      { src: mediaidDoctors, caption: "Find doctors: search, filter and sort" },
      { src: mediaidDetails, caption: "Doctor profile with live slots" },
      { src: mediaidAdmin, caption: "Admin panel" },
    ],
    demoUrl: "https://mediaid-0mb1.onrender.com",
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
    kind: "Full stack web app",
    summary:
      "Students sign up and submit feedback. Admins edit the form, open or close the portal and read the reports.",
    features: [
      "Student accounts with JWT login, profile and password settings",
      "Category and alumni feedback, with an option to stay anonymous",
      "Students see their own submissions and charts",
      "Admins add, edit or remove questions and open or close the portal",
      "Reports and rankings with charts, filtered by category and course",
    ],
    stack: ["React", "React Router", "Vite", "Tailwind CSS", "Recharts", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Render"],
    screens: [
      { src: feedbackReports, caption: "Admin reports" },
      { src: feedbackLogin, caption: "Login" },
      { src: feedbackStudent, caption: "Student dashboard" },
      { src: feedbackForm, caption: "Student feedback form" },
      { src: feedbackAdmin, caption: "Admin dashboard" },
      { src: feedbackManage, caption: "Admin form editor" },
      { src: feedbackRanking, caption: "Ranking page" },
    ],
    demoUrl: "https://edufeedback-17xe.onrender.com",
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
