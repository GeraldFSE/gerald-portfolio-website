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

Set `NEXT_PUBLIC_BASE_URL` to the final deployment URL for robots and sitemap output.
Contact links open the visitor's email client; no email or chatbot service is configured.
The inherited chatbot endpoints are disabled.

## Checks

```sh
npx tsc --noEmit
npm run build
```

## Attribution

Adapted from [RyHarJr/portofoliov2](https://github.com/RyHarJr/portofoliov2).
The original MIT licence and copyright notice are preserved in `LICENSE`.
