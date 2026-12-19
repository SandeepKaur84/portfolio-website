# Sandeep Kaur: portfolio

My personal portfolio, built with React and Vite around my pixel-art character. Click her, she talks.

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

All the text lives in `src/data/portfolioData.js`: jobs, projects, skills, education, links and the character's lines.

To add a project:

1. Put its screenshot in `src/assets/projects/`.
2. Import the screenshot at the top of `portfolioData.js`.
3. Copy one project block in the `projects` list and change the text. Add `demoUrl` to show a "Live demo" link.

## Folders

```
public/            resume, favicon, link-preview image
src/assets/        mascot and project screenshots
src/components/    one file per section of the page
src/data/          all the text on the site
src/styles/        site.css
```

## Built with

React, Vite, Framer Motion and plain CSS.
