import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { uploadBlogImage } from "@/lib/cloudinary";

export const runtime = "nodejs";

// Uploads a blog image to Cloudinary and returns its URL + public_id.
export async function POST(req) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!file || typeof file === "string") return NextResponse.json({ error: "No image file received" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ error: "Only image files are allowed" }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Image must be under 8 MB" }, { status: 400 });
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadBlogImage(buffer, file.name);
    return NextResponse.json({ url: result.secure_url, publicId: result.public_id });
  } catch (err) {
    console.error("cloudinary upload error", err);
    return NextResponse.json({ error: "Image upload failed. Check CLOUDINARY_URL." }, { status: 500 });
  }
}
