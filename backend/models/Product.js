import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Product name is required."], trim: true },
    description: { type: String, default: "", trim: true },
    price: { type: Number, required: [true, "Price is required."], min: [0, "Price can't be negative."] },
    image: { type: String, default: "" }, // "/uploads/..." from the API or "/images/..." from the frontend
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: [true, "Choose a category."] },
    stock: { type: Number, default: 20, min: [0, "Stock can't be negative."] },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
