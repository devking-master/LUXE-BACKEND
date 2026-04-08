const { z } = require("zod");

const productValidator = z.object({
    title: z.string().min(1, "Title is required"),
    price: z
        .string()
        .min(1, "Price is required")
        .regex(/^\d+(\.\d{1,2})?$/, "Price must be a valid number"),
    description: z.string().min(1, "Description is required"),
    category: z.string().min(1, "Category is required"),
    image: z.string().url("Image must be a valid URL"),
})

module.exports = productValidator;