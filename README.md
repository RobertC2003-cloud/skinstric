# Skinstric

A front-end build of Skinstric.ai's AI skin analysis flow, made as a live-industry project with Frontend Simplified.

**Live site:** https://skinstric-one-jade.vercel.app/

## Features

- **Phase 1:** Intro form that validates name and location (letters only) and sends them to the API.
- **Phase 2:** Photo upload. Images are resized, rotated upright, and converted to Base64 JPEG before being sent, so any face and any photo size works.
- **Phase 3:** In-browser selfie capture with the camera, with handling for blocked or missing cameras.
- **Demographics page:** Race, age and sex predictions ranked by A.I. confidence, with an animated ring. Click any value to correct the A.I.'s guess.
- Responsive for desktop, tablet and mobile.

## Tech stack

- Next.js (App Router), TypeScript
- Tailwind CSS
- React Icons
- Deployed on Vercel

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000.

## API

- `POST /skinstricPhaseOne` with `name` and `location`
- `POST /skinstricPhaseTwo` with a Base64 `image`

## Project structure

\`\`\`
app/            pages: landing, testing, result, camera, select, analysis
components/     Header, DiamondButton, RotatingSquares
lib/            api helpers, image processing, analysis helpers
\`\`\`
