import * as productService from "../services/product.service.js";

export const getProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ msj: "Error al obtener productos", error: err.message });
    }
}

export const getProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);

        if (!product) {
            return res.status(404).json({ msj: "Producto no encontrado" });
        }

        res.status(200).json(product);
    } catch (err) {
        res.status(500).json({ msj: "Error al obtener el producto", error: err.message });
    }
}

export const createProductController = async (req, res) => {
    try {
        const newProduct = await productService.createProduct(req.body);
        res.status(201).json({ msj: "Producto creado", producto: newProduct });
    } catch (err) {
        res.status(400).json({ msj: "Error al crear producto", error: err.message });
    }
}

export const deleteProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await productService.deleteProduct(id);

        if (!deleted) {
            return res.status(404).json({ msj: "No se encontró el producto a eliminar" });
        }
        res.status(200).json({ msj: "Producto eliminado correctamente" });
    } catch (err) {
        res.status(500).json({ msj: "Error al eliminar producto", error: err.message });
    }
}

export const updateProductById = async (req, res) => {
     try {
        const { id } = req.params;
        const updated = await productService.updateProduct(id, req.body);

        if (!updated) {
            return res.status(404).json({ msj: "No se encontró el producto a actualizar" });
        }
        res.status(200).json({ msj: "Producto actualizado correctamente", producto: updated });
    } catch (err) {
        res.status(500).json({ msj: "Error al actualizar producto", error: err.message });
    }
}