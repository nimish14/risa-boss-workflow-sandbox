# BOSS Workflow Sandbox — Independent Concept

An interactive PM prototype exploring how configurable oncology workflows could be tested before changes reach real patient cases.

This project was inspired by RISA Labs' public descriptions of BOSS Console, configurable workflows, traceable AI actions, and AI workflow simulators. It is an independent concept and is not affiliated with, endorsed by, or validated by RISA Labs. All organisations, patients, rules, and cases shown in the prototype are fictional.

## What the prototype demonstrates

- Run fictional cases against a draft workflow configuration.
- Compare the expected action with the draft system action.
- Explain why a test passed, needs review, or failed.
- Prevent a questionable draft from being released until failures are reviewed.

The exact testing workflow is a product hypothesis, not a representation of RISA's internal implementation.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validate

```bash
npm run lint
npm run build
```

## Deploy

The repository is a standard Next.js application and can be deployed directly to Vercel.
