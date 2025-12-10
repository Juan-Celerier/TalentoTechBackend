export class ProductModel {
    constructor({ id, nombre, precio, stock, descripcion, categoria }) {
        this.id = id;
        this.nombre = nombre;
        this.precio = Number(precio); 
        this.stock = Number(stock) || 0;
        this.descripcion = descripcion || "";
        this.categoria = categoria || "General";
    }
}