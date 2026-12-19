# Sandeep Kaur: portfolio

My personal portfolio: my work, experience, skills and how to reach me.

**Live:** https://sandeep-kaur-portfolio.onrender.com/

![Home page](./screenshots/home.png)
![Projects section](./screenshots/projects.png)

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

## Contact form

Messages are sent with [EmailJS](https://www.emailjs.com/). The service and template ids are in `src/components/Contact.jsx`.

## Folders

```
public/            resume, favicon, link-preview image
public/demos/      built copy of EduFeedback, for its live demo
src/assets/        avatar and project screenshots
src/components/    one file per section of the page
src/data/          all the text on the site
src/styles/        site.css
```

## Built with

React, Vite, Framer Motion and plain CSS.
