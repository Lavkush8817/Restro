ZIP 3 - Chunk 2: Enterprise API Backend (Node.js + Express + Prisma)

How to use (local dev)
1. Install dependencies: npm install
2. Copy .env.example to .env and set DATABASE_URL (Postgres), JWT_SECRET, RAZORPAY keys
3. Initialize Prisma:
   npx prisma generate
   npx prisma migrate dev --name init
4. Start server:
   npm run dev

Notes:
- This backend uses Prisma ORM and PostgreSQL (recommended: Supabase or managed Postgres).
- It proxies socket emits to a separate Socket.IO server via /emit endpoint (configured by SOCKET_SERVER_URL).
- Replace in-memory ORDERS with DB queries where needed for socket server; the API writes to DB via Prisma.
- Implement production logging, monitoring, and rate-limiting before public launch.
