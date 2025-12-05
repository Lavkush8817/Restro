const express = require('express');
const router = express.Router();
const { createOrder, getOrder, listOrders, updateStatus } = require('./order.controller');

router.post('/', createOrder);
router.get('/:id', getOrder);
router.get('/', listOrders);
router.patch('/:id/status', updateStatus);

module.exports = router;
