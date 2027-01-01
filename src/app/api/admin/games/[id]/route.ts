import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteGame, updateGame } from "@/lib/games";
import { parseGamePayload } from "@/lib/validate";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

function toId(raw: string) {
  const id = Number(raw);
  return Number.isFinite(id) && id > 0 ? id : null;
}

export async function PATCH(request: NextRequest, context: Context) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = toId((await context.params).id);
  if (!id) return NextResponse.json({ error: "Invalid game id" }, { status: 400 });

  try {
    const payload = parseGamePayload(await request.json());
    const game = await updateGame(id, payload);
    if (!game) return NextResponse.json({ error: "Game not found" }, { status: 404 });
    return NextResponse.json({ game });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to update game";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, context: Context) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = toId((await context.params).id);
  if (!id) return NextResponse.json({ error: "Invalid game id" }, { status: 400 });

  await deleteGame(id);
  return NextResponse.json({ ok: true });
}
