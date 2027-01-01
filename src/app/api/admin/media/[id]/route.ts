import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { media } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { deleteUpload } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number((await context.params).id);
  if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const [row] = await db.select().from(media).where(eq(media.id, id)).limit(1);
  if (!row) return NextResponse.json({ error: "File not found" }, { status: 404 });

  await deleteUpload(row.key);
  await db.delete(media).where(eq(media.id, id));
  return NextResponse.json({ ok: true });
}
