// Run with: npm run seed
// Resets categories and products to the starter menu and makes sure an admin account exists.
// It never deletes customers or orders.
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";

await connectDB();

await Promise.all([Category.deleteMany(), Product.deleteMany()]);
const names = ["Cinnamon Rolls", "Viennoiserie", "Gifting", "Cakes", "Pastries", "Special Desserts"];
const cats = {};
for (const name of names) cats[name] = await Category.create({ name }); // one by one so each slug is generated

await Product.insertMany([
  { name: "Salted Caramel Cinnamon Roll", category: cats["Cinnamon Rolls"]._id, price: 290, stock: 40, featured: true, image: "/images/roll-tall.jpg",
    description: "Brioche dough, deep cinnamon, a soft cream glaze and a slow caramel pour." },
  { name: "Cacao Swirl Morning Bun", category: cats["Viennoiserie"]._id, price: 260, stock: 30, featured: true, image: "/images/swirl-tall.jpg",
    description: "Laminated dough rolled with dark cacao crumb and finished with a glossy glaze." },
  { name: "Beurre Croissant", category: cats["Viennoiserie"]._id, price: 210, stock: 60, featured: true, image: "/images/croissant.jpg",
    description: "Cultured butter, hand-folded, baked until the shell shatters." },
  { name: "The Atelier Box of Six", category: cats["Gifting"]._id, price: 1450, stock: 15, featured: true, image: "/images/box-tall.jpg",
    description: "Two rolls, two croissants and two morning buns, boxed for gifting." },
]);

const email = (process.env.ADMIN_EMAIL || "admin@maisondore.example").toLowerCase();
if (!(await User.findOne({ email }))) {
  await User.create({ name: "Maison Admin", email, phone: "0000000000", password: process.env.ADMIN_PASSWORD || "ChangeMe123", role: "admin" });
  console.log(`Admin created: ${email}`);
} else console.log(`Admin already exists: ${email}`);

console.log("Seed finished.");
await mongoose.disconnect();
