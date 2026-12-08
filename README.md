# Full Stack Open – Part 12: Containers

- `answers/` – shell transcripts for the non-coding exercises
- `todo-app/` – the todo application with its Dockerfiles and compose files
- `todo-tests/` – Playwright smoke tests run by `.github/workflows/e2e-tests.yml`

## Running

Development (hot reload, everything behind Nginx at http://localhost:8080):

```bash
cd todo-app
docker compose -f docker-compose.dev.yml up
```

Production:

```bash
cd todo-app
docker compose up --build
```

Backend only, with MongoDB and Redis in containers (http://localhost:3000):

```bash
cd todo-app/todo-backend
docker compose -f docker-compose.dev.yml up
```

## My own app (exercises 12.22–12.23)

The containerized setup is in [my-app](my-app). The app itself is the Pokedex: https://github.com/maksymkapula-star/fso-part11-pokedex
