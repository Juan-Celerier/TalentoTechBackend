export class CartModel {
    constructor({ id, userId, products, totalPrice }) {
        this.id = id;
        this.userId = userId;
        this.products = products || []; 
        this.totalPrice = Number(totalPrice) || 0;
    }
}