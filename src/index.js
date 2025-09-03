// src/index.js
import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";
import { connectDB } from "../db.js";

import productRoutes from "../routes/productRoutes.js";
import categoryRoutes from "../routes/categoryRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Rutas
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

app.get("/", (_req, res) => res.send("API OK"));

// Iniciar
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

(async () => {
  await connectDB(MONGO_URI);
  app.listen(PORT, () => console.log(`🚀 Server escuchando en http://localhost:${PORT}`));
})();
