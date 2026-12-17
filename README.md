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
- `app/tech-stack.tsx`: technologies evidenced by the resume and projects
- `app/contact.tsx`: email and social links
- `public/Gerald_Resume.pdf`: downloadable resume

Project descriptions use Gerald's supplied resume and the public READMEs for
[Kelger](https://github.com/GeraldFSE/Kelger),
[SpendSnap](https://github.com/GeraldFSE/SpendSnap),
[TutorTrack](https://github.com/GeraldFSE/tp), and
[Budget Tracker](https://github.com/GeraldFSE/CS50x-Final-Project).
Kelger evaluation numbers come from the supplied resume; its current README describes a newer pilot study.
TutorTrack is a team project based on SE-EDU AddressBook-Level3; the page does not claim sole authorship.
Project screenshots are from the corresponding public repositories. Budget Tracker uses an illustrative cover, not a product screenshot.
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
