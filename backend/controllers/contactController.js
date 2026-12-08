import Contact from "../models/Contact.js";
import Newsletter from "../models/Newsletter.js";
import asyncHandler from "../middleware/asyncHandler.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const sendMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!EMAIL.test(email || "")) {
    res.status(400);
    throw new Error("Please enter a valid email address.");
  }
  await Contact.create({ name, email, subject, message });
  res.status(201).json({ message: "Thank you. Your message has reached us and we'll reply soon." });
});

export const listMessages = asyncHandler(async (req, res) => {
  res.json(await Contact.find().sort("-createdAt"));
});

export const markRead = asyncHandler(async (req, res) => {
  res.json(await Contact.findByIdAndUpdate(req.params.id, { read: req.body.read !== false }, { new: true }));
});

export const subscribe = asyncHandler(async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!EMAIL.test(email)) {
    res.status(400);
    throw new Error("That email doesn't look right. Check it and try again.");
  }
  // Subscribing twice is not an error, just a friendly no-op.
  await Newsletter.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  res.status(201).json({ message: "You're on the list. Your first note arrives this week." });
});
