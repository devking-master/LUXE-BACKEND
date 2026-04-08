const express = require('express');

const { ProtectRoutes, isAdmin } = require('../middleware/auth.js');
const { RegisterUser, LoginUser, GetUserProfile, GetAllUsers, GetUserById, DeleteUser, UpdateUserRole, UpdateProfile, ChangePassword } = require('../controller/auth.controller.js');

const router = express.Router();

router.post('/register', RegisterUser);
router.post('/login', LoginUser);
router.get('/profile', ProtectRoutes, GetUserProfile);


router.get('/admin/dashboard', ProtectRoutes, isAdmin, (req, res) => {
    res.json({ message: "Welcome Admin, here is your dashboard" });
});

router.get("/users", ProtectRoutes, isAdmin, GetAllUsers);  
router.get("/users/:id", ProtectRoutes, isAdmin, GetUserById); 
router.delete("/users/:id", ProtectRoutes, isAdmin, DeleteUser);
router.put("/:id/role", ProtectRoutes, isAdmin, UpdateUserRole);
router.put("/profile", ProtectRoutes, UpdateProfile);
router.put("/change-password", ProtectRoutes, ChangePassword);


module.exports = router;