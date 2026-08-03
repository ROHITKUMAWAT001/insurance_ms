import { put, del } from "@vercel/blob";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";

const HAS_BLOB_TOKEN = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export function isBlobEnabled() {
  return HAS_BLOB_TOKEN;
}

export async function storeFile(buffer: Buffer, filename: string): Promise<string> {
  const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

  if (HAS_BLOB_TOKEN) {
    const { url } = await put(safeName, buffer, {
      access: "public",
      addRandomSuffix: true,
    });
    return url;
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  await writeFile(path.join(uploadsDir, safeName), buffer);
  return `/uploads/${safeName}`;
}

export async function removeFile(filePath: string): Promise<void> {
  if (!filePath) return;

  if (HAS_BLOB_TOKEN && filePath.startsWith("http")) {
    try {
      await del(filePath);
    } catch {
      // best-effort delete in production
    }
    return;
  }

  if (filePath.startsWith("/uploads/")) {
    try {
      await unlink(path.join(process.cwd(), "public", filePath));
    } catch {
      // file may already be gone
    }
  }
}
