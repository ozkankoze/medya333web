import { sql, ensureSchema } from "./db";
import { derlemedeYut, onbellekli } from "./onbellek";
import { anahtarla, GIZLI, seedProjects, type Project } from "./projects";

/**
 * REFERANSLAR — VERİTABANI
 *
 * ⚠️ `projects.ts` tarayıcıda çalışan bileşenlerde de kullanılır; veritabanı
 *    kodu bu yüzden ayrı dosyadadır.
 */

/** Yalnızca ham satırlar saklanır; koddaki referanslar her okumada eklenir. */
const yayindakiSatirlar = onbellekli("projects", async () => {
  await ensureSchema();
  return (await sql!`SELECT * FROM projects WHERE published = TRUE ORDER BY sort_order ASC, id ASC`) as Project[];
});

/** Sitede görünen referanslar. Panel bunu değil, tabloyu doğrudan okur. */
export async function getProjects(): Promise<Project[]> {
  const koddaki = seedProjects.filter((p) => p.published);
  if (!sql) return koddaki;
  let rows: Project[] = [];
  try {
    rows = await yayindakiSatirlar();
  } catch (e) {
    derlemedeYut(e, "getProjects başarısız, seed verisine düşüldü:");
  }
  if (!rows.length) return koddaki;

  // Veritabanı asıl kaynak. Ama koda yeni bir referans eklendiğinde
  // panele girilmeden de görünsün diye, veritabanında karşılığı
  // olmayan seed kayıtlarını listeye ekliyoruz (adrese göre eşleştirme).
  // Not: buradan gelen bir referansı panelden silersen koddan da
  // silmen gerekir, yoksa tekrar görünür.
  const dbRows = rows.filter((r) => !GIZLI.has(anahtarla(r.url)));
  const mevcut = new Set(dbRows.map((r) => anahtarla(r.url)));
  const eksik = koddaki.filter((p) => !mevcut.has(anahtarla(p.url)));

  return [...dbRows, ...eksik].sort(
    (a, b) => a.sort_order - b.sort_order || a.id - b.id
  );
}

/**
 * Veritabanı boşsa koddaki referansları aktarır.
 * Böylece DATABASE_URL ilk bağlandığında liste bir anda boşalmaz.
 * Döndürdüğü sayı: kaç referans yazıldı (zaten doluysa 0).
 */
export async function tohumlaEgerBosse(): Promise<number> {
  if (!sql) return 0;
  await ensureSchema();
  const rows = await sql`SELECT COUNT(*)::int AS c FROM projects`;
  if ((rows[0]?.c ?? 0) > 0) return 0;
  for (const p of seedProjects) {
    await sql`
      INSERT INTO projects (title,url,category,description,image_url,tags,metrics,accent,sort_order,published)
      VALUES (${p.title},${p.url},${p.category},${p.description},
              ${p.image_url},${p.tags},${p.metrics},${p.accent},${p.sort_order},${p.published})
    `;
  }
  return seedProjects.length;
}
