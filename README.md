# Praise Chacko Manu — Personal Portfolio

A minimal, animated personal portfolio built with **Vite**, **React**, **React Router**, **Tailwind CSS**, and **Framer Motion**. Features a **Nature** light theme and a **Galaxy** dark theme with `prefers-reduced-motion` support and centralized content management.

## Tech Stack

- **Framework:** React 19 + Vite
- **Routing:** React Router (`BrowserRouter` + `vercel.json` SPA rewrites)
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Animations:** Framer Motion + lightweight HTML5 Canvas starfield
- **Icons:** Lucide React

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this project (`portfolio/`) to a GitHub, GitLab, or Bitbucket repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Vite** preset (`npm run build`, output directory `dist`).
4. `vercel.json` is already included so React Router routes work on page refresh.

## Editing Your Content

All personal information, education timeline, skills, projects, experience, and contact links live in:

- `src/data/content.js`
