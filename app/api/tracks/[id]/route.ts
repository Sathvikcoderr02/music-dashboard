import { NextResponse } from "next/server";
import { getTrackById } from "../data";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, ctx: Params) {
  const { id } = await ctx.params;
  const track = getTrackById(id);
  if (!track) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ track });
}


