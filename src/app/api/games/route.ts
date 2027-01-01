import { NextRequest, NextResponse } from "next/server";
import { listGames } from "@/lib/games";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limitParam = Number(searchParams.get("limit"));
    const games = await listGames({
      q: searchParams.get("q") ?? undefined,
      category: searchParams.get("category") ?? undefined,
      limit: Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 60) : 60,
    });
    return NextResponse.json({ games, count: games.length });
  } catch {
    return NextResponse.json({ error: "Unable to load games right now." }, { status: 500 });
  }
}
