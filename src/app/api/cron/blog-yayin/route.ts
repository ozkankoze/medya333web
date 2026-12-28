import { NextResponse } from "next/server";
import { zamaniGelenler } from "@/lib/blog-robot";
import { cronYetkili } from "@/lib/cron";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function GET(req: Request) {
  if (!cronYetkili(req)) return NextResponse.json({ hata: "Yetkisiz" }, { status: 401 });
  return NextResponse.json(await zamaniGelenler());
}
