const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// For demo, no auth checks - in production add role checks
async function listMenu(req, res){
  const items = await prisma.menuItem.findMany({ include: { restaurant: true }});
  res.json({ menu: items });
}

async function createItem(req, res){
  const { restaurantId, name, price, description } = req.body;
  if(!restaurantId || !name) return res.status(400).json({ error: 'missing' });
  const item = await prisma.menuItem.create({ data: { restaurantId, name, price: parseInt(price||0), description }});
  res.json({ item });
}

async function updateItem(req, res){
  const id = req.params.id;
  const data = req.body;
  const item = await prisma.menuItem.update({ where: { id }, data });
  res.json({ item });
}

async function deleteItem(req,res){
  const id = req.params.id;
  await prisma.menuItem.delete({ where: { id }});
  res.json({ ok: true });
}

module.exports = { listMenu, createItem, updateItem, deleteItem };
