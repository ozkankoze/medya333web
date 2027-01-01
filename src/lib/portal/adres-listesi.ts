import { sql } from "@/lib/db";

/**
 * Hangi kök adreslerin portal olduğunu söyler; yalnızca adres, başka veri yok.
 * Erişim kararı burada verilmez (bkz. guvenlik.ts).
 *
 * Liste bir saat bellekte durur: uydurma adres deneyen botlar veritabanını
 * uyanık tutup Neon faturasını büyütmesin. Listede olmayan adresi gerçek bir
 * tarayıcı açıyorsa (`kisi`) 30 saniyede bir yeniden bakılır; yeni oluşturulan
 * portal böylece beklemeden açılır.
 */
const SURE = 3_600_000;
const KISI_SURESI = 30_000;
let liste: Set<string> | null = null;
let okundu = 0;

export async function portalAdresiVar(slug: string, kisi: boolean): Promise<boolean> {
  if (!sql) return false;
  const yas = Date.now() - okundu;
  if (!liste || yas > SURE || (kisi && !liste.has(slug) && yas > KISI_SURESI)) {
    try {
      const [t] = await sql`SELECT to_regclass('portal_projeleri') IS NOT NULL AS var`;
      liste = new Set(t.var ? (await sql`SELECT slug FROM portal_projeleri`).map((p) => p.slug as string) : []);
      okundu = Date.now();
    } catch {
      // Veritabanı yanıt vermezse site 404 döner; hata bir saat değil, 30 saniye geçerli kalır.
      liste ??= new Set();
      okundu = Date.now() - SURE + KISI_SURESI;
    }
  }
  return liste.has(slug);
}
