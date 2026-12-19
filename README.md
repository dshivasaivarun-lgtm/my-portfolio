# Shiva Sai Varun Dharoor: Portfolio

React, Vite, TypeScript, Tailwind, React Three Fiber, Framer Motion, Lucide.

## Run locally (Windows PowerShell, macOS or Linux)
    npm install
    npm run dev          # http://localhost:5173
    npm run build        # production build into dist/
    npm run preview      # serve the production build

## Publish on Vercel
1. Create a GitHub repository and push this folder to it.
2. On vercel.com choose Add New, then Project, import the repo, and click Deploy (Vite is detected automatically).
3. Every later `git push` redeploys the site.

Without GitHub: `npm i -g vercel`, then `vercel --prod` inside this folder.

## Make the contact form send real messages (optional)
Without setup, the form opens the visitor's email app. To receive messages in your inbox:
1. Create a free form at formspree.io and copy its endpoint (https://formspree.io/f/xxxx).
2. In Vercel: Project Settings, Environment Variables, add `VITE_FORM_ENDPOINT` with that URL, then redeploy.
   Locally, copy `.env.example` to `.env` and fill it in.

## Edit content
Everything lives in `src/data.ts`: profile, about text, fact box, skills, projects (optional `github` and `demo` links), timeline.
Replace `public/resume.pdf` and `public/photo.jpg` to update them (keep the file names).

## After you get your live URL
In `index.html` change `og:image` to the full address, e.g. `https://your-site.vercel.app/photo.jpg`, so link previews on LinkedIn and WhatsApp show your photo.
