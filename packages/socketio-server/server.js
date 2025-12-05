/**
 * Enterprise Socket.IO Server with Redis Adapter (Upstash compatible)
 *
 * - Uses Redis adapter so multiple instances can scale horizontally.
 * - Exposes REST endpoints to create / list / update orders.
 * - Emits events to 'restaurant_<id>' rooms so kitchens only receive their restaurant orders.
 *
 * Replace the in-memory ORDERS store with Postgres/Supabase in production.
 */

require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const morgan = require('morgan');
const cors = require('cors');
const { nanoid } = require('nanoid');

const { createRedisAdapterFromEnv } = require('./redisAdapter');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));

// create HTTP server
const server = http.createServer(app);

// initialize socket.io
const io = new Server(server, {
  cors: { origin: true },
  pingTimeout: 60000,
  transports: ['websocket', 'polling']
});

// attach Redis adapter
try {
  const adapter = createRedisAdapterFromEnv();
  io.adapter(adapter);
  console.log('✅ Redis adapter attached');
} catch (err) {
  console.warn('⚠️ Redis adapter not attached:', err.message);
  console.warn('The server will still run but will not be horizontally scalable until REDIS_URL is provided.');
}

// In-memory demo orders (replace with DB)
let ORDERS = [];

/**
 * Socket handlers
 */
io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);

  socket.on('join_restaurant', (restaurantId) => {
    const room = 'restaurant_' + restaurantId;
    socket.join(room);
    console.log('Socket', socket.id, 'joined', room);
  });

  socket.on('leave_restaurant', (restaurantId) => {
    const room = 'restaurant_' + restaurantId;
    socket.leave(room);
  });

  socket.on('disconnect', (reason) => {
    console.log('Socket disconnected', socket.id, reason);
  });
});

/**
 * REST endpoints (demo)
 */

// create order (will emit to restaurant room)
app.post('/api/orders', (req, res) => {
  const { restaurantId = 'rest1', table = 'T1', items = [], special = '' } = req.body;
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'items required' });

  const order = {
    id: nanoid(10),
    restaurantId,
    table,
    items,
    special,
    status: 'RECEIVED',
    createdAt: Date.now()
  };

  ORDERS.push(order);

  // emit to all kitchen clients for this restaurant
  io.to('restaurant_' + restaurantId).emit('order_created', order);
  console.log('Emitted order_created to restaurant_' + restaurantId);

  return res.json({ order });
});

// list orders (recent first)
app.get('/api/orders', (req, res) => {
  const { restaurantId = 'rest1' } = req.query;
  const list = ORDERS.filter(o => o.restaurantId === restaurantId).slice().reverse();
  res.json({ orders: list });
});

// update order status
app.patch('/api/orders/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const idx = ORDERS.findIndex(o => o.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  ORDERS[idx].status = status;

  const order = ORDERS[idx];
  io.to('restaurant_' + order.restaurantId).emit('order_updated', order);
  io.to('order_' + order.id).emit('order_updated', order); // notify order room
  return res.json({ order });
});

// health endpoint
app.get('/health', (req, res) => res.json({ ok: true, sockets: io.engine.clientsCount }));

const PORT = process.env.PORT || 4001;
server.listen(PORT, () => {
  console.log(`Socket.IO server listening on port ${PORT}`);
});
