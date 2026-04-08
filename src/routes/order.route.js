const express = require("express");
const { ProtectRoutes, isStaffOrAdmin } = require("../middleware/auth.js");
const { createOrder, getUserOrders, getAllOrders, updateOrderStatus, payFake } = require("../controller/order.controller");

const router = express.Router();

router.post('/', ProtectRoutes, createOrder);
router.get('/', ProtectRoutes, getUserOrders);
router.get('/all', ProtectRoutes, isStaffOrAdmin, getAllOrders); 
router.patch('/:orderId', ProtectRoutes, isStaffOrAdmin, updateOrderStatus); 
router.patch('/:orderId/pay-fake', ProtectRoutes, payFake);

module.exports = router;