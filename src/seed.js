// src/seed.js
import "dotenv/config";
import { connectDB } from "../db.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";

async function run() {
  await connectDB(process.env.MONGO_URI);

  await Product.deleteMany({});
  await Category.deleteMany({});

  const cat1 = await Category.create({ name: "Bebidas", description: "Líquidos varios" });
  const cat2 = await Category.create({ name: "Snacks", description: "Botanas y similares" });

  await Product.insertMany([
    { name: "Agua 600ml", cost: 4.5, category: cat1._id },
    { name: "Refresco lata", cost: 7.0, category: cat1._id },
    { name: "Papas", cost: 10.0, category: cat2._id }
  ]);

  console.log("✅ Seed listo");
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
