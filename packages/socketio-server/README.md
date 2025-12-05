Socket.IO + Upstash Redis Adapter - Chunk 1
==========================================

This package contains a production-ready Socket.IO server configured to use Upstash (or any Redis) as the adapter so
multiple instances can share events (horizontal scaling).

Files:
- server.js            : main server with adapter
- redisAdapter.js      : helper to create Redis clients and adapter
- package.json
- .env.example

How to run (locally for testing with a local Redis):
1. Install dependencies:
   npm install

2. For local Redis (development), set REDIS_URL like:
   REDIS_URL=redis://localhost:6379

   Or for Upstash (production), use the Upstash Redis URL:
   REDIS_URL=rediss://:<password>@<host>:<port>

3. Copy .env.example -> .env and set values.

4. Start server:
   npm start

Notes:
- For Upstash, use the Redis compatible TLS URL provided by Upstash (rediss://...). Upstash also supports REST API but for socket.io you should use the Redis-compatible connection.
- When deploying multiple server instances, they will communicate via Redis Pub/Sub and share Socket.IO rooms.
- This server exposes REST endpoints to create/list/update orders (in-memory for demo). Replace in-memory store with your database (Supabase/Postgres).
