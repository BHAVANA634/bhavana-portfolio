# Bhavana P – Data Analyst Portfolio

A responsive, dark glassmorphism portfolio built with **Next.js 14 (App Router)** and **Tailwind CSS**.
Sections: Home, About, Skills, Featured Project, Experience, Education, Certifications, Contact.

## Run locally

Requirements: Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test a production build:

```bash
npm run build
npm start
```

## Edit your content

All text lives in **`lib/data.js`**: contact details, skills, project, experience, education and certifications.

- **GitHub links:** set `profile.github` and `project.github` in `lib/data.js`. Until then the site shows a "GitHub URL to be added" placeholder, which disappears once you add a URL.
- **Resume:** replace `public/Bhavana_P_Resume.pdf` with your latest PDF (keep the file name). Both "Download resume" buttons use it.
- **LinkedIn:** the resume and the LinkedIn PDF show slightly different URLs (`bhavana-p-17b60a336` and `bhavanap-17b60a336`). The site uses the resume one. Open it once and, if needed, fix `profile.linkedin` and `profile.linkedinLabel`.
- **Techolas:** shown as ongoing training, separate from the Zaalima internship, as in your resume. Change `training` in `lib/data.js` if you want it labelled differently.
- **Visuals:** the hero and project illustrations are abstract and decorative. They show no real results, so add real figures only after you have verified ones.

## Project structure

```
app/            layout.jsx, page.jsx, globals.css
components/     Navbar, Hero, HeroScene, Projects, Contact, Sections, ui
lib/data.js     all portfolio content
public/         Bhavana_P_Resume.pdf
tailwind.config.js, postcss.config.js, next.config.js, jsconfig.json
```

## Deploy: GitHub then Vercel

1. **Create a repository** on GitHub (for example `portfolio`), empty, with no README.
2. **Push the code** from the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
3. **Import into Vercel:** sign in at https://vercel.com with GitHub, choose **Add New > Project**, select the repository and click **Deploy**. Vercel detects Next.js automatically, so no settings need changing.
4. **Share the live link** (`https://<project>.vercel.app`) on your resume and LinkedIn. Every `git push` to `main` redeploys automatically.
5. **Custom domain (optional):** Project > Settings > Domains.

Alternative with the CLI: `npm i -g vercel`, then run `vercel` and follow the prompts (`vercel --prod` for production).

## Accessibility

Keyboard-navigable tabs (arrow keys), visible focus outlines, semantic landmarks, and full `prefers-reduced-motion` support that turns off all animation.
