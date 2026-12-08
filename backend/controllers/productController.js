import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import asyncHandler from "../middleware/asyncHandler.js";
import { uploadDir } from "../middleware/upload.js";

// Remove an uploaded file from disk. Images served by the frontend ("/images/...") are left alone.
const removeUpload = (img) => {
  if (img && img.startsWith("/uploads/")) fs.unlink(path.join(uploadDir, path.basename(img)), () => {});
};

const fromBody = (b) => {
  const data = { name: b.name, description: b.description, price: b.price, stock: b.stock, category: b.category };
  if (b.featured !== undefined) data.featured = b.featured === true || b.featured === "true";
  Object.keys(data).forEach((k) => data[k] === undefined && delete data[k]);
  return data;
};

export const listProducts = asyncHandler(async (req, res) => {
  const { q, category, featured, page = 1 } = req.query;
  const limit = Math.min(100, parseInt(req.query.limit) || 24);
  const filter = {};

  if (q) filter.name = { $regex: q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  if (featured === "true") filter.featured = true;
  if (category) {
    const found = await Category.findOne(mongoose.isValidObjectId(category) ? { _id: category } : { slug: category });
    filter.category = found ? found._id : null;
  }

  const [products, total] = await Promise.all([
    Product.find(filter).populate("category", "name slug").sort("-createdAt").skip((Math.max(1, +page) - 1) * limit).limit(limit),
    Product.countDocuments(filter),
  ]);
  res.json({ products, total });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category", "name slug");
  if (!product) {
    res.status(404);
    throw new Error("We couldn't find that product.");
  }
  res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const data = fromBody(req.body);
  data.image = req.file ? `/uploads/${req.file.filename}` : req.body.image || "";
  try {
    res.status(201).json(await Product.create(data));
  } catch (err) {
    if (req.file) removeUpload(data.image); // don't keep an orphaned upload if validation failed
    throw err;
  }
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("We couldn't find that product.");
  }
  const oldImage = product.image;
  product.set(fromBody(req.body));
  if (req.file) product.image = `/uploads/${req.file.filename}`;
  await product.save();
  if (req.file) removeUpload(oldImage);
  res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("We couldn't find that product.");
  }
  removeUpload(product.image);
  res.json({ message: "Product deleted." });
});
