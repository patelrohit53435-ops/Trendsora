import { put, del } from "@vercel/blob";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.resolve(__dirname, "../../uploads");

const allowedExt = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);

const usesBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const safeExt = (originalname) => {
  const ext = path.extname(originalname || "").toLowerCase();
  return allowedExt.has(ext) ? ext : ".bin";
};

// Save an uploaded image and return its public URL or /uploads path.
export const saveImage = async (file) => {
  if (!file) return "";

  const ext = safeExt(file.originalname);
  const filename = `${Date.now()}-${crypto.randomUUID()}${ext}`;

  if (usesBlob()) {
    const blob = await put(`products/${filename}`, file.buffer, {
      access: "public",
      contentType: file.mimetype,
    });
    return blob.url;
  }

  await fs.mkdir(uploadsDir, { recursive: true });
  await fs.writeFile(path.join(uploadsDir, filename), file.buffer);
  return `/uploads/${filename}`;
};

// Delete an image. Missing files are ignored.
export const deleteImage = async (imagePath) => {
  if (!imagePath) return;

  try {
    if (imagePath.startsWith("/uploads/")) {
      const filename = path.basename(imagePath);
      await fs.unlink(path.join(uploadsDir, filename));
      return;
    }

    if (usesBlob() && imagePath.startsWith("https://")) {
      await del(imagePath);
    }
  } catch {
    // The image may already be gone.
  }
};
