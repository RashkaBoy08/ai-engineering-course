# Inngest Workflow Lab

A small full-stack learning app for exploring durable Inngest functions. The
React dashboard sends events to an Express API; Inngest runs the workflow
functions and exposes each step in its local Dev Server.

## Examples

- **Three-step data processor:** passes one step's output to the next.
- **Rate-limited email sender:** simulates delivery and sleeps for two seconds
  between recipients. It never sends real email.
- **Human approval:** waits for a matching approval/rejection event, then
  resumes the run.
- **Retries:** uses three configured retries. Enable the failure option to see
  the run fail after retry attempts.
- **Delayed reminder:** uses `step.sleep()` for a delay of 1–60 minutes.
- **Daily report:** runs at 09:00 UTC every day and also supports a manual
  trigger for testing.

No database, API keys, or third-party email provider are required.

## Requirements

- Node.js 20 or newer
- npm
- Docker Desktop with its engine running (for the Inngest Dev Server)

## Run the full app locally

From this folder, build and start the three local services:

```powershell
docker compose up --build
```

Open the frontend at [http://127.0.0.1:5173](http://127.0.0.1:5173) and the
Inngest function and run dashboard at [http://127.0.0.1:8288](http://127.0.0.1:8288).
Stop the services with `Ctrl+C`.

The backend is only reachable inside the private Docker Compose network. Only
the frontend and Inngest dashboards are published, and both are bound to
loopback. Docker downloads the official `inngest/inngest` image if it is not
already available locally.

## Test and build without Docker

Install dependencies separately in each application:

```powershell
cd backend
npm ci
cd ..\frontend
npm ci
```

```powershell
cd backend
npm test
cd ..\frontend
npm run build
```

The backend validates all browser input before sending events. The Vite
development server proxies `/api` requests to the local backend; this demo is
intended for local learning, not public deployment.

## Dependency audit note

The current backend dependency tree reports seven advisories, including two
high-severity findings in the Inngest SDK's Zod dependency. The app binds to
loopback for local learning, but this does not remove the dependency risk.
Review and update the SDK dependency tree before exposing or deploying this
app.

## Troubleshooting

- **Docker engine unavailable:** Start Docker Desktop and confirm `docker info`
  succeeds before running `docker compose up --build`.
- **Port already in use:** Stop the other local service using port 5173, 8288,
  or 8289 before starting this stack.
