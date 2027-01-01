import { desc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { media } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { makeStorageKey, saveUpload, storageMode } from "@/lib/storage";

export const dynamic = "force-dynamic";

const MAX_SIZE = 30 * 1024 * 1024;
const ALLOWED = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "video/mp4",
  "application/zip",
  "application/pdf",
  "text/plain",
];

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await db.select().from(media).orderBy(desc(media.createdAt)).limit(100);
  return NextResponse.json({ media: rows, storageMode });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const form = await request.formData();
    const file = form.get("file");
    const kind = typeof form.get("kind") === "string" ? String(form.get("kind")) : "image";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file was uploaded." }, { status: 400 });
    }
    if (file.size === 0) return NextResponse.json({ error: "File is empty." }, { status: 400 });
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "File is larger than 30 MB." }, { status: 400 });
    }

    const mime = file.type || "application/octet-stream";
    if (!ALLOWED.includes(mime)) {
      return NextResponse.json({ error: `Unsupported file type: ${mime}` }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const key = makeStorageKey(file.name, kind === "video" ? "vid" : "img");
    const url = await saveUpload(key, buffer, mime);

    const [row] = await db
      .insert(media)
      .values({
        name: file.name.slice(0, 180),
        key,
        url,
        mime,
        size: buffer.byteLength,
        kind,
      })
      .returning();

    return NextResponse.json({ media: row, storageMode });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
