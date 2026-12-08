import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";
import asyncHandler from "../middleware/asyncHandler.js";
import { DELIVERY_FEE, FREE_DELIVERY_OVER, ORDER_STATUSES } from "../config/constants.js";

const fail = (res, status, message) => {
  res.status(status);
  throw new Error(message);
};

export const createOrder = asyncHandler(async (req, res) => {
  const { items, shipping = {}, paymentMethod } = req.body;
  if (!Array.isArray(items) || !items.length) fail(res, 400, "Your cart is empty.");
  for (const k of ["fullName", "phone", "address", "city", "postalCode"]) {
    if (!String(shipping[k] || "").trim()) fail(res, 400, "Please complete your delivery details.");
  }

  // Prices always come from the database, never from the browser.
  const products = await Product.find({ _id: { $in: items.map((i) => i.product) } });
  const lines = items.map((it) => {
    const p = products.find((x) => String(x._id) === String(it.product));
    const qty = Math.max(1, parseInt(it.qty) || 1);
    if (!p) fail(res, 400, "An item in your cart is no longer available.");
    if (p.stock < qty) fail(res, 400, p.stock ? `Only ${p.stock} of ${p.name} left.` : `${p.name} is sold out.`);
    return { product: p._id, name: p.name, price: p.price, image: p.image, qty };
  });

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const deliveryFee = subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  const order = await Order.create({
    user: req.user._id,
    items: lines,
    shipping: Object.fromEntries(["fullName", "phone", "address", "city", "postalCode"].map((k) => [k, String(shipping[k]).trim()])),
    paymentMethod: ["Cash on delivery", "Pay at pickup"].includes(paymentMethod) ? paymentMethod : "Cash on delivery",
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  });

  await Promise.all(lines.map((l) => Product.updateOne({ _id: l.product }, { $inc: { stock: -l.qty } })));
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  res.status(201).json(order);
});

export const myOrders = asyncHandler(async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort("-createdAt"));
});

export const allOrders = asyncHandler(async (req, res) => {
  res.json(await Order.find().populate("user", "name email phone").sort("-createdAt"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  if (!ORDER_STATUSES.includes(req.body.status)) fail(res, 400, "That status isn't valid.");
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate("user", "name email phone");
  if (!order) fail(res, 404, "Order not found.");
  res.json(order);
});
