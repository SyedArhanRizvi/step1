// Cloudinary is loaded lazily (dynamic import inside functions) because
// the SDK throws at import time when CLOUDINARY_URL is set but malformed
// ("Invalid CLOUDINARY_URL protocol"), which breaks `next build`
// page-data collection for every route importing this module.
//
// Valid formats:
//   CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
// or separate CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET.
let client = null;

async function getClient() {
  if (client) return client;
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, CLOUDINARY_URL } =
    process.env;
  const hasSeparate = CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET;
  const hasUrl = CLOUDINARY_URL && CLOUDINARY_URL.startsWith("cloudinary://");
  if (!hasSeparate && !hasUrl) return null;
  const { v2: cloudinary } = await import("cloudinary");
  if (hasSeparate) {
    cloudinary.config({
      cloud_name: CLOUDINARY_CLOUD_NAME,
      api_key: CLOUDINARY_API_KEY,
      api_secret: CLOUDINARY_API_SECRET,
      secure: true,
    });
  } else {
    cloudinary.config({ secure: true }); // reads CLOUDINARY_URL
  }
  client = cloudinary;
  return client;
}

export async function isCloudinaryConfigured() {
  return Boolean(await getClient());
}

export async function uploadBlogImage(buffer, filename = "blog-image") {
  const cloudinary = await getClient();
  if (!cloudinary) {
    throw new Error(
      "Cloudinary is not configured. Set CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name> " +
        "or CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET."
    );
  }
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
  const cloudinary = await getClient();
  if (!cloudinary) return;
  try { await cloudinary.uploader.destroy(publicId, { resource_type: "image" }); }
  catch { /* image already gone; blog update/delete should still succeed */ }
}
