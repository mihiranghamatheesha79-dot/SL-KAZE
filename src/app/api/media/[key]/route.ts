import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { media } from "@/db/schema";
import { readUpload } from "@/lib/storage";

export const dynamic = "force-dynamic";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
  ".txt": "text/plain; charset=utf-8",
};

function mimeFromKey(key: string) {
  const ext = key.slice(key.lastIndexOf(".")).toLowerCase();
  return MIME_BY_EXT[ext] ?? "application/octet-stream";
}

export async function GET(_request: NextRequest, context: { params: Promise<{ key: string }> }) {
  const { key: fileKey } = await context.params;
  if (!fileKey || fileKey.includes("..")) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const [row] = await db.select().from(media).where(eq(media.key, fileKey)).limit(1);
    const found = await readUpload(fileKey);
    if (!found) return new NextResponse("Not found", { status: 404 });

    return new NextResponse(new Uint8Array(found.buffer), {
      headers: {
        "Content-Type": row?.mime || found.mime || mimeFromKey(fileKey),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
