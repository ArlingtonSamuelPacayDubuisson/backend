// controllers/productController.js
import Product from "../src/models/Product.js";

export const createProduct = async (req, res) => {
  try {
    const { name, cost, category } = req.body;
    const product = await Product.create({ name, cost, category });
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const getProducts = async (_req, res) => {
  try {
    const products = await Product.find().populate("category", "name");
    res.json(products);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// ✅ Endpoint 1: Conteo total de productos
export const countProducts = async (_req, res) => {
  try {
    const total = await Product.countDocuments();
    res.json({ total });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// ✅ Endpoint 2: Sumatoria del costo de todos los productos
export const sumProductsCost = async (_req, res) => {
  try {
    const result = await Product.aggregate([
      { $group: { _id: null, totalCost: { $sum: "$cost" } } }
    ]);
    const totalCost = result[0]?.totalCost ?? 0;
    res.json({ totalCost });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// Productos por categoría (para la relación 1→N)
export const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const products = await Product.find({ category: categoryId }).populate("category", "name");
    res.json(products);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
