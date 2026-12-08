import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import asyncHandler from "../middleware/asyncHandler.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[0-9+\-\s]{8,15}$/;
const PASSWORD = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/; // 8+ chars, at least one letter and one number

const sign = (id, remember) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: remember ? "30d" : "1d" });
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, phone: u.phone, role: u.role });
const fail = (res, status, message) => {
  res.status(status);
  throw new Error(message);
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password, confirmPassword } = req.body;
  if (!name || name.trim().length < 2) fail(res, 400, "Please enter your full name.");
  if (!EMAIL.test(email || "")) fail(res, 400, "Please enter a valid email address.");
  if (!PHONE.test(phone || "")) fail(res, 400, "Please enter a valid phone number.");
  if (!PASSWORD.test(password || "")) fail(res, 400, "Password needs 8+ characters with at least one letter and one number.");
  if (password !== confirmPassword) fail(res, 400, "The two passwords don't match.");

  if (await User.findOne({ email: email.toLowerCase() })) fail(res, 409, "An account with this email already exists.");

  // Role is never taken from the request, so nobody can sign themselves up as admin.
  const user = await User.create({ name, email, phone, password });
  res.status(201).json({ token: sign(user._id, false), user: publicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, remember } = req.body;
  if (!EMAIL.test(email || "") || !password) fail(res, 400, "Enter your email and password.");
  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  // Same message for "no such user" and "wrong password" so emails can't be guessed.
  if (!user || !(await user.matchPassword(password))) fail(res, 401, "Incorrect email or password.");
  res.json({ token: sign(user._id, !!remember), user: publicUser(user) });
});

export const me = (req, res) => res.json({ user: publicUser(req.user) });

export const updateMe = asyncHandler(async (req, res) => {
  const { name, phone } = req.body;
  if (name !== undefined) {
    if (name.trim().length < 2) fail(res, 400, "Please enter your full name.");
    req.user.name = name;
  }
  if (phone !== undefined) {
    if (!PHONE.test(phone)) fail(res, 400, "Please enter a valid phone number.");
    req.user.phone = phone;
  }
  await req.user.save();
  res.json({ user: publicUser(req.user) });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || "").toLowerCase().trim() });
  const out = { message: "If that email has an account, a reset link is on its way." };
  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    user.resetTokenHash = crypto.createHash("sha256").update(token).digest("hex");
    user.resetTokenExpires = Date.now() + 30 * 60 * 1000;
    await user.save();
    const url = `${(process.env.CLIENT_URL || "http://localhost:5173").split(",")[0]}/reset-password/${token}`;
    // No mail server is wired up yet. Plug nodemailer in here and email `url` to the user.
    console.log("Password reset link:", url);
    if (process.env.NODE_ENV !== "production") out.devResetUrl = url;
  }
  res.json(out);
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { password, confirmPassword } = req.body;
  if (!PASSWORD.test(password || "")) fail(res, 400, "Password needs 8+ characters with at least one letter and one number.");
  if (password !== confirmPassword) fail(res, 400, "The two passwords don't match.");
  const hash = crypto.createHash("sha256").update(req.params.token).digest("hex");
  const user = await User.findOne({ resetTokenHash: hash, resetTokenExpires: { $gt: Date.now() } }).select("+resetTokenHash +resetTokenExpires");
  if (!user) fail(res, 400, "This reset link is invalid or has expired.");
  user.password = password;
  user.resetTokenHash = undefined;
  user.resetTokenExpires = undefined;
  await user.save();
  res.json({ message: "Password updated. You can log in now." });
});
