
const pool = require("../../config/db.js");

const getCartItem = async (cartId, productId) => {
    let result = await pool.query(
        "SELECT * FROM cart_items WHERE cart_id=$1 AND product_id= $2",
        [cartId, productId])
    return result.rows[0];
}

const getAllCartItem = async (cartId) => {
    let result = await pool.query(
        ` SELECT ci.id, ci.product_id, ci.quantity, p.name, p.price, p.stock
        FROM cart_items ci 
        JOIN products p ON ci.product_id = p.id 
        WHERE ci.cart_id = $1`,
        [cartId])
    return result.rows || null;


}

const addItemToCart = async (cartId, productId, quantity) => {
    let result = await pool.query(
        "INSERT INTO cart_items(cart_id,product_id,quantity) VALUES($1,$2,$3) RETURNING *",

        [cartId, productId, quantity]
    );
    return result.rows[0] || null;
}

const updateItemQuantity = async (cartId, productId, quantity) => {

    let result = await pool.query("UPDATE cart_items SET quantity = $1 ,updated_at = NOW()  WHERE cart_id=$2 AND product_id=$3 RETURNING *",
        [quantity, cartId, productId])
    return result.rows[0];
}

const getCartId = async (userId) => {
    let result = await pool.query(
        "SELECT * FROM carts WHERE user_id=$1",
        [userId]
    )



    return result.rows[0] || null;
}

const createCart = async (userId) => {
    let result = await pool.query(
        "INSERT INTO carts(user_id,created_at ) VALUES($1,NOW()) RETURNING *",
        [userId])
    return result.rows[0];
}
const removeItemfromCart = async (cartId, productId,) => {
    let result = await pool.query(
        "DELETE FROM cart_items WHERE cart_id=$1 AND product_id=$2 RETURNING * ",
        [cartId, productId]
    )
    return result.rows[0] || null;
}

const clearCart = async (cartId) => {
    let result = await pool.query(
        "DELETE  FROM cart_items WHERE cart_id=$1 RETURNING * ",
        [cartId]
    )
    return result.rows;
}
module.exports = {
    addItemToCart,
    updateItemQuantity,
    getCartItem,
    createCart,
    getCartId,
    getAllCartItem,
    removeItemfromCart,
    clearCart
}
