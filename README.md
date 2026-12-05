# Aditya Devrari – Portfolio

Finance & Business Analytics portfolio built with React, Vite and Lucide icons.
Live URL (after deployment): `https://rickon-hub.github.io/aditya-devrari-portfolio/`

## 1. Run locally
Install [Node.js 18+](https://nodejs.org), then in this folder:
```bash
npm install
npm run dev      # opens http://localhost:5173
npm run build    # production build into /dist
```

## 2. Where to edit
**Almost everything is in one file: `src/data/portfolioData.js`.** Search for `EDIT HERE`.

| I want to… | Do this |
|---|---|
| Change name, intro, headline | `personal` in portfolioData.js |
| Change email / phone / LinkedIn / GitHub | `contact` (items with `YOUR-` or `XXXXX` stay hidden until you replace them) |
| Replace my photo | Overwrite `public/images/profile.jpg` (same name) |
| Upload my CV | Save as `public/Aditya_Devrari_CV.pdf`, then set `cv.available: true` |
| Fill B.Com college / years | `education` – replace the `[EDITABLE]` text |
| Add a project | Copy an object in `projects`, change `id`, title, text |
| Add project screenshot / report / Excel | Put files in `public/projects/` or `public/documents/`, then set `image: "projects/x.png"`, `report: "documents/x.pdf"`, `excel: "documents/x.xlsx"`, `repo: "https://github.com/..."` |
| Add real findings | Fill the `content` of each item in the project's `sections` (only verified results!) |
| Change colours | `theme` |
| Edit skills | `skills` (levels: Foundational / Developing / Core strength) |
| Travel experience / photos | `travelExperience` (fill organisation + period, edit photo captions) |
| Achievements / award certificates | `achievements` (put proof images in `public/documents/`) |
| Add a certification | Copy an object in `certifications` |
| LASAPIEN images | Put files in `public/images/`, then fill `logo`, `gallery`, `instagram` and the real `palette` |

### Certificates
All 20 certificates are listed with title, issuer, date, duration and credential ID.
To show a **View Certificate** button: put the PDF in `public/certificates/` with the file name shown in its `file` field, then change `uploaded: false` to `true`.

### Contact form
Default: opens the visitor's email app (mailto) with the message filled in – no backend needed.
Optional direct sending: create a free form at [formspree.io](https://formspree.io) and paste its URL into `contact.formEndpoint`.

## 3. Deploy on GitHub Pages
1. On GitHub: **New repository** → name `aditya-devrari-portfolio` → Public → Create.
2. Upload this folder's contents (or: `git init`, `git add .`, `git commit -m "Initial portfolio"`, `git branch -M main`, `git remote add origin <repo-url>`, `git push -u origin main`).
3. Repository **Settings → Pages → Source: GitHub Actions**.
4. Open the **Actions** tab; wait for "Deploy portfolio to GitHub Pages" to finish (green tick).
5. Your site is live at the URL above.

## 4. Update the website later
Edit files → commit → push to `main`. The workflow rebuilds and redeploys automatically (1–2 minutes).
(On github.com you can also open a file, click the pencil icon, edit and commit.)

## Folder structure
```
public/images, projects, documents, certificates   ← your uploads
src/data/portfolioData.js                          ← all content + theme
src/components/                                    ← one component per section
src/pages/Home.jsx                                 ← page layout
src/styles/global.css                              ← styling
.github/workflows/deploy.yml                       ← auto-deployment
```
