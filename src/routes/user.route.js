const express = require("express");
const {getUsers, getUserById, updateUser,deleteUser} = require("../controller/user.contoller.js")


const router = express.Router();

// GET all users
router.get("/", getUsers);

// GET single user
router.get("/:id", getUserById);

// UPDATE user
router.put("/:id", updateUser);

// DELETE user
router.delete("/:id", deleteUser);

module.exports = router;
