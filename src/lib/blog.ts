import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { yayindakiKayitlar } from "@/lib/blog-db";
import { kelimeSay, mdHtml } from "@/lib/blog-md";
import { istanbulGunu, type BlogDil, type BlogKaydi } from "@/lib/blog-tur";

/**
 * BLOG
 *
 * Yazılar iki yerden gelir:
 *  1. src/content/blog/ içindeki .md dosyaları (git'te durur, Türkçe)
 *  2. Panelden yazılan ya da otomasyonun hazırladığı yazılar (veritabanı)
 * Aynı adres ikisinde de varsa veritabanındaki geçerlidir.
 *
 * Dosya başı (frontmatter) şöyle:
 *
 *   ---
 *   baslik: Kurumsal web sitesi nasıl olmalı?
 *   seoBaslik: Kurumsal web sitesi nasıl olmalı?   (arama başlığı, 25–60 karakter)
 *   ozet: Tek cümlelik özet, listede görünür.
 *   seoAciklama: Arama sonucundaki açıklama, 110–160 karakter
 *   anahtar: kurumsal web sitesi nasıl olmalı
 *   hizmetler: kurumsal-web-tasarim, seo-hizmetleri
 *   tarih: 2026-10-12
 *   etiket: Rehber
 *   renk: "#1FB85C"              (isteğe bağlı, yazının vurgu rengi)
 *   guncelleme: 2026-11-02       (isteğe bağlı)
 *   kapak: /atolye/ornek.webp    (isteğe bağlı, yoksa başlıktan üretilir)
 *   kapakAlt: Görselde ne var
 *   ---
 *
 * Yazının içine kendi projelerimizden canlı bir örnek koymak için,
 * tek başına bir satıra şunu yaz:
 *
 *   ::proje:locksansafety::
 *
 * Anahtar, src/lib/projects.ts içindeki image_url değeridir.
 */
export type Yazi = {
  slug: string;
  dil: BlogDil;
  baslik: string;
  ozet: string;
  tarih: string;
  etiket: string;
  guncelleme?: string;
  /** Yazının vurgu rengi: liste ve başlık alanında kullanılır. */
  renk: string;
  /**
   * Yazının en başında duran, soruyu TEK BAŞINA yanıtlayan kısa paragraf.
   *
   * ⚠️ `ozet` ile aynı şey değildir: `ozet` listede ve arama sonucunda
   * görünen tanıtım cümlesi, bu ise sayfanın içinde duran cevaptır. Yapay
   * zeka asistanları ve Google'ın özet kutuları sayfanın tamamını değil,
   * soruyu doğrudan yanıtlayan kısa paragrafı alıntılıyor.
   */
  kisaCevap?: string;
  seoBaslik: string;
  seoAciklama: string;
  anahtar: string;
  kapak: string;
  kapakAlt: string;
  hizmetler: string[];
  kaynaklar: { ad: string; url: string }[];
  karsilik: string;
  icerik: string;
  html: string;
  dakika: number;
};

const VARSAYILAN_RENK = "#6b5cf0";
const KLASOR = path.join(process.cwd(), "src", "content", "blog");

/** Basit frontmatter ayrıştırıcı: `anahtar: değer` satırları. */
function ayristir(ham: string): { alanlar: Record<string, string>; govde: string } {
  const m = ham.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { alanlar: {}, govde: ham };

  const alanlar: Record<string, string> = {};
  for (const satir of m[1].split(/\r?\n/)) {
    const i = satir.indexOf(":");
    if (i === -1) continue;
    const anahtar = satir.slice(0, i).trim();
    let deger = satir.slice(i + 1).trim();
    if (
      (deger.startsWith('"') && deger.endsWith('"')) ||
      (deger.startsWith("'") && deger.endsWith("'"))
    ) {
      deger = deger.slice(1, -1);
    }
    if (anahtar) alanlar[anahtar] = deger;
  }
  return { alanlar, govde: m[2] };
}

/** Ortalama 200 kelime/dakika, en az 1. */
const okumaSuresi = (metin: string) => Math.max(1, Math.round(kelimeSay(metin) / 200));

function oku(dosya: string): Yazi | null {
  const { alanlar: a, govde } = ayristir(fs.readFileSync(path.join(KLASOR, dosya), "utf8"));
  if (!a.baslik) return null;
  return {
    slug: dosya.replace(/\.md$/, ""),
    dil: "tr",
    baslik: a.baslik,
    ozet: a.ozet ?? "",
    tarih: a.tarih ?? "",
    etiket: a.etiket ?? "Yazı",
    renk: a.renk || VARSAYILAN_RENK,
    ...(a.kisaCevap ? { kisaCevap: a.kisaCevap } : {}),
    ...(a.guncelleme ? { guncelleme: a.guncelleme } : {}),
    seoBaslik: a.seoBaslik || a.baslik,
    seoAciklama: a.seoAciklama || a.ozet || "",
    anahtar: a.anahtar ?? "",
    kapak: a.kapak ?? "",
    kapakAlt: a.kapakAlt ?? "",
    hizmetler: (a.hizmetler ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    kaynaklar: [],
    karsilik: "",
    icerik: govde,
    html: mdHtml(govde),
    dakika: okumaSuresi(govde),
  };
}

/** Yalnızca git'teki yazılar; dosyalar dağıtım boyunca değişmez. */
let dosyalar: Yazi[] | null = null;
export function mdYazilar(): Yazi[] {
  if (dosyalar && process.env.NODE_ENV === "production") return dosyalar;
  dosyalar = fs.existsSync(KLASOR)
    ? fs
        .readdirSync(KLASOR)
        .filter((d) => d.endsWith(".md"))
        .map(oku)
        .filter((y): y is Yazi => Boolean(y))
    : [];
  return dosyalar;
}

export function kayittanYazi(k: BlogKaydi): Yazi {
  return {
    slug: k.slug,
    dil: k.dil,
    baslik: k.baslik,
    ozet: k.ozet,
    tarih: istanbulGunu(k.yayin ? new Date(k.yayin) : new Date()),
    etiket: k.etiket || "Yazı",
    renk: k.renk || VARSAYILAN_RENK,
    ...(k.kisaCevap ? { kisaCevap: k.kisaCevap } : {}),
    ...(k.guncelleme ? { guncelleme: k.guncelleme } : {}),
    seoBaslik: k.seoBaslik || k.baslik,
    seoAciklama: k.seoAciklama || k.ozet,
    anahtar: k.anahtar,
    kapak: k.kapak,
    kapakAlt: k.kapakAlt,
    hizmetler: k.hizmetler,
    kaynaklar: k.kaynaklar,
    karsilik: k.karsilik,
    icerik: k.icerik,
    html: mdHtml(k.icerik),
    dakika: okumaSuresi(k.icerik),
  };
}

/** İstek başına bir kez okunur. */
const hepsi = cache(async (): Promise<Yazi[]> => {
  let db: Yazi[] = [];
  try {
    db = (await yayindakiKayitlar()).map(kayittanYazi);
  } catch (e) {
    // Derlemede git'teki yazılarla devam edilir. Yayındaki sitede ise hata
    // yukarı verilir: sayfa yenilenmez, son sağlam sürüm görünmeye devam
    // eder. Yutsaydık veritabanı kesintisinde yazılar 404 olurdu.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw e;
    console.error("Blog veritabanı okunamadı, git'teki yazılarla derleniyor:", e);
  }
  const var_ = new Set(db.map((y) => `${y.dil}/${y.slug}`));
  return [...db, ...mdYazilar().filter((y) => !var_.has(`${y.dil}/${y.slug}`))].sort((a, b) =>
    a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : a.slug.localeCompare(b.slug)
  );
});

/** Yayındaki yazılar, yeniden eskiye. */
export async function yazilar(dil: BlogDil = "tr"): Promise<Yazi[]> {
  return (await hepsi()).filter((y) => y.dil === dil);
}

export async function yaziBul(slug: string, dil: BlogDil = "tr"): Promise<Yazi | undefined> {
  return (await yazilar(dil)).find((y) => y.slug === slug);
}

/** Hizmet sayfası için: önce elle seçilenler, sonra o hizmete bağlanan yazılar. */
export async function ilgiliYazilar(hizmet: string, tercih: string[] = [], adet = 4) {
  const liste = await yazilar();
  const secili = tercih.map((s) => liste.find((y) => y.slug === s)).filter((y): y is Yazi => Boolean(y));
  const bagli = liste.filter((y) => y.hizmetler.includes(hizmet) && !secili.includes(y));
  return [...secili, ...bagli].slice(0, adet);
}

export const yaziYolu = (y: { dil: BlogDil; slug: string }) =>
  `${y.dil === "en" ? "/en" : ""}/blog/${y.slug}`;

/** Paylaşım görseli: seçilmiş kapak ya da başlıktan üretilen kapak. */
export const kapakYolu = (y: { dil: BlogDil; slug: string; kapak: string }) =>
  y.kapak || `/blog-kapak/${y.dil}/${y.slug}`;

/** "2026-10-12" -> "12 Ekim 2026" */
export function tarihYaz(iso: string, dil: BlogDil = "tr"): string {
  const [y, a, g] = (iso || "").split("-").map(Number);
  if (!y || !a || !g) return iso;
  return new Intl.DateTimeFormat(dil === "en" ? "en-GB" : "tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, a - 1, g)));
}
