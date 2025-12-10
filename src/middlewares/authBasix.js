import { VerifyCredentials } from "../services/user.service.js";

export async function basicAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Basic ")) {
        return res.status(401).json({ message: "Se requiere autenticación Basic" });
    }

 
    const base64Credentials = authHeader.split(" ")[1];
    const credentials = Buffer.from(base64Credentials, "base64").toString("utf8");
    const [email, password] = credentials.split(":");

    try {
      
        const user = await VerifyCredentials(email, password);
        
        req.user = user;
        next();
    } catch (error) {
       
        return res.status(403).json({ message: "Credenciales inválidas" });
    }
}

export function checkAdmin(req, res, next) {
    if (req.user?.rol !== "admin") {
        return res.status(403).json({ message: "Solo administradores pueden realizar esta acción" });
    }
    next();
}