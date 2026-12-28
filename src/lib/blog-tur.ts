/** Blogun ortak veri tipleri. Tarayıcı ve sunucu tarafında kullanılabilir. */
export type BlogDil = "tr" | "en";
export type YaziDurumu = "taslak" | "zamanli" | "yayinda";

export type YaziVerisi = {
  baslik: string;
  ozet: string;
  /** Soruyu tek başına yanıtlayan ilk paragraf. */
  kisaCevap: string;
  icerik: string;
  etiket: string;
  renk: string;
  seoBaslik: string;
  seoAciklama: string;
  /** Hedef anahtar kelime. Her yazının ayrı kelimesi olur. */
  anahtar: string;
  /** /klasör/gorsel.webp ya da https adresi. Boşsa başlıktan kapak üretilir. */
  kapak: string;
  kapakAlt: string;
  /** İlgili hizmet sayfaları (slug). */
  hizmetler: string[];
  /** Yazıda kullanılan dış kaynaklar. */
  kaynaklar: { ad: string; url: string }[];
  /** İçerik güncellendiğinde yazılır (YYYY-AA-GG). */
  guncelleme: string;
  /** Öteki dildeki yazının adresi (slug). */
  karsilik: string;
  /** Takvimdeki konunun kimliği. */
  konu: string;
};

export type BlogKaydi = YaziVerisi & {
  id: number;
  dil: BlogDil;
  slug: string;
  durum: YaziDurumu;
  yayin: string | null;
  kaynak: "panel" | "otomasyon";
  guncellendi: string;
};

export const BOS_YAZI: YaziVerisi = {
  baslik: "",
  ozet: "",
  kisaCevap: "",
  icerik: "",
  etiket: "Rehber",
  renk: "#6b5cf0",
  seoBaslik: "",
  seoAciklama: "",
  anahtar: "",
  kapak: "",
  kapakAlt: "",
  hizmetler: [],
  kaynaklar: [],
  guncelleme: "",
  karsilik: "",
  konu: "",
};

export const slugYap = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/, "");

/** İstanbul'da bugünün tarihi, YYYY-AA-GG. */
export const istanbulGunu = (t: Date = new Date()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Istanbul" }).format(t);
