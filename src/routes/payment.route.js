// payment.route.js
// Routes for payment endpoints

const express = require('express');
const { ProtectRoutes, isStaffOrAdmin, isAdmin } = require('../middleware/auth');
const { createPayment, getPayments, getPaymentById, updatePaymentStatus, getMyPayments, refundPayment, deletePayment } = require('../controller/payment.controller');
const router = express.Router();

// Create a payment
router.post('/', ProtectRoutes, createPayment);

// Get all payments
router.get('/', ProtectRoutes, isStaffOrAdmin, getPayments);

// Get payments for user
router.get('/my', ProtectRoutes, getMyPayments)

// Get a payment by ID
router.get('/:id', ProtectRoutes, getPaymentById);

// Update payment status
router.patch('/:id/status', ProtectRoutes, isStaffOrAdmin, updatePaymentStatus);

// Refund payment 
router.post('/:id/refund', ProtectRoutes, isAdmin, refundPayment)

// Delete a payment
router.delete('/:id', ProtectRoutes, isAdmin, deletePayment);

module.exports = router;
