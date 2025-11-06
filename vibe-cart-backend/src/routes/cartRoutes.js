const express = require('express');
const router = express.Router();
const {
  addToCart,
  updateCartItem,
  deleteCartItem,
  getCart,
  checkout,
} = require('../controllers/cartController');

router.post('/api/cart', express.json(), addToCart);
router.patch('/api/cart/:id', express.json(), updateCartItem);
router.delete('/api/cart/:id', deleteCartItem);
router.get('/api/cart', getCart);
router.post('/api/checkout', express.json(), checkout);

module.exports = router;
