// payment.js
// Middleware for payment-related logic

// Example: Middleware to validate payment data
module.exports = function validatePayment(req, res, next) {
  const { orderId, amount, paymentMethod } = req.body;
  if (!orderId || !amount || !paymentMethod) {
    return res.status(400).json({ error: 'orderId, amount, and paymentMethod are required' });
  }
  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' });
  }
  // Add more validation as needed
  next();
};
