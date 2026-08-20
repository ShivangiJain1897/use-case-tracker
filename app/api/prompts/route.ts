import { NextResponse } from "next/server";
import { listPrompts } from "@/lib/capabilities/prompt-store";
import { EXTRA_PROMPT_META } from "@/lib/capabilities/prompts";
import { storageMode } from "@/lib/storage/collection";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/prompts — every editable agent prompt (effective + default). */
export async function GET() {
  const prompts = await listPrompts();
  return NextResponse.json({
    prompts: prompts.map((p) => {
      const extra = EXTRA_PROMPT_META[p.capabilityId];
      return {
        ...p,
        name: extra?.name ?? p.capabilityId,
        icon: extra?.icon ?? "✦",
        category: extra?.category ?? "",
      };
    }),
    mode: process.env.ANTHROPIC_API_KEY ? "live" : "demo",
    storage: storageMode(),
  });
}
