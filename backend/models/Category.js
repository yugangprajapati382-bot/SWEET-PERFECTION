import mongoose from "mongoose";

const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Category name is required."], unique: true, trim: true },
    slug: { type: String, unique: true },
  },
  { timestamps: true }
);

categorySchema.pre("validate", function () {
  if (this.isModified("name")) this.slug = slugify(this.name);
});

export default mongoose.model("Category", categorySchema);
