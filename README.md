# AethrCite

AethrCite is a team-built prototype for a code originality-checking workflow. You can paste a code snippet or load a file, run a simple keyword check, and revisit past results in the same browser.

**Demo limitation:** The score reports how many of eight sample programming keywords appear as whole words. It is deterministic for the same input. The tool does not compare submissions, detect AI-generated code, or rewrite code. It supports text and source-code files only, not PDFs or images. The demo sign-in and check history use browser storage. Use sample code and test credentials only.

## Public sample walkthrough

On the home page, select **Try sample code** and open each **Show keyword result** panel. The arrow expression gives **0%** (0 of 8 keywords); the named function gives **50%** (4 of 8: `function`, `const`, `if`, `return`). The built-in samples do not require an account, accept uploads, or save a history entry.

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

Run the keyword-check regression tests with `node --test tests/keyword-check.test.mjs tests/guest-samples.test.mjs`.

## Demo data and authentication

The interactive demo uses browser storage, not the separate Better Auth API. Use synthetic credentials and snippets. Never put real accounts or sessions in a checkout used for demos. Keep database files and test secrets out of new commits; the legacy tracked SQLite file is not a fixture and should not be used to test authentication. Evaluate any cleanup separately with the team.

## Team and contribution

Built by Anurag Singh, Dushyant, Anisha, Vrinda, and Kushagra. Anurag built the frontend and assisted with backend work.
