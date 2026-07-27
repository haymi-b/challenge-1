# Task API

Task API is a small but realistic Node.js + Express application that simulates the kind of service a backend team might inherit after a previous engineer leaves. The codebase includes authentication, users, task management, middleware, validation, configuration, and routing modules.

## Story

You joined a backend team two weeks ago. The previous developer left behind a partially finished API with a messy Git history, several half-implemented features, and a production incident that needs attention. Your job is to stabilize the service, clean up the repository history, and prepare a release while practicing modern Git workflows.

## Setup

```bash
npm install
npm start
```

The server runs on port 3000 by default.

## Quick start

- Health check: GET /health
- Login: POST /api/auth/login
- Current user: GET /api/users/me
- Tasks: GET /api/tasks

## Sample login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"password123"}'
```

## Training structure

This repository is designed as an 60–90 minute Git challenge with increasing levels of difficulty.

1. Repository setup
2. Feature branches
3. Accidental commits
4. Merge conflicts
5. History cleanup
6. Recovering deleted commits
7. Production hotfixes
8. Release preparation

See [docs/trainee-lab.md](docs/trainee-lab.md) for the full challenge and [docs/git-history-plan.md](docs/git-history-plan.md) for the intended branch and commit plan.
