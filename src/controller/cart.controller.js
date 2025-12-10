import * as cartService from "../services/cart.service.js";

export const getCart = async (req, res) => {
    try {
       
        const { userId } = req.params;
        const cart = await cartService.getCartByUserId(userId);
        res.status(200).json(cart);
    } catch (err) {
        res.status(500).json({ msj: "Error al obtener carrito", error: err.message });
    }
}

export const addItem = async (req, res) => {
    try {
        const { userId } = req.params;
        const productData = req.body; 
        
        const updatedCart = await cartService.addProductToCart(userId, productData);
        res.status(200).json({ msj: "Producto agregado", carrito: updatedCart });
    } catch (err) {
        res.status(400).json({ msj: "Error al agregar ítem", error: err.message });
    }
}

export const emptyCart = async (req, res) => {
    try {
        const { userId } = req.params;
        const result = await cartService.clearCart(userId);
        
        if (!result) return res.status(404).json({ msj: "Carrito no encontrado" });
        
        res.status(200).json({ msj: "Carrito vaciado con éxito" });
    } catch (err) {
        res.status(500).json({ msj: "Error al vaciar carrito", error: err.message });
    }
}