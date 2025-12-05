Enterprise Monorepo (Integrated Option B)
=========================================

This repository contains all services integrated into a single monorepo under /packages:

- packages/customer-app   (Next.js customer PWA)
- packages/admin-app      (Next.js admin panel)
- packages/kitchen-ui     (React + Vite kitchen dashboard)
- packages/api-backend    (Express + Prisma API server)
- packages/socketio-server(Socket.IO realtime server with Redis adapter)

How to work with the monorepo:
- You can use a workspace manager (pnpm, yarn, or npm workspaces).
- To run locally, follow each package's README for instructions.
- For production, deploy services separately (recommended) or use docker-compose at repo root.

Environment and deployment:
- Each package contains a .env.example; copy to .env and fill secrets.
- Dockerfiles and docker-compose.yml (from the enterprise package) are included for local containerized testing.

Notes:
- This integrated repo simplifies code navigation and CI/CD in a single GitHub repository.
- Use GitHub Actions or other CI to build and deploy specific packages.

