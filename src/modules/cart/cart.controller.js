const { cartItemSchema, itemQuantitySchema } = require("./cart.validation");
const service = require("./cart.service");

const addItemToCart = async (req, res, next) => {

    try {
        let data = cartItemSchema.parse(req.body);
        let cartItem = await service.addItemToCart(req.user.id, data.productId, data.quantity);
        return res.status(201).json(
            {
                "message": "Item added to cart",
                "data": {
                    "product_id": cartItem.product_id,
                    "quantity": cartItem.quantity
                }
            }
        )


    } catch (error) {
        next(error)
    }
}


const getCart = async (req, res, next) => {
    try {
        let cart = await service.getCart(req.user.id);
        return res.status(200).json(cart)
    } catch (error) {
        next(error)

    }
}

//change item quantity
const updateItemQuantity = async (req, res, next) => {

    try {
        let { productId } = req.params
        let { quantity } = itemQuantitySchema.parse(req.body);
        let updatedItem = await service.updateItemQuantity(req.user.id, productId, quantity);
        res.status(200).json(updatedItem);



    } catch (error) {
        next(error)

    }
}

const removeItemfromCart = async (req, res, next) => {
    try {
        let { productId } = req.params;
        let deletedItem = await service.removeItemfromCart(req.user.id, productId);
        res.status(200).json(deletedItem);

    } catch (error) {
        next(error)
    }
}

const clearCart = async (req, res, next) => {
    try {
        let clearedCart = await service.clearCart(req.user.id);
        res.status(200).json({
            message: "cleared cart"
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    addItemToCart,
    getCart,
    updateItemQuantity,
    removeItemfromCart,
    clearCart
}
