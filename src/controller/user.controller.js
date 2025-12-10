import { findAllUsers, findUserById, createUser, updateUser, VerifyCredentials } from "../services/user.service.js";
import jwt from "jsonwebtoken";

export const getAllUsers = async (req, res) => {
    try {
        const users = await findAllUsers();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ msj: "Error al obtener usuarios", error: err.message });
    }
}

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await findUserById(id);
        
        if (!user) {
            return res.status(404).json({ msj: "Usuario no encontrado" });
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ msj: "Error al obtener el usuario", error: err.message });
    }
}

export const createUserController = async (req, res) => {
    try {
        const newUser = await createUser(req.body);
        res.status(201).json({ msj: "Usuario creado", usuario: newUser });
    } catch (err) {
        // Usamos 400 porque suele ser error de validación (ej: email repetido)
        res.status(400).json({ msj: "Error al crear usuario", error: err.message });
    }
}

export const updateUserController = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await updateUser(id, req.body);
        
        if (!updated) {
            return res.status(404).json({ msj: "Usuario no encontrado para actualizar" });
        }
        res.status(200).json({ msj: "Usuario actualizado", usuario: updated });
    } catch (err) {
        res.status(500).json({ msj: "Error al actualizar usuario", error: err.message });
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await VerifyCredentials(email, password);
        
   
        const tokenPayload = {
            id: user.id,
            email: user.email,
            rol: user.rol
        };
        
        const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, { expiresIn: '2h' });

        res.status(200).json({ msj: "Login exitoso", token, user });
    } catch (err) {
        res.status(401).json({ msj: "Error de autenticación", error: err.message });
    }
}