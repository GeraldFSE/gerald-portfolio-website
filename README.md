# Gerald Fong — Portfolio

Personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Motion.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Saved edits update the preview automatically.

## Content

- `app/hero.tsx`, `app/about.tsx`: introduction and profile
- `app/experience.tsx`: DSO and Zig by ComfortDelGro internships
- `app/education.tsx`: NUS and Nanyang Junior College
- `app/project.tsx`: selected projects and detail cards
- `app/achievements.tsx`: hackathons, certifications, and certificate links
- `public/certificates/`: original PDFs, previews, and the Tinyfish illustration
- `app/tech-stack.tsx`: technologies evidenced by the resume and projects
- `app/contact.tsx`: email and social links
- `public/Gerald_Resume.pdf`: downloadable resume

Project descriptions are based on the source code in
[Kelger](https://github.com/GeraldFSE/Kelger),
[SpendSnap](https://github.com/GeraldFSE/SpendSnap), and
[Budget Tracker](https://github.com/GeraldFSE/CS50x-Final-Project).
Project images show the corresponding apps. Budget Tracker was captured from the locally running app with fictional sample expenses.
Certificate titles and dates use the supplied PDFs, supplemented by the publicly indexed [LinkedIn profile](https://www.linkedin.com/in/gerald-fong-shao-en/) for the CS50x issue month and education highlights.
The hero portrait uses Gerald’s supplied circular crop, unchanged.

## Deployment

The site exports static files to `out/` using `npm run build`. There is no runtime server or API; contact links open the visitor's email client.

### GitHub Pages

1. Make this repository public if using GitHub Free.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push the configuration to `main`, or run **Deploy portfolio to GitHub Pages** from the Actions tab if it is already pushed.

The workflow installs dependencies, runs lint, builds the static export, and deploys `out/`. Later pushes to `main` deploy automatically.

Expected address: https://geraldfse.github.io/gerald-portfolio-website/

The workflow reads `base_path` and `base_url` from GitHub Pages, so repository subpaths and custom domains use the correct asset, certificate, canonical, robots, and sitemap URLs. Local development keeps the root path.

### Preview a static export locally

```sh
npm run build
npm start
```

Open http://localhost:3000. Static previews reflect the last build; use `npm run dev` for live updates.

For a manual build targeting the current project-site URL:

```sh
NEXT_PUBLIC_BASE_PATH=/gerald-portfolio-website \
NEXT_PUBLIC_BASE_URL=https://geraldfse.github.io/gerald-portfolio-website \
npm run build
```

A build with a base path must be served under that same path. For a root-domain deployment, leave `NEXT_PUBLIC_BASE_PATH` empty and set `NEXT_PUBLIC_BASE_URL` to the full site URL.

## Checks

```sh
npx tsc --noEmit
npm run build
```

## Attribution

Adapted from [RyHarJr/portofoliov2](https://github.com/RyHarJr/portofoliov2).
The original MIT licence and copyright notice are preserved in `LICENSE`.
