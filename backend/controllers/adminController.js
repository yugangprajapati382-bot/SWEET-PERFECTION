import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Contact from "../models/Contact.js";
import asyncHandler from "../middleware/asyncHandler.js";

export const stats = asyncHandler(async (req, res) => {
  const [customers, products, orders, unread, revenue] = await Promise.all([
    User.countDocuments({ role: "user" }),
    Product.countDocuments(),
    Order.countDocuments(),
    Contact.countDocuments({ read: false }),
    Order.aggregate([{ $match: { status: { $ne: "Cancelled" } } }, { $group: { _id: null, total: { $sum: "$total" } } }]),
  ]);
  res.json({ customers, products, orders, unread, revenue: revenue[0]?.total || 0 });
});

export const customers = asyncHandler(async (req, res) => {
  const [users, spend] = await Promise.all([
    User.find({ role: "user" }).sort("-createdAt").lean(),
    Order.aggregate([{ $group: { _id: "$user", orders: { $sum: 1 }, spent: { $sum: "$total" } } }]),
  ]);
  res.json(users.map((u) => ({ ...u, ...(spend.find((s) => String(s._id) === String(u._id)) || { orders: 0, spent: 0 }) })));
});
