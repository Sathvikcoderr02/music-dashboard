import { NextResponse } from "next/server";
import { createTrack, listTracks } from "./data";

export async function GET() {
  return NextResponse.json({ tracks: listTracks() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, artist, genre, releaseDate, status } = body ?? {};
    if (!title || !artist || !genre || !releaseDate) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const newTrack = createTrack({ title, artist, genre, releaseDate, status });
    return NextResponse.json({ track: newTrack }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}


