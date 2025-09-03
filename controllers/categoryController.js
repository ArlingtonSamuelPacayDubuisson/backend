// controllers/categoryController.js
import Category from "../src/models/Category.js";

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.create({ name, description });
    res.status(201).json(category);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const getCategories = async (_req, res) => {
  try {
    const categories = await Category.find().sort("name");
    res.json(categories);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
