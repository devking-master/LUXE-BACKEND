// payment.controller.js
// Controller for payment operations

const Payment = require('../models/payment.model');

// ✅ Create a new payment (Customer)
const createPayment = async (req, res) => {
  try {
    const { orderId, amount, paymentMethod, transactionId } = req.body;

    const payment = new Payment({
      orderId,
      amount,
      paymentMethod,
      transactionId,
      userId: req.user.id, // save which user made this payment
    });

    await payment.save();
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get all payments (Admin + Staff)
const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('orderId')
      .populate('userId', 'firstname lastname email');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get a single payment by ID (accessible by owner, staff, admin)
const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('orderId')
      .populate('userId', 'firstname lastname email');

    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    // only owner or staff/admin can view
    if (
      req.user.role === 'user' &&
      payment.userId.toString() !== req.user.id
    ) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get logged-in user's own payments
const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user.id })
      .populate('orderId');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update payment status (Admin + Staff)
const updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Refund a payment (Admin only)
const refundPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    if (payment.status === 'refunded') {
      return res.status(400).json({ error: 'Payment already refunded' });
    }

    payment.status = 'refunded';
    await payment.save();

    res.json({ message: 'Payment refunded successfully', payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete a payment (Admin only)
const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    res.json({ message: 'Payment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createPayment,
  getPayments,
  getPaymentById,
  getMyPayments,
  updatePaymentStatus,
  refundPayment,
  deletePayment,
};
