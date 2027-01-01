import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { messages } from "@/db/schema";

export const dynamic = "force-dynamic";

const MAX_LENGTH = 2000;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const website = typeof body.website === "string" ? body.website : "";

    // Honeypot: bots fill the hidden `website` field.
    if (website) return NextResponse.json({ ok: true });

    if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json({ error: "Message must be at least 10 characters." }, { status: 400 });
    }
    if (message.length > MAX_LENGTH) {
      return NextResponse.json({ error: "Message is too long." }, { status: 400 });
    }

    await db.insert(messages).values({
      name: name.slice(0, 120),
      email: email.slice(0, 180),
      message: message.slice(0, MAX_LENGTH),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
