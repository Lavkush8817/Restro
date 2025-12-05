const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

async function register(req, res){
  const { name, email, password } = req.body;
  if(!email || !password) return res.status(400).json({ error: 'email+password required' });
  const existing = await prisma.user.findUnique({ where: { email }});
  if(existing) return res.status(400).json({ error: 'email exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email, password: hash }});
  res.json({ user: { id: user.id, email: user.email }});
}

async function login(req, res){
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email }});
  if(!user) return res.status(401).json({ error: 'invalid' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({ error: 'invalid' });
  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token });
}

async function verify(req, res){
  const auth = req.headers.authorization || '';
  if(!auth.startsWith('Bearer ')) return res.json({ ok: false });
  const token = auth.split(' ')[1];
  try{
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ ok: true, decoded });
  }catch(e){
    res.json({ ok: false, error: e.message });
  }
}

module.exports = { register, login, verify };
