const express = require('express');
const router = express.Router();
const { listMenu, createItem, updateItem, deleteItem } = require('./menu.controller');

router.get('/', listMenu);
router.post('/', createItem);
router.patch('/:id', updateItem);
router.delete('/:id', deleteItem);

module.exports = router;
