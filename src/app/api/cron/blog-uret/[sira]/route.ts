import { NextResponse } from "next/server";
import { gunlukUretim } from "@/lib/blog-robot";
import { cronYetkili } from "@/lib/cron";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/** Günde üç kez çağrılır; iş ilkinde biterse ötekiler hiçbir şey yapmaz. */
export async function GET(req: Request) {
  if (!cronYetkili(req)) return NextResponse.json({ hata: "Yetkisiz" }, { status: 401 });
  const s = await gunlukUretim();
  return NextResponse.json(s, { status: s.durum === "hata" ? 500 : 200 });
}
