const productModel = require("../models/product.model.js");


const getAllProducts = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 90;
    const skip = (page - 1) * limit;

    console.log({
        page, limit, skip,
    });

    try {
        const products = await productModel.find().skip(skip).limit(limit);
        const totalProducts = await productModel.countDocuments();
        res.status(200).json({
            products,
            pagination:{
                totalPages: Math.ceil(totalProducts / limit),
                totalProducts,
                page, 
                limit,
                skip,
            },
        });
    } catch (error) {
        res.status(500).json({message: "Internal server error"})
    }
};
const createProduct = async (req, res) => {
    try {
        const body = req.body;
        const response = await productModel.create(body);
        res.status(201).json(response);
    } catch (error) {
        console.log("Error creating product:", error);
        res.status(500).json({messge: "Internal server error"});
    }
};
const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        console.log(productId);
        const product = await productModel.findById(productId);
        if (!product){
            return res.status(404).json({message: "Product not found"})
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: "Internal server error"})
    }
};
const updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const body = req.body;
        const updatedProduct = await productModel.findByIdAndUpdate(
            productId,
            body,
            {new: true}
        );
        if (!updateProduct){
            return res.status(404).json({message: "Product not found"});
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
};
const deleteProduct = async (req, res) => {
    const productId = req.params.id;
    try {
        await productModel.findByIdAndDelete(productId);
        res.status(204).json({
            message: "Product deleted successfully"
        });
        console.log("Product deleted successfully");
    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
};

module.exports = {
    getAllProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct,
}