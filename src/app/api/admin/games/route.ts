import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createGame } from "@/lib/games";
import { parseGamePayload } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const payload = parseGamePayload(await request.json());
    const game = await createGame(payload);
    return NextResponse.json({ game });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create game";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
