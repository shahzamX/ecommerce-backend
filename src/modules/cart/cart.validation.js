const { z } = require("zod");

const cartItemSchema = z.strictObject({
    productId: z.uuid("product id is required in body"),
    quantity: z.number().int().positive()
})
const itemQuantitySchema = z.strictObject({

    quantity: z.number().int().positive()
})
module.exports = {
    cartItemSchema,
    itemQuantitySchema
}
