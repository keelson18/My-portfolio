# Keelson Maxwell — Developer Portfolio

Personal portfolio for Keelson Maxwell, a web developer based in Accra, Ghana. Built from the Ava portfolio template with React and Vite.

## Pages

- **Home** — introduction, featured projects, portfolio stats, services, reviews, and FAQs.
- **About** — bio, work experience, and development stack.
- **Projects** — selected work.
- **Contact** — contact form and ways to get in touch.

## Stack

- React 19 and React Router
- Vite
- Tailwind CSS 4
- GSAP and ScrollTrigger
- Lucide icons

## Local development

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints the local address when the server starts. The default project script binds to `127.0.0.1`.

## Available scripts

```bash
npm run dev      # start the development server
npm run build    # create a production build in dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Project structure

```text
src/
  components/    Shared UI and page sections
  context/       Theme state
  pages/         Home, About, Projects, and Contact routes
  App.jsx        Routes and app layout
  main.jsx       React entry point
public/          Portfolio photos and static assets
```
