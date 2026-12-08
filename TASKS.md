# Inngest Workflow Demo

🎯 Goal: Add a standalone web app that demonstrates durable Inngest workflows
with a React dashboard and a Node.js backend.

## 🔍 Analysis and Architecture

- [x] Inspect the repository, current package setup, and Git changes.
- [x] Define a separate frontend/backend project with no database or real email provider.

## ⚙️ Implementation

- [x] Add backend event validation, Inngest functions, and API routes.
- [x] Add the Tailwind and shadcn-based React workflow dashboard.
- [x] Document setup, workflow examples, and local development commands.
- [x] Replace the CLI npm dependency with a private-network Docker Compose setup.

## 🧪 Testing

- [x] Install the approved dependencies and generate package lockfiles.
- [x] Run backend tests, backend syntax checks, SDK registration, frontend production build, and local API/UI smoke checks.
- [x] Validate the Docker Compose configuration.
- [x] Remove the vulnerable CLI dependency and document remaining SDK audit findings.
- [ ] Exercise the workflows through the local Inngest Dev Server.

🚧 The end-to-end workflow check is blocked: Docker Desktop reported that its
engine is unable to start. The Dev Server could not be run, so workflow runs
remain unverified.
