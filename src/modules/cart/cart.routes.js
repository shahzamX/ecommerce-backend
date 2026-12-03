const express = require("express");
const { authCheck } = require("../../middleware/auth.middleware.js");
const { updateItemQuantity, removeItemfromCart, clearCart, getCart, addItemToCart } = require("./cart.controller.js");
const router = express.Router();
//add products to carts
router.post("/items", authCheck, addItemToCart);
// retreve users cart
router.get("/", authCheck, getCart)
// change items quanity
router.patch("/items/:productId", authCheck, updateItemQuantity)
//remove an item
router.delete('/items/:productId', authCheck, removeItemfromCart)
//clear entire cart
router.delete("/", authCheck, clearCart)

module.exports = router 
