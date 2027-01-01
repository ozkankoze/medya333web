import { sql } from "@/lib/db";
import type { DilKodu } from "@/lib/diller";
import { atolyeProjeleri } from "@/lib/atolye-veri";
import { derlemedeYut, onbellekli } from "@/lib/onbellek";

/**
 * AÇIK ATÖLYE — VERİ KATMANI
 *
 * Projelerin asıl metni `atolye-veri.ts` içinde durur. Panelden
 * (/panel/atolye) yapılan her değişiklik veritabanındaki `atolye` tablosuna
 * yazılır ve koddaki kaydın ÜSTÜNE geçer; eşleştirme `slug` ile yapılır.
 *
 * Veritabanı yoksa ya da cevap vermezse sayfalar koddaki haliyle çalışır.
 */

export type Metin = Record<DilKodu, string>;

export type ProjeTuru = "web" | "yazilim" | "mobil" | "oyun" | "film" | "grafik";

/**
 * Kartın kapladığı alan. `film` yan yana üç perde gösterir; `butun` 4:3
 * kapağı hiç kırpmaz, künyeyi yanına alır (cephe ve baskı tasarımları).
 */
export type KartBoyu = "tam" | "yatay" | "dikey" | "film" | "butun";

export type Medya = {
  /**
   * ekran   → tarayıcı penceresi içinde site görüntüsü
   * genis   → ekranı boydan boya kaplayan kare
   * telefon → uygulama ekranı (yan yana gelenler aynı sıraya dizilir)
   * dongu   → sessiz, kendiliğinden dönen kısa video
   * film    → sesli tanıtım filmi, tıklanınca açılır
   * galeri  → kırpılmadan dizilen, tıklanınca büyüyen görsel
   */
  tur: "ekran" | "genis" | "telefon" | "dongu" | "film" | "galeri";
  src: string;
  /** Videolarda ilk yüklenmeden önce görünen kare. */
  poster?: string;
  aciklama: Metin;
  /** Ekran okuyucu ve arama için ayrıntılı metin. Boşsa açıklama kullanılır. */
  alt?: Metin;
};

/** Detay sayfasında "ad: değer" olarak duran bilgi. */
export type Bilgi = { ad: Metin; deger: Metin };

/** Gelişim günlüğündeki tek kayıt. Tarih YYYY-AA-GG biçimindedir. */
export type GunlukNotu = {
  tarih: string;
  metin: Metin;
  /** Paylaşılmasına izin verilen ekran görüntüsü (isteğe bağlı). */
  gorsel?: string;
  gorselAciklama?: Metin;
};

/**
 * Gelişim günlüğü. Boş bırakılan alan sayfada hiç görünmez; bilinmeyen
 * bir şeyi doldurmak yerine boş bırakın.
 */
export type Gunluk = {
  son: Metin;
  asama: Metin;
  hedef: Metin;
  notlar: GunlukNotu[];
};

export type AtolyeProje = {
  slug: string;
  ad: string;
  tur: ProjeTuru;
  /** original → Medya333'ün kendi ürünü, musteri → müşteri işi. */
  kategori: "original" | "musteri";
  durum: "devam" | "tamam";
  /** 0–100. Tamamlanan işlerde gösterilmez. */
  ilerleme: number;
  hizmet: Metin;
  /** Tek cümle: kartta, detay başında ve arama sonucunda görünür. */
  ozet: Metin;
  /** Detay sayfası metni. Paragraflar boş satırla ayrılır. */
  metin: Metin;
  /** Kartta görünen kapak. */
  kapak: string;
  /** Kapağın henüz bitmemiş hali. Boşsa kapak karartılarak gösterilir. */
  taslak: string;
  /** Detay sayfasının geniş açılış karesi. Boşsa kapak kullanılır. */
  sahne: string;
  sahneTaslak: string;
  /** Kartta sessiz dönen önizleme (isteğe bağlı). */
  onizleme: string;
  /** Kapak ürün ekranı değil, proje için hazırlanan bir sahneyse true. */
  kapakSahne: boolean;
  /** Açılış karesinin altındaki özel not (kaynak, lisans). İsteğe bağlı. */
  gorselNotu?: Metin;
  /** Kartın altında duran kısa kaynak etiketi: örnek veri, lisanslı görsel gibi. */
  kapakEtiketi?: Metin;
  /** "Tamamlandı" yerine yazılacak durum, örn. "Tasarım teslim edildi". */
  durumMetni?: Metin;
  /** Hizmet ve durumun yanında duran ek bilgiler: sektör, yıl gibi. */
  kunye?: Bilgi[];
  /** Proje kapsamı: tasarlanan alanlar ve ölçüleri. */
  kapsam?: Bilgi[];
  /** Müşterinin ihtiyacı, uyguladığımız çözüm ve teslim edilenler (satır satır). */
  ihtiyac?: Metin;
  cozum?: Metin;
  teslim?: Metin;
  /** İlgili hizmet sayfalarının adresleri (/hizmetler/<slug>). Türkçe sayfada görünür. */
  hizmetler?: string[];
  /** Arama sonucu ve paylaşım için özel başlık, açıklama ve 1200×630 görsel. */
  seo?: { baslik: Metin; aciklama: Metin; gorsel: string };
  gunluk?: Gunluk;
  /** Kırpılınca görselin neresi kalsın, örn. "70% 50%". */
  odak: string;
  renk: string;
  boy: KartBoyu;
  medya: Medya[];
  baglantilar: { ad: string; url: string }[];
  sira: number;
  /** Ana sayfada görselli olarak dursun mu? */
  vitrin: boolean;
  yayinda: boolean;
};

let hazir: Promise<unknown> | null = null;

/** Tabloyu ilk kullanımda oluşturur; elle kurulum gerekmez. */
export function atolyeTablosu() {
  if (!sql) return Promise.resolve();
  hazir ??= sql`
    CREATE TABLE IF NOT EXISTS atolye (
      slug        TEXT PRIMARY KEY,
      veri        JSONB NOT NULL,
      guncellendi TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `.catch((e: unknown) => {
    hazir = null;
    throw e;
  });
  return hazir;
}

/** Sıra: devam edenler önce, sonra `sira` alanı. */
function sirala(a: AtolyeProje, b: AtolyeProje) {
  if (a.durum !== b.durum) return a.durum === "devam" ? -1 : 1;
  return a.sira - b.sira || a.ad.localeCompare(b.ad, "tr");
}

type Satir = { slug: string; veri: Partial<AtolyeProje> };

async function satirlariOku(): Promise<Satir[]> {
  if (!sql) return [];
  await atolyeTablosu();
  return (await sql`SELECT slug, veri FROM atolye`) as Satir[];
}

/** Panel için: gizliler dahil hepsi, kaydın nereden geldiği bilgisiyle. */
export async function tumAtolye() {
  try {
    return birlestir(await satirlariOku());
  } catch (e) {
    console.error("atolye okunamadı, koddaki veriye düşüldü:", e);
    return birlestir([]);
  }
}

function birlestir(satirlar: Satir[]): (AtolyeProje & { kaynak: "kod" | "panel" | "degismis" })[] {
  const kod = new Map(atolyeProjeleri.map((p) => [p.slug, p]));
  const panel = new Map(satirlar.map((s) => [s.slug, s.veri]));

  const liste = atolyeProjeleri.map((p) => {
    const v = panel.get(p.slug);
    return v
      ? { ...p, ...v, slug: p.slug, kaynak: "degismis" as const }
      : { ...p, kaynak: "kod" as const };
  });
  const eklenen = satirlar
    .filter((s) => !kod.has(s.slug))
    .map((s) => ({ ...BOS_PROJE, ...s.veri, slug: s.slug, kaynak: "panel" as const }));

  return [...liste, ...eklenen].sort(sirala);
}

const sakliSatirlar = onbellekli("atolye", satirlariOku);

/** Sitede görünen projeler. */
export async function getAtolye(): Promise<AtolyeProje[]> {
  let satirlar: Satir[] = [];
  try {
    if (sql) satirlar = await sakliSatirlar();
  } catch (e) {
    derlemedeYut(e, "atolye okunamadı, koddaki veriye düşüldü:");
  }
  return birlestir(satirlar).filter((p) => p.yayinda);
}

export const BOS_METIN: Metin = { tr: "", en: "", bs: "" };

export const BOS_GUNLUK: Gunluk = {
  son: BOS_METIN,
  asama: BOS_METIN,
  hedef: BOS_METIN,
  notlar: [],
};

export const BOS_PROJE: AtolyeProje = {
  slug: "",
  ad: "",
  tur: "web",
  kategori: "musteri",
  durum: "devam",
  ilerleme: 0,
  hizmet: BOS_METIN,
  ozet: BOS_METIN,
  metin: BOS_METIN,
  kapak: "",
  taslak: "",
  sahne: "",
  sahneTaslak: "",
  onizleme: "",
  kapakSahne: false,
  odak: "50% 50%",
  renk: "#6B5CF0",
  boy: "yatay",
  medya: [],
  baglantilar: [],
  sira: 99,
  vitrin: false,
  yayinda: false,
};
