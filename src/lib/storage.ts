import { mkdir, readFile, unlink, writeFile } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

/**
 * Storage adapter.
 *
 * Production mode: uploads go to Supabase Storage (service role key stays on the
 * server, never shipped to the browser). The public bucket is created on first use.
 * Local development fallback: files are written to `data/uploads` and streamed
 * through `/api/media/[...key]`.
 */
const SUPABASE_URL = process.env.SUPABASE_URL?.replace(/\/$/, "");
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET = process.env.SUPABASE_BUCKET || "slkaze-media";

export const storageMode = SUPABASE_URL && SUPABASE_SERVICE_KEY ? "supabase" : "local";

const LOCAL_DIR = path.join(process.cwd(), "data", "uploads");

function safeKey(key: string) {
  if (!key || key.includes("..") || key.includes("/") || !/^[a-zA-Z0-9._-]+$/.test(key)) {
    throw new Error("Invalid storage key");
  }
  return key;
}

function publicUrl(key: string) {
  if (storageMode === "supabase" && SUPABASE_URL) {
    return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${key}`;
  }
  return `/api/media/${key}`;
}

async function ensureBucket() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) return;
  await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
      apikey: SUPABASE_SERVICE_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }),
    cache: "no-store",
  });
}

export async function saveUpload(key: string, buffer: Buffer, mime: string) {
  safeKey(key);
  if (storageMode === "supabase" && SUPABASE_URL && SUPABASE_SERVICE_KEY) {
    await ensureBucket();
    const response = await fetch(
      `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
          apikey: SUPABASE_SERVICE_KEY,
          "Content-Type": mime,
          "x-upsert": "true",
        },
        body: new Uint8Array(buffer),
        cache: "no-store",
      },
    );
    if (!response.ok) {
      throw new Error(`Supabase upload failed (${response.status})`);
    }
  } else {
    if (!existsSync(LOCAL_DIR)) await mkdir(LOCAL_DIR, { recursive: true });
    await writeFile(path.join(LOCAL_DIR, key), buffer);
  }
  return publicUrl(key);
}

export async function readUpload(key: string) {
  safeKey(key);
  if (storageMode === "supabase" && SUPABASE_URL && SUPABASE_SERVICE_KEY) {
    const response = await fetch(
      `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${encodeURIComponent(key)}`,
      {
        headers: {
          Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
          apikey: SUPABASE_SERVICE_KEY,
        },
        cache: "no-store",
      },
    );
    if (!response.ok) return null;
    return { buffer: Buffer.from(await response.arrayBuffer()), mime: response.headers.get("content-type") || "application/octet-stream" };
  }
  try {
    const buffer = await readFile(path.join(LOCAL_DIR, key));
    return { buffer, mime: "application/octet-stream" };
  } catch {
    return null;
  }
}

export async function deleteUpload(key: string) {
  if (!key) return;
  safeKey(key);
  if (storageMode === "supabase" && SUPABASE_URL && SUPABASE_SERVICE_KEY) {
    await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${SUPABASE_SERVICE_KEY}`,
        apikey: SUPABASE_SERVICE_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prefixes: [key] }),
      cache: "no-store",
    });
    return;
  }
  try {
    await unlink(path.join(LOCAL_DIR, key));
  } catch {
    /* already gone */
  }
}

export function makeStorageKey(originalName: string, prefix: string) {
  const ext = path.extname(originalName).toLowerCase().replace(/[^.a-z0-9]/g, "") || ".bin";
  const stamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${stamp}-${random}${ext}`;
}
