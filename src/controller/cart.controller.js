// controllers/cartController.js
const Cart = require("../models/cart.model.js"); // ✅ include .js

const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    let cart = await Cart.findOne({ userId });

    if (!cart) cart = new Cart({ userId, items: [] });

    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    await cart.save();
    await cart.populate({ path: "items.productId" });

    return res.status(200).json({
      message: "Item added to cart",
      cart, // ✅ return the whole cart object
    });
  } catch (error) {
    return res.status(500).json({ error: error.message, cart: null });
  }
};

const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) return res.status(200).json({ cart: { userId, items: [] } });

    return res.status(200).json({ cart }); // ✅ return whole cart
  } catch (error) {
    return res.status(500).json({ error: error.message, cart: null });
  }
};

const decreaseQuantity = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const userId = req.user.id;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found", cart: null });

    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!existingItem) {
      return res.status(404).json({ message: "Item not found", cart });
    }

    existingItem.quantity -= quantity;
    if (existingItem.quantity <= 0) {
      cart.items = cart.items.filter(
        (item) => item.productId.toString() !== productId
      );
    }

    await cart.save();
    await cart.populate({ path: "items.productId" });

    return res.status(200).json({
      message: "Quantity decreased",
      cart, // ✅ return whole cart
    });
  } catch (error) {
    return res.status(500).json({ error: error.message, cart: null });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user.id;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found", cart: null });

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();
    await cart.populate({ path: "items.productId" });

    return res.status(200).json({
      message: "Item removed",
      cart, // ✅ return whole cart
    });
  } catch (error) {
    return res.status(500).json({ error: error.message, cart: null });
  }
};

module.exports = {
  addToCart,
  getCart,
  decreaseQuantity,
  removeFromCart,
};
