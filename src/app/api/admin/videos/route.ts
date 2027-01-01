import { desc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { channelVideos } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { listChannelVideos } from "@/lib/games";

export const dynamic = "force-dynamic";

const VIDEO_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const videos = await listChannelVideos();
  return NextResponse.json({ videos });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const videoId = typeof body.videoId === "string" ? body.videoId.trim() : "";
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const position = Number(body.position);

    if (!VIDEO_ID_PATTERN.test(videoId)) {
      return NextResponse.json(
        { error: "Enter a valid 11 character YouTube video ID." },
        { status: 400 },
      );
    }
    if (!title) return NextResponse.json({ error: "Video title is required." }, { status: 400 });

    const [row] = await db
      .insert(channelVideos)
      .values({
        videoId,
        title: title.slice(0, 220),
        description: description.slice(0, 900),
        position: Number.isFinite(position) ? Math.round(position) : 0,
      })
      .onConflictDoNothing()
      .returning();

    if (!row) return NextResponse.json({ error: "That video is already added." }, { status: 409 });
    return NextResponse.json({ video: row });
  } catch {
    return NextResponse.json({ error: "Unable to add video." }, { status: 500 });
  }
}
