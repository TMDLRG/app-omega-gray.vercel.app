# The Abstractionist — Understanding Engine

An interactive application for deeply understanding Natural Reality through
concepts, simulations, mind games, and private reflective practice.

**Live app:** https://app-omega-gray.vercel.app/

## What it is

The Abstractionist is a self-paced learning experience that explores how the
mind builds reality. It combines:

- **Guided pathways** — structured journeys through core concepts
- **Interactive labs & simulations** — Blindfold, Conflict Studio, Meaning
  Happening, Paradox Lab, and Parallel Minds
- **Mind games** — playful exercises that reinforce understanding
- **A journal** — private, reflective practice
- **Planner & guides** — tools to organize your learning

All progress is stored locally in your browser (IndexedDB via Dexie); there is
no account and no server-side data collection.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- Dexie (IndexedDB)

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create a production build       |
| `npm run start` | Serve the production build      |
| `npm run lint`  | Run ESLint                      |

## Deployment

The app is deployed on [Vercel](https://vercel.com). Pushes to the default
branch trigger automatic deployments.

## License

Released under the **Creative Commons Attribution-NonCommercial 4.0
International (CC BY-NC 4.0)** license. You are free to use, share, and adapt
this work for personal and learning purposes, with attribution. **Commercial
use is not permitted.** See [LICENSE](LICENSE) for full terms.
