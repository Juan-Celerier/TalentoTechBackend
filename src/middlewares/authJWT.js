import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
dotenv.config();

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) return res.status(401).json({ msj: "Acceso denegado" });

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ msj: "Token inválido o expirado" });
    }
};

export const checkAdmin = (req, res, next) => {
 
    if (req.user && req.user.rol === 'admin') {
        next();
    } else {
        res.status(403).json({ msj: "Acceso denegado: Se requiere rol de administrador" });
    }
};