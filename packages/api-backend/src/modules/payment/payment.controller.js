const Razorpay = require('razorpay');
const crypto = require('crypto');

const razor = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || ''
});

// create razorpay order
async function createRazorpayOrder(req, res){
  const { amount, currency='INR', receipt } = req.body;
  if(!amount) return res.status(400).json({ error: 'amount required' });
  try{
    const order = await razor.orders.create({ amount: amount, currency, receipt, payment_capture: 1 });
    res.json({ order });
  }catch(e){
    console.error('razorpay create error', e.message);
    res.status(500).json({ error: e.message });
  }
}

// webhook: verify signature and process
async function webhook(req, res){
  const secret = process.env.RAZORPAY_KEY_SECRET || '';
  const payload = JSON.stringify(req.body || {});
  const signature = req.headers['x-razorpay-signature'] || '';
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  if(signature !== expected) return res.status(400).json({ ok: false, msg: 'invalid signature' });
  // process event
  console.log('razorpay event', req.body.event);
  res.json({ ok: true });
}

module.exports = { createRazorpayOrder, webhook };
