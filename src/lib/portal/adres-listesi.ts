import { sql } from "@/lib/db";

/**
 * Hangi kök adreslerin portal olduğunu söyler; yalnızca adres, başka veri yok.
 * Sonuç kısa süre bellekte durur ki rastgele 404 istekleri veritabanını
 * yormasın. Erişim kararı burada verilmez (bkz. guvenlik.ts).
 */
const SURE = 30_000;
let liste: Set<string> | null = null;
let okundu = 0;

export async function portalAdresiVar(slug: string): Promise<boolean> {
  if (!sql) return false;
  if (!liste || Date.now() - okundu > SURE) {
    try {
      const [t] = await sql`SELECT to_regclass('portal_projeleri') IS NOT NULL AS var`;
      liste = new Set(t.var ? (await sql`SELECT slug FROM portal_projeleri`).map((p) => p.slug as string) : []);
    } catch {
      liste ??= new Set(); // veritabanı yanıt vermezse site eskisi gibi 404 döner
    }
    okundu = Date.now();
  }
  return liste.has(slug);
}
