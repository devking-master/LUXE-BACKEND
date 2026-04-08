// controllers/userController.js
const Auth = require("../models/auth.model");

// ✅ Get all users
 const getUsers = async (req, res) => {
  try {
    const users = await Auth.find().select("-password"); // hide password
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get single user
 const getUserById = async (req, res) => {
  try {
    const user = await Auth.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete user
 const deleteUser = async (req, res) => {
  try {
    const user = await Auth.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update user (e.g. role, name)
 const updateUser = async (req, res) => {
  try {
    const { name, role } = req.body;
    const user = await Auth.findByIdAndUpdate(
      req.params.id,
      { name, role },
      { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getUsers,
  getUserById,
  deleteUser,
  updateUser,
}
