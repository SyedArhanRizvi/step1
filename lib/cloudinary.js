import { v2 as cloudinary } from "cloudinary";

// Works with CLOUDINARY_URL=cloudinary://key:secret@cloud_name
// or separate CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET.
if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
} else {
  cloudinary.config({ secure: true }); // reads CLOUDINARY_URL automatically
}

export async function uploadBlogImage(buffer, filename = "blog-image") {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "marketing-potter/blogs", resource_type: "image", public_id: undefined, filename_override: filename },
      (error, result) => (error ? reject(error) : resolve(result))
    );
    stream.end(buffer);
  });
}

export async function deleteBlogImage(publicId) {
  if (!publicId) return;
  try { await cloudinary.uploader.destroy(publicId, { resource_type: "image" }); }
  catch { /* image already gone; blog update/delete should still succeed */ }
}

export default cloudinary;
