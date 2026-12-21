# Sandeep Kaur: portfolio

My personal portfolio: my work, experience, skills and how to reach me.

**Live:** https://sandeep-kaur-portfolio.onrender.com/

![Home page](./screenshots/home.png)
![Projects section](./screenshots/projects.png)

## Projects

| Project | What it is | Tech stack | Links |
|---|---|---|---|
| **RecruitFlow** | Hiring platform for admins, recruiters and candidates | React, Vite, Tailwind CSS, Node.js, Express, MongoDB, JWT, Render | [Live demo](https://recruitflow-app.onrender.com) · [Code](https://github.com/SandeepKaur84/recruitFlow) |
| **MediAid** | Doctor booking with a symptom checker and live queue tokens | React, React Router, Vite, Tailwind CSS, Axios, Node.js, Express, MongoDB, Mongoose, JWT, Nodemailer, Render | [Live demo](https://mediaid-0mb1.onrender.com) · [Code](https://github.com/SandeepKaur84/MediAid) |
| **CoffeeSpot** | Coffee ordering mobile app | React Native, Redux Toolkit, React Navigation, REST APIs | [Code](https://github.com/SandeepKaur84/CoffeeSpot-App-) |
| **EduFeedback** | Student feedback portal with admin reports | React, React Router, Vite, Tailwind CSS, Recharts, Node.js, Express, MongoDB, Mongoose, JWT, Render | [Live demo](https://edufeedback-17xe.onrender.com) · [Code](https://github.com/SandeepKaur84/Student-Feedback-System) |

The live demos run on Render's free plan, so the first visit after a quiet period can take up to a minute.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173/.

## Change the content

All the text lives in `src/data/portfolioData.js`: jobs, projects, skills, education and links.

To add a project:

1. Put its screenshots in `src/assets/projects/`.
2. Import them at the top of `portfolioData.js`.
3. Copy one project block in the `projects` list and change the text. Add `demoUrl` to show a "Live demo" link.
4. List its tools in `stack`. Each one shows as a tag; it gets a logo when its name is in `src/data/techIcons.js`.
5. Add it to the Projects table above.

## Contact form

Messages are sent with [EmailJS](https://www.emailjs.com/). The service and template ids are in `src/components/Contact.jsx`.

## Folders

```
public/            resume, favicon, link-preview image
src/assets/        avatar and project screenshots
src/components/    one file per section of the page
src/data/          all the text on the site
src/styles/        site.css
```

## Built with

React, Vite, Framer Motion and plain CSS.
