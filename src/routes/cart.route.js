const express = require('express');
const { addToCart, getCart, removeFromCart, decreaseQuantity } = require('../controller/cart.controller');
const { ProtectRoutes, isAdmin } = require('../middleware/auth.js');

const router = express.Router();

router.post("/add", ProtectRoutes, addToCart);
router.get("/", ProtectRoutes, getCart);
router.post("/decrease", ProtectRoutes, decreaseQuantity);
router.post("/remove",  ProtectRoutes, removeFromCart);

module.exports = router;