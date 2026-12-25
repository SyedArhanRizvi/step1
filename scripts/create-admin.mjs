// Optional: creates/updates a database admin user (not required —
// the ADMIN_EMAIL/ADMIN_PASSWORD env login works without a DB account). Usage (values from your .env.local):
//   node --env-file=.env.local scripts/create-admin.mjs
// Required env: MONGODB_URL, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { MONGODB_URL, MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_PHONE } = process.env;
if (!(MONGODB_URL || MONGODB_URI) || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Set MONGODB_URL, ADMIN_EMAIL and ADMIN_PASSWORD in .env.local first.");
  process.exit(1);
}
await mongoose.connect(MONGODB_URL || MONGODB_URI);
const User = mongoose.models.User || mongoose.model("User", new mongoose.Schema({}, { strict: false, timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }));
const password = await bcrypt.hash(ADMIN_PASSWORD, 12);
await User.updateOne(
  { email: ADMIN_EMAIL.toLowerCase() },
  { $set: { fullName: ADMIN_NAME || "Admin", email: ADMIN_EMAIL.toLowerCase(), phone: ADMIN_PHONE || "", role: "admin", password, isActive: true } },
  { upsert: true }
);
console.log(`Admin ready: ${ADMIN_EMAIL} (role: admin). Log in at /admin/login with ADMIN_EMAIL + ADMIN_PASSWORD.`);
await mongoose.disconnect();
