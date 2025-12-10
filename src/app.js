import express from "express";
import "dotenv/config"; // Carga las variables de entorno al instante
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Importamos el router principal que ya contiene users, products y cart
import router from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 3000;


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors()); 

app.use(express.static(path.join(__dirname, "../public")));

// --- Rutas ---

// http://localhost:3000/api/users
// http://localhost:3000/api/products
// http://localhost:3000/api/cart
app.use("/api", router);


app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});


app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));