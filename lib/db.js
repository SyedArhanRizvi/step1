import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL || process.env.MONGODB_URI;

let cached = global.mongooseCache;
if (!cached) cached = global.mongooseCache = { conn: null, promise: null };

export async function connectDB() {
  if (!MONGODB_URL) throw new Error("MONGODB_URL is not set in environment variables");
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URL, { bufferCommands: false });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
