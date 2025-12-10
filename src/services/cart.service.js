import { db } from '../firebase/config.js';
import { collection, getDocs, addDoc, getDoc, query, where, updateDoc, doc } from 'firebase/firestore';
import { CartModel } from '../models/cart.model.js'; // <--- IMPORTAMOS

const collectionName = "carritos";

export const getCartByUserId = async (userId) => {
    const cartsCol = collection(db, collectionName);
    const q = query(cartsCol, where("userId", "==", userId));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
        const newCart = { userId, products: [], totalPrice: 0 };
        const docRef = await addDoc(cartsCol, newCart);
        return new CartModel({ id: docRef.id, ...newCart });
    }

    const docData = snapshot.docs[0];
    return new CartModel({ id: docData.id, ...docData.data() });
}

export const addProductToCart = async (userId, productData) => {
    const cartsCol = collection(db, collectionName);
    const q = query(cartsCol, where("userId", "==", userId));
    const snapshot = await getDocs(q);

    let cartDocRef, cartData;

    if (snapshot.empty) {
        const newCart = { userId, products: [], totalPrice: 0 };
        const docRef = await addDoc(cartsCol, newCart);
        cartDocRef = doc(db, collectionName, docRef.id);
        cartData = newCart;
    } else {
        const docSnap = snapshot.docs[0];
        cartDocRef = doc(db, collectionName, docSnap.id);
        cartData = docSnap.data();
    }

    const productsArray = cartData.products || [];
    const existingIndex = productsArray.findIndex(p => p.productId === productData.productId);

    if (existingIndex >= 0) {
        productsArray[existingIndex].quantity += (productData.quantity || 1);
    } else {
        productsArray.push({
            productId: productData.productId,
            nombre: productData.nombre,
            precio: Number(productData.precio),
            quantity: Number(productData.quantity || 1)
        });
    }

    const newTotal = productsArray.reduce((acc, curr) => acc + (curr.precio * curr.quantity), 0);
    await updateDoc(cartDocRef, { products: productsArray, totalPrice: newTotal });

    return new CartModel({ id: cartDocRef.id, userId, products: productsArray, totalPrice: newTotal });
}

export const clearCart = async (userId) => {
    const cartsCol = collection(db, collectionName);
    const q = query(cartsCol, where("userId", "==", userId));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;

    const docSnap = snapshot.docs[0];
    const cartDocRef = doc(db, collectionName, docSnap.id);
    await updateDoc(cartDocRef, { products: [], totalPrice: 0 });
    return true;
}