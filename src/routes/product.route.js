const express = require("express");
const { 
    getAllProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct } = require("../controller/product.controller.js");
const validate = require("../middleware/validate.js");
const productValidator = require("../validators.js/product.validator.js");
const { ProtectRoutes, isStaffOrAdmin, isAdmin } = require("../middleware/auth.js");

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);


router.post("/",ProtectRoutes, isStaffOrAdmin, createProduct);
router.put("/:id", ProtectRoutes, isStaffOrAdmin, updateProduct);
router.delete("/:id", ProtectRoutes, isStaffOrAdmin, deleteProduct);

module.exports = router;