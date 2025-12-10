import { VerifyCredentials } from "../services/user.service.js";

export async function authHeaders(req, res, next) { 
    
    const { email, password } = req.headers;

    if (!email || !password) { 
        return res.status(401).json({ msj: "Faltan email y contraseña en los headers" });
    }

    try {
      
        const user = await VerifyCredentials(email, password);
        
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ msj: "Usuario no encontrado o contraseña incorrecta." });
    }
}

export function soloAdmin(req, res, next) {
    if (req.user?.rol !== "admin") {
        return res.status(403).json({ msj: "Solo puede usar esta acción el administrador" });
    }
    next();
}