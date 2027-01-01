import { ensureSchema, sql } from "@/lib/db";
import { onbellekli } from "@/lib/onbellek";
import { BOS_YAZI, type BlogDil, type BlogKaydi, type YaziDurumu, type YaziVerisi } from "@/lib/blog-tur";
import { TAKVIM, type Konu } from "@/lib/blog-takvim";

/**
 * BLOG VERİ TABANI
 *
 * src/content/blog içindeki .md yazılar yerinde durur; panelden ve
 * otomasyondan gelen yazılar bu tablolardadır. Aynı adresli kayıt varsa
 * veritabanındaki geçerlidir (bkz. blog.ts).
 */
let hazir: Promise<void> | null = null;

export function blogTablolari(): Promise<void> {
  if (!sql) return Promise.resolve();
  hazir ??= kur().catch((e) => {
    hazir = null; // geçici hata kalıcı olmasın
    throw e;
  });
  return hazir;
}

async function kur() {
  const s = sql!;
  await ensureSchema();
  await s`CREATE TABLE IF NOT EXISTS blog_yazilari (
    id SERIAL PRIMARY KEY,
    dil TEXT NOT NULL DEFAULT 'tr',
    slug TEXT NOT NULL,
    durum TEXT NOT NULL DEFAULT 'taslak',
    yayin TIMESTAMPTZ,
    kaynak TEXT NOT NULL DEFAULT 'panel',
    veri JSONB NOT NULL,
    olustu TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    guncellendi TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (dil, slug)
  )`;
  await s`CREATE TABLE IF NOT EXISTS blog_kategorileri (
    ad TEXT PRIMARY KEY,
    renk TEXT NOT NULL DEFAULT '#6b5cf0'
  )`;
  await s`CREATE TABLE IF NOT EXISTS blog_konulari (
    slug TEXT PRIMARY KEY,
    sira INT NOT NULL,
    durum TEXT NOT NULL DEFAULT 'bekliyor',
    aciklama TEXT NOT NULL DEFAULT '',
    veri JSONB NOT NULL
  )`;
  // Aynı gün ve dil için ikinci bir çalışma satırı açılamaz: çift yazının önündeki kilit.
  await s`CREATE TABLE IF NOT EXISTS blog_calismalari (
    gun DATE NOT NULL,
    dil TEXT NOT NULL,
    durum TEXT NOT NULL,
    deneme INT NOT NULL DEFAULT 1,
    basladi TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    bitti TIMESTAMPTZ,
    yazi_id INT,
    hata TEXT NOT NULL DEFAULT '',
    ara JSONB NOT NULL DEFAULT '{}'::jsonb,
    kayit JSONB NOT NULL DEFAULT '[]'::jsonb,
    PRIMARY KEY (gun, dil)
  )`;
  await s`CREATE TABLE IF NOT EXISTS blog_ayarlari (
    anahtar TEXT PRIMARY KEY,
    deger TEXT NOT NULL
  )`;
  const [k] = await s`SELECT COUNT(*)::int AS n FROM blog_konulari`;
  if (!k.n)
    for (const t of TAKVIM)
      await s`INSERT INTO blog_konulari (slug, sira, veri)
        VALUES (${t.slug}, ${t.sira}, ${JSON.stringify(t)}::jsonb) ON CONFLICT DO NOTHING`;
  const [c] = await s`SELECT COUNT(*)::int AS n FROM blog_kategorileri`;
  if (!c.n)
    for (const [ad, renk] of KATEGORILER)
      await s`INSERT INTO blog_kategorileri (ad, renk) VALUES (${ad}, ${renk}) ON CONFLICT DO NOTHING`;
}

const KATEGORILER = [
  ["Rehber", "#D4AF37"],
  ["Web Tasarım", "#6b5cf0"],
  ["E-Ticaret", "#1FB85C"],
  ["Grafik Tasarım", "#E0653A"],
  ["Video", "#D64577"],
  ["SEO", "#2F8FE0"],
  ["Sektör", "#22A6A6"],
  ["Yapay Zeka", "#9B5CF0"],
  ["Yazılım", "#5B8DEF"],
] as const;

type Satir = {
  id: number;
  dil: BlogDil;
  slug: string;
  durum: YaziDurumu;
  yayin: string | Date | null;
  kaynak: "panel" | "otomasyon";
  guncellendi: string | Date;
  veri: Partial<YaziVerisi>;
};

const iso = (t: string | Date | null) => (t ? new Date(t).toISOString() : null);

const kayit = (r: Satir): BlogKaydi => ({
  ...BOS_YAZI,
  ...r.veri,
  id: r.id,
  dil: r.dil,
  slug: r.slug,
  durum: r.durum,
  yayin: iso(r.yayin),
  kaynak: r.kaynak,
  guncellendi: iso(r.guncellendi)!,
});

export async function tumKayitlar(): Promise<BlogKaydi[]> {
  if (!sql) return [];
  await blogTablolari();
  return ((await sql`SELECT * FROM blog_yazilari ORDER BY COALESCE(yayin, guncellendi) DESC`) as Satir[]).map(kayit);
}

const yayinAdaylari = onbellekli("blog", async () => {
  await blogTablolari();
  return ((await sql!`SELECT * FROM blog_yazilari
    WHERE durum IN ('yayinda', 'zamanli') ORDER BY yayin DESC`) as Satir[]).map(kayit);
});

/**
 * Yayında olanlar ve yayın saati gelmiş zamanlanmış yazılar. Saat, önbellekten
 * sonra denetlenir: zamanlanmış yazı veritabanı yeniden okunmadan da yayına girer.
 */
export async function yayindakiKayitlar(): Promise<BlogKaydi[]> {
  if (!sql) return [];
  return (await yayinAdaylari()).filter(
    (k) => k.durum === "yayinda" || (k.yayin && Date.parse(k.yayin) <= Date.now())
  );
}

export async function kayitBul(id: number): Promise<BlogKaydi | null> {
  if (!sql || !Number.isInteger(id)) return null;
  await blogTablolari();
  const [r] = (await sql`SELECT * FROM blog_yazilari WHERE id = ${id}`) as Satir[];
  return r ? kayit(r) : null;
}

/** Adres doluysa null döner, var olan yazının üzerine yazmaz. */
export async function kayitEkle(y: {
  dil: BlogDil;
  slug: string;
  kaynak: "panel" | "otomasyon";
  veri: YaziVerisi;
}): Promise<number | null> {
  await blogTablolari();
  const [r] = await sql!`INSERT INTO blog_yazilari (dil, slug, kaynak, veri)
    VALUES (${y.dil}, ${y.slug}, ${y.kaynak}, ${JSON.stringify(y.veri)}::jsonb)
    ON CONFLICT (dil, slug) DO NOTHING RETURNING id`;
  return r ? (r.id as number) : null;
}

export async function durumYaz(id: number, durum: YaziDurumu, yayin: string | null) {
  await blogTablolari();
  await sql!`UPDATE blog_yazilari SET durum = ${durum}, yayin = ${yayin}::timestamptz, guncellendi = NOW()
    WHERE id = ${id}`;
}

export type Kategori = { ad: string; renk: string };
export async function kategoriler(): Promise<Kategori[]> {
  if (!sql) return KATEGORILER.map(([ad, renk]) => ({ ad, renk }));
  await blogTablolari();
  return (await sql`SELECT ad, renk FROM blog_kategorileri ORDER BY ad`) as Kategori[];
}

export type KonuDurumu = "bekliyor" | "uretildi" | "atlandi";
export type KonuKaydi = Konu & { durum: KonuDurumu; aciklama: string };
export async function konular(): Promise<KonuKaydi[]> {
  if (!sql) return TAKVIM.map((t) => ({ ...t, durum: "bekliyor", aciklama: "" }));
  await blogTablolari();
  const l = await sql`SELECT * FROM blog_konulari ORDER BY sira, slug`;
  return l.map((r) => ({
    ...(r.veri as Konu),
    slug: r.slug as string,
    sira: r.sira as number,
    durum: r.durum as KonuDurumu,
    aciklama: r.aciklama as string,
  }));
}

export async function konuDurumu(slug: string, durum: KonuDurumu, aciklama = "") {
  await blogTablolari();
  await sql!`UPDATE blog_konulari SET durum = ${durum}, aciklama = ${aciklama} WHERE slug = ${slug}`;
}

/** İkisi de ilk kurulumda KAPALIDIR; yalnızca panelden açılır. */
export type BlogAyari = { uretim: boolean; otoyayin: boolean };
export async function blogAyari(): Promise<BlogAyari> {
  if (!sql) return { uretim: false, otoyayin: false };
  await blogTablolari();
  const m = new Map(
    (await sql`SELECT anahtar, deger FROM blog_ayarlari`).map((r) => [r.anahtar, r.deger])
  );
  return { uretim: m.get("uretim") === "acik", otoyayin: m.get("otoyayin") === "acik" };
}

export async function ayarYaz(anahtar: keyof BlogAyari, acik: boolean) {
  await blogTablolari();
  const d = acik ? "acik" : "kapali";
  await sql!`INSERT INTO blog_ayarlari (anahtar, deger) VALUES (${anahtar}, ${d})
    ON CONFLICT (anahtar) DO UPDATE SET deger = EXCLUDED.deger`;
}
