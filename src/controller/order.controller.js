// controllers/orderController.js
const Order = require("../models/order.model.js");
const Cart = require("../models/cart.model.js");

const payFake = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const userId = req.user.id; // ProtectRoutes must set req.user

    // find the order and ensure it belongs to the caller
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.userId.toString() !== userId)
      return res.status(403).json({ message: "Not authorized for this order" });

    order.status = "paid";
    await order.save();

    const populatedOrder = await Order.findById(order._id).populate(
      "items.productId",
      "title image price"
    );
    return res
      .status(200)
      .json({ message: "Payment (fake) successful", order: populatedOrder });
  } catch (err) {
    console.error("payFake error:", err);
    return res.status(500).json({ error: err.message });
  }
};

const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Calculate total
    let totalAmount = 0;
    const orderItems = cart.items.map((item) => {
      totalAmount += item.productId.price * item.quantity;
      return {
        productId: item.productId._id,
        quantity: item.quantity,
        price: item.productId.price,
      };
    });

    // Create new order
    const order = new Order({
      userId,
      items: orderItems,
      totalAmount,
    });

    await order.save();

    // Clear cart after order is placed
    cart.items = [];
    await cart.save();

    const populatedOrder = await Order.findById(order._id).populate(
      "items.productId"
    );

    res
      .status(201)
      .json({ message: "Order placed successfully", order: populatedOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId }).populate("items.productId");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("items.productId userId");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json({ message: "Order updated", order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  payFake,
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
};
