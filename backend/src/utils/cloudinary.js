import { v2 as cloudinary } from 'cloudinary';

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export function publicIdFromUrl(url) {
  if (typeof url !== 'string' || !url.includes('res.cloudinary.com')) return null;
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z0-9]+$/);
  return match ? decodeURIComponent(match[1]) : null;
}

// Removes images from Cloudinary. Never throws: a failed clean-up must not block the admin.
export async function deleteImages(urls = []) {
  if (!isCloudinaryConfigured()) return;
  const ids = urls.map(publicIdFromUrl).filter(Boolean);
  await Promise.all(
    ids.map((id) =>
      cloudinary.uploader.destroy(id).catch((error) => {
        console.error(`Could not delete image ${id}: ${error.message}`);
      })
    )
  );
}

export { cloudinary };
