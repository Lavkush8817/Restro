const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const axios = require('axios');

const SOCKET_SERVER = process.env.SOCKET_SERVER_URL || 'http://localhost:4001';

// helper to emit to socket server (simple POST)
async function emitToSocket(event, payload){
  try{
    await axios.post(SOCKET_SERVER + '/emit', { event, payload });
  }catch(e){
    console.warn('emit error', e.message);
  }
}

async function createOrder(req, res){
  const { restaurantId, table, items = [], special = '' } = req.body;
  if(!restaurantId || !items.length) return res.status(400).json({ error: 'missing' });

  // compute totals (paise)
  const subtotal = items.reduce((s,i)=> s + (i.price * i.qty), 0);
  const gst = Math.round(subtotal * 0.05);
  const service = Math.round(subtotal * 0.08);
  const total = subtotal + gst + service;

  const order = await prisma.order.create({
    data: {
      restaurantId,
      tableCode: table,
      subtotal,
      gst,
      service,
      total,
      items: { create: items.map(it => ({ menuItemId: it.id.toString(), name: it.name, qty: it.qty, price: it.price })) }
    },
    include: { items: true }
  });

  // notify kitchen via socket server
  emitToSocket('order_created', order);

  res.json({ order });
}

async function getOrder(req, res){
  const id = req.params.id;
  const order = await prisma.order.findUnique({ where: { id }, include: { items: true }});
  if(!order) return res.status(404).json({ error: 'not found' });
  res.json({ order });
}

async function listOrders(req, res){
  const restaurantId = req.query.restaurantId;
  const orders = await prisma.order.findMany({ where: { restaurantId }, orderBy: { createdAt: 'desc' }, include: { items: true }});
  res.json({ orders });
}

async function updateStatus(req, res){
  const id = req.params.id;
  const { status } = req.body;
  const order = await prisma.order.update({ where: { id }, data: { status }});
  // notify sockets
  emitToSocket('order_updated', order);
  res.json({ order });
}

module.exports = { createOrder, getOrder, listOrders, updateStatus };
