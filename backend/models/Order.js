import mongoose from "mongoose";
import { ORDER_STATUSES } from "../config/constants.js";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    // Name, price and image are copied at purchase time so old orders never change.
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: String,
        price: Number,
        image: String,
        qty: Number,
      },
    ],
    shipping: { fullName: String, phone: String, address: String, city: String, postalCode: String },
    paymentMethod: { type: String, enum: ["Cash on delivery", "Pay at pickup"], default: "Cash on delivery" },
    subtotal: Number,
    deliveryFee: Number,
    total: Number,
    status: { type: String, enum: ORDER_STATUSES, default: "Pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
