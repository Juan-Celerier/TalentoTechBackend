import bcrypt from 'bcryptjs';
import { collection, getDocs, addDoc, getDoc, query, where, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config.js';
import { UserModel } from '../models/user.models.js'; // <--- IMPORTAMOS EL MODELO

const ruta = "usuarios";

export const findAllUsers = async () => {
  const snapshot = await getDocs(collection(db, ruta));
  return snapshot.docs.map(d => {
    const { password, ...u } = d.data();
    return new UserModel({ id: d.id, ...u }); 
  });
}
 
export const findUserById = async (id) => {
    const ref = doc(db, ruta, id);
    const snap = await getDoc(ref);

    if(!snap.exists()) return null;

    const { password, ...userData } = snap.data();
    return new UserModel({ id: snap.id, ...userData });
}

export async function createUser(data) {
  const { nombre, email, password, rol, ubicacion, experiencia } = data;

  if (!email || !password) throw new Error("Email y contraseña obligatorios");

  const q = query(collection(db, ruta), where("email", "==", email));
  const existing = await getDocs(q);
  if (!existing.empty) throw new Error("El email ya está registrado");

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    nombre, email, password: hashedPassword,
    rol: rol || "user",
    ubicacion: ubicacion || "Desconocida",
    experiencia: experiencia || "Sin experiencia"
  };

  const ref = await addDoc(collection(db, ruta), newUser);
  const { password: _, ...safeUser } = newUser;
  
  return new UserModel({ id: ref.id, ...safeUser });
}

export const updateUser = async (id, data) => {
  const ref = doc(db, ruta, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;

  const old = snap.data();
  let newPassword = old.password;
  if (data.password) newPassword = await bcrypt.hash(data.password, 10);

  const updated = {
    nombre: data.nombre || old.nombre,
    email: data.email || old.email,
    password: newPassword,
    rol: data.rol || old.rol,
    ubicacion: data.ubicacion || old.ubicacion,
    experiencia: data.experiencia || old.experiencia
  };

  await updateDoc(ref, updated);
  const { password, ...safeUser } = updated;
  
  return new UserModel({ id, ...safeUser });
}

export const VerifyCredentials = async (email, password) => {
  const q = query(collection(db, ruta), where("email", "==", email));
  const snap = await getDocs(q);
  if(snap.empty) throw new Error("Usuario no encontrado");

  const userDoc = snap.docs[0];
  const user = userDoc.data();
  const valid = await bcrypt.compare(password, user.password);
  
  if(!valid) throw new Error("Contraseña incorrecta");

  const { password: _, ...userSafe } = user;
  return new UserModel({ id: userDoc.id, ...userSafe });
}