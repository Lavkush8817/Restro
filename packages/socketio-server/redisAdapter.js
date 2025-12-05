const { createAdapter } = require('@socket.io/redis-adapter');
const IORedis = require('ioredis');

function createRedisAdapterFromEnv() {
  // Prefer REDIS_URL if provided (rediss:// for TLS)
  const redistUrl = process.env.REDIS_URL;
  if (!redistUrl) {
    throw new Error('REDIS_URL is required (set it to your Upstash rediss:// URL or other Redis URL)');
  }

  const pub = new IORedis(redistUrl, { maxRetriesPerRequest: null });
  const sub = pub.duplicate();

  return createAdapter(pub, sub);
}

module.exports = { createRedisAdapterFromEnv };
