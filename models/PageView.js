import mongoose from "mongoose";

// Separate traffic-tracking schema: one document per page view.
const pageViewSchema = new mongoose.Schema(
  {
    path: { type: String, required: true, trim: true, index: true },
    referrer: { type: String, trim: true },
    userAgent: { type: String, trim: true },
    ipHash: { type: String, index: true }, // hashed IP, never raw
    date: { type: String, index: true }, // YYYY-MM-DD for daily stats
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

const PageView = mongoose.models.PageView || mongoose.model("PageView", pageViewSchema);
export default PageView;
