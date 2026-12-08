import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import asyncHandler from "../middleware/asyncHandler.js";

const load = (userId) => Cart.findOne({ user: userId }).populate("items.product", "name price image stock");

export const getCart = asyncHandler(async (req, res) => {
  const cart = await load(req.user._id);
  // Drop lines whose product was deleted since the cart was saved.
  res.json({ items: (cart?.items || []).filter((i) => i.product) });
});

// The frontend sends the whole cart; we validate it against real products and store it.
export const saveCart = asyncHandler(async (req, res) => {
  const incoming = Array.isArray(req.body.items) ? req.body.items : [];
  const ids = incoming.map((i) => i.product);
  const real = new Set((await Product.find({ _id: { $in: ids } }).select("_id")).map((p) => String(p._id)));
  const items = incoming
    .filter((i) => real.has(String(i.product)))
    .map((i) => ({ product: i.product, qty: Math.max(1, parseInt(i.qty) || 1) }));
  await Cart.findOneAndUpdate({ user: req.user._id }, { items }, { upsert: true });
  res.json({ items: (await load(req.user._id)).items });
});
