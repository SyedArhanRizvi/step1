import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    highlight: { type: String, trim: true },
    shortTitle: { type: String, required: true, trim: true },
    longTitle: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    metaTitle: { type: String, trim: true },
    metaDescription: { type: String, trim: true },
    metaKeywords: [{ type: String, trim: true }],
    category: { type: String, trim: true, index: true },
    subCategory: [{ type: String, trim: true, index: true }],
    type: { type: String, enum: ["article", "case study", "blog"], default: "blog" },
    tags: [{ type: String, trim: true }],
    author: { type: String, trim: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    readTime: { type: Number, min: 0 },
    highlightImage: { type: String, trim: true },
    highlightImagePublicId: { type: String, trim: true },
    // Workflow: editors create drafts; only admin can publish/delete
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    publishedAt: { type: Date },
    views: { type: Number, default: 0 },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
export default Blog;
