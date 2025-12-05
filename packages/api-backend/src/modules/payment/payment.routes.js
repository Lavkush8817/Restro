const express = require('express');
const router = express.Router();
const { createRazorpayOrder, webhook } = require('./payment.controller');

router.post('/create-order', createRazorpayOrder);
router.post('/webhook', webhook);

module.exports = router;
