import { createHash, timingSafeEqual } from "crypto";

/** Vercel Cron isteği CRON_SECRET değerini Bearer olarak gönderir. Değer tanımlı değilse kapı kapalıdır. */
export function cronYetkili(req: Request): boolean {
  const gizli = process.env.CRON_SECRET;
  if (!gizli || gizli.length < 16) return false;
  const ozet = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(ozet(req.headers.get("authorization") ?? ""), ozet(`Bearer ${gizli}`));
}
