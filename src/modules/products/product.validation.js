

const { z } = require("zod");

const createProductSchema = z.strictObject({
    name: z.string().trim().min(1, "Name is required"),
    description: z.string().optional(),
    price: z.number().positive("Price must be greater than zero"),
    stock: z.number().int().nonnegative("Stock must be a non-negative integer")
});

const updateProductSchema = z.strictObject({
    name: z.string().trim().min(1).optional(),
    description: z.string().optional(),
    price: z.number().positive().optional(),
    stock: z.number().int().nonnegative().optional()
}).refine((data) => Object.keys(data).length > 0, {
    message: "Request body cannot be empty"
});

const verifyUuid = z.uuid("uuid is require?")

const verifyPageSize = z.strictObject({
    limit: z.coerce.number().int().min(1).max(50).default(10),
    offset: z.coerce.number().int().nonnegative().default(0)
})
module.exports = {
    createProductSchema,
    updateProductSchema,
    verifyUuid,
    verifyPageSize
};
