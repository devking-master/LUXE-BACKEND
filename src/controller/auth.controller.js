const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Auth = require('../models/auth.model.js');
const userModel = require('../models/auth.model.js');

const createToken = (email, id, role) => {
    const token = jwt.sign({email, id, role}, process.env.JWT_SECRET, {expiresIn: "1d"});
    return token;
};

const RegisterUser = async (req, res) => {
    const {firstname, lastname, email, password} = req.body;
    try {
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);

        console.log({hashedPassword});
        const newUser = await Auth.create({
            firstname,
            lastname,
            email,
            role: 'user',
            password: hashedPassword
        });
        res.status(201).json({message: "User registered successfully", newUser});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal Server Error"});
    }
};

const LoginUser = async (req, res) => {
    const {email, password} = req.body;

    try {
        const user = await Auth.findOne({email});
        if (!user){
            return res.status(404).json({message: "User not found"});
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(401).json({message: "Invalid credentials"});
        }

        const {password: _, ...userWithoutPassword} = user.toObject();
        const token = createToken(user.email, user._id, user.role);
        res
            .status(200)
            .json({message: "Login successful", user: userWithoutPassword, token});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal Server error"});
    }
};

const GetUserProfile = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id).select("-password");
        if (!user){
            return res.status(404).json({message: "User not found"});
        }
        res.status(200).json({message: "User profile data", user});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error", error});
    }   
}

// Get all users (Admin only)
const GetAllUsers = async (req, res) => {
  try {
    const users = await Auth.find().select("-password"); // hide passwords
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// Get single user by ID
const GetUserById = async (req, res) => {
  try {
    const user = await Auth.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch user" });
  }
};

// Delete a user (Admin only)
const DeleteUser = async (req, res) => {
  try {
    const user = await Auth.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete user" });
  }
};

const UpdateUserRole = async (req, res) => {
  const { id } = req.params; // user id to update
  const { role } = req.body; // new role

  try {
    // Only allow admins to do this
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const updatedUser = await Auth.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true }
    ).select("-password"); // don’t return password

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User role updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update logged-in user's profile
const UpdateProfile = async (req, res) => {
  try {
    const { firstname, lastname } = req.body;

    const updatedUser = await Auth.findByIdAndUpdate(
      req.user.id,
      { firstname, lastname },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Change password
const ChangePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await Auth.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check old password
    const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};



module.exports = {
  RegisterUser,
  LoginUser,
  GetUserProfile,
  GetAllUsers,
  GetUserById,
  DeleteUser,
  UpdateUserRole,
  ChangePassword,
  UpdateProfile
};