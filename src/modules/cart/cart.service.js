const createError = require("../../errors/createError");
const productRepository = require("../products/product.repository");
const cartRepository = require("./cart.repository");

const addItemToCart = async (userId, productId, quantity) => {
    // 1. Find the user's cart or create one
    const product = await productRepository.getProductById(productId);
    if (!product || !product.is_active) {
        throw createError(404, "product not available")
    }
    let cart = await cartRepository.getCartId(userId);

    if (!cart) {
        cart = await cartRepository.createCart(userId);
    }

    const cartId = cart.id

    // 2. Retrieve the product


    // 3. Check whether the product already exists in the cart
    const cartItem = await cartRepository.getCartItem(
        cartId,
        productId
    );

    // 4. Calculate the final quantity
    const existingQuantity = cartItem ? cartItem.quantity : 0;
    const finalQuantity = existingQuantity + quantity;

    // 5. Validate stock
    if (finalQuantity > product.stock) {
        throw createError(409, "Insufficient stock");

    }

    // 6. Update existing item or insert a new item
    if (cartItem) {
        return await cartRepository.updateItemQuantity(
            cartId,
            productId,
            finalQuantity
        );
    }

    return await cartRepository.addItemToCart(
        cartId,
        productId,
        quantity
    );
};

const getCart = async (userId) => {

    let cart = await cartRepository.getCartId(userId)
    if (!cart) {
        cart = [];
        return cart;
    }
    let cartItems = await cartRepository.getAllCartItem(cart.id);
    return cartItems;
}

const updateItemQuantity = async (userId, productId, quantity) => {
    let cart = await cartRepository.getCartId(userId);
    if (!cart) {
        // throw createError(409, "Cart is empty, Add items to the cart");
        return []
    }
    let product = await productRepository.getProductById(productId);
    if (!product) {
        throw createError(409, "Invalid product")
    }
    let isPresentInCart = await cartRepository.getCartItem(cart.id, productId);
    if (!isPresentInCart) {
        throw createError(409, "Product not added in cart");
    }

    let item;
    if (product.stock >= quantity && product.is_active) {


        item = await cartRepository.updateItemQuantity(cart.id, productId, quantity);
    }
    else {
        throw createError(409, "not enough stock /product is in active")
    }
    return item;

}

const removeItemfromCart = async (userId, productId) => {
    let cart = await cartRepository.getCartId(userId);
    if (!cart) {
        // throw createError(409, "cart is empty, Add item to the cart")
        return [];
    }
    let deletedItem = await cartRepository.removeItemfromCart(cart.id, productId);
    if (!deletedItem) {
        throw createError(409, "Item not present in the cart")
    }
    return deletedItem;
}
const clearCart = async (userId) => {
    let cart = await cartRepository.getCartId(userId);
    if (!cart) {
        // throw createError(409, "cart is empty, Add item to the cart")
        return []
    }
    let clearedCart = await cartRepository.clearCart(cart.id);
    return clearedCart;
}
module.exports = {
    addItemToCart,
    getCart,
    updateItemQuantity,
    removeItemfromCart,
    clearCart
}
