// routes/productRoutes.js
import { Router } from "express";
import {
  createProduct,
  getProducts,
  countProducts,
  sumProductsCost,
  getProductsByCategory
} from "../controllers/productController.js";

const router = Router();

router.get("/", getProducts);
router.post("/", createProduct);

// ✅ Endpoints solicitados
router.get("/count", countProducts);
router.get("/sum-cost", sumProductsCost);

// Relación 1→N: productos por categoría
router.get("/by-category/:categoryId", getProductsByCategory);

export default router;
