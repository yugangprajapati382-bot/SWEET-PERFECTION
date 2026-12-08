import Category from "../models/Category.js";
import Product from "../models/Product.js";
import asyncHandler from "../middleware/asyncHandler.js";

export const listCategories = asyncHandler(async (req, res) => {
  const [cats, counts] = await Promise.all([
    Category.find().sort("_id").lean(),
    Product.aggregate([{ $group: { _id: "$category", n: { $sum: 1 } } }]),
  ]);
  res.json(cats.map((c) => ({ ...c, count: counts.find((x) => String(x._id) === String(c._id))?.n || 0 })));
});

export const createCategory = asyncHandler(async (req, res) => {
  res.status(201).json(await Category.create({ name: req.body.name }));
});

export const updateCategory = asyncHandler(async (req, res) => {
  const cat = await Category.findById(req.params.id);
  if (!cat) {
    res.status(404);
    throw new Error("Category not found.");
  }
  cat.name = req.body.name;
  await cat.save();
  res.json(cat);
});

export const deleteCategory = asyncHandler(async (req, res) => {
  if (await Product.exists({ category: req.params.id })) {
    res.status(400);
    throw new Error("Move or delete the products in this category first.");
  }
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted." });
});
