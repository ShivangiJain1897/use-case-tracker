import { NextResponse } from "next/server";
import { storageMode } from "@/lib/storage/collection";

export const runtime = "nodejs";

/** GET /api/meta — mode + storage backend, for the shell and pages. */
export async function GET() {
  return NextResponse.json({
    mode: process.env.ANTHROPIC_API_KEY ? "live" : "demo",
    storage: storageMode(),
  });
}
