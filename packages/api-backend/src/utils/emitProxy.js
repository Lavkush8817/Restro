const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/emit', async (req, res) => {
  // Proxy emit to socket server (expects /emit on socket server)
  const { event, payload } = req.body;
  try{
    await axios.post((process.env.SOCKET_SERVER_URL||'http://localhost:4001') + '/emit', { event, payload });
    res.json({ ok: true });
  }catch(e){
    res.status(500).json({ ok: false, error: e.message });
  }
});

module.exports = router;
