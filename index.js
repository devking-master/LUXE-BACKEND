require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRoutes = require("./src/routes/product.route.js");
const authRoutes = require("./src/routes/auth.route.js");
const cartRoutes = require("./src/routes/cart.route.js");
const orderRoutes = require("./src/routes/order.route.js");
const userRoutes = require("./src/routes/user.route.js")

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/v1/products", productRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/vi/user", userRoutes)


app.use((req, res) => {
    res.json({message: "404 page"})
})

const port = 3000;

const start = async () =>{
    try {
        const conn = await mongoose.connect(process.env.MONGOOSE_URL);
        app.listen(port, ()=> {
            console.log(`Server is running on http://localhost:${port}`);
        });
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log("Error connecting to MongoDB:", error);
        
    }
}
start();