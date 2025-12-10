import { db } from "../firebase/config.js";
import { collection, getDoc, getDocs, doc, deleteDoc, updateDoc, addDoc } from "firebase/firestore";
import { ProductModel } from "../models/product.models.js"; // <--- IMPORTAMOS

const collectionName = "productos";

export const getAllProducts = async () => {
    const productsCol = collection(db, collectionName);
    const snapshot = await getDocs(productsCol);
    if (snapshot.empty) return [];
    
    return snapshot.docs.map(doc => new ProductModel({ id: doc.id, ...doc.data() }));
}

export const getProductById = async (id) => {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);
    if(!docSnap.exists()) return null;
    
    return new ProductModel({ id: docSnap.id, ...docSnap.data() });
}

export const createProduct = async (data) => {
    if(!data.nombre || !data.precio) throw new Error("Nombre y precio obligatorios");

    const productsCol = collection(db, collectionName);
    const newProductData = {
        nombre: data.nombre,
        precio: Number(data.precio),
        stock: Number(data.stock || 0),
        descripcion: data.descripcion || "",
        categoria: data.categoria || ""
    };

    const docRef = await addDoc(productsCol, newProductData);
    return new ProductModel({ id: docRef.id, ...newProductData });
}

export const deleteProduct = async (id) => {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);
    if(!docSnap.exists()) return null;
    await deleteDoc(docRef);
    return true;
}

export const updateProduct = async (id, data) => {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);
    if(!docSnap.exists()) return null;
    await updateDoc(docRef, data);
    return new ProductModel({ id, ...docSnap.data(), ...data });
}