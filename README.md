# AethrCite

AethrCite is a team-built prototype for a code originality-checking workflow. You can paste a code snippet or load a file, run a simulated check, and revisit past results in the same browser.

**Demo limitation:** Scores use keyword matches and randomness. The tool does not compare submissions against a source corpus and should not be used to determine plagiarism or code originality. The demo sign-in and check history use browser storage. Use sample code and test credentials only.

## How it is built

- **Web app:** Next.js 16 (App Router), React, TypeScript, and Tailwind CSS.
- **Demo workflow:** The dashboard and history run in the browser. The repo also includes a Better Auth route and a Drizzle/SQLite schema, but the demo screens use the local sign-in flow.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/singhanurag0317-bit/AethrCite.git
cd AethrCite
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use a test account for the demo and try a short, non-sensitive code snippet.

## Team and contribution

Built by Anurag Singh, Dushyant, Anisha, Vrinda, and Kushagra. Anurag built the frontend and assisted with backend work.
