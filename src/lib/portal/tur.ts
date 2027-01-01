/** Portalın ortak türleri ve sabitleri. Sunucu ve istemci birlikte kullanır; burada gizli veri durmaz. */

export const GOREV_DURUMLARI = ["planlandi", "gelistiriliyor", "test", "onay", "tamamlandi"] as const;
export type GorevDurumu = (typeof GOREV_DURUMLARI)[number];
export const DURUM_ADI: Record<GorevDurumu, string> = {
  planlandi: "Planlandı",
  gelistiriliyor: "Geliştiriliyor",
  test: "Test ediliyor",
  onay: "Onay bekliyor",
  tamamlandi: "Tamamlandı",
};

export const KATEGORILER = {
  logo: "Logo tasarımları",
  karakter: "Karakter konseptleri",
  sehir: "Şehir konseptleri",
  oyun: "Oynanış konseptleri",
  ekran: "Oyun ekran görüntüleri",
  model: "3D model önizlemeleri",
  video: "Oynanış videoları",
  sunum: "PDF sunumları",
  test: "Test sürümü bağlantıları",
  teslim: "Teslim edilen dosyalar",
} as const;
export type Kategori = keyof typeof KATEGORILER;
/** Projede özel etiket yazılmadıysa konsept görsellerinde bu görünür. */
export const KONSEPT_ETIKETI = "Konsept Görseli";
/** Galeride görünenler; kalanlar Dosyalar bölümündedir. */
export const GALERI: Kategori[] = ["logo", "karakter", "sehir", "oyun", "ekran", "model", "video"];
export const DOSYALAR: Kategori[] = ["sunum", "test", "teslim"];

export const ONAY_DURUMU = {
  bekliyor: "Kararınız bekleniyor",
  revize: "Revize istendi",
  calisiliyor: "Revize hazırlanıyor",
  onaylandi: "Onaylandı",
  kapali: "Kapatıldı",
} as const;
export type OnayDurumu = keyof typeof ONAY_DURUMU;

export type Tema = { zemin: string; yuzey: string; murekkep: string; vurgu: string; ikincil: string };
export const TEMALAR: Record<string, Tema> = {
  Pastel: { zemin: "#eaf1fb", yuzey: "#ffffff", murekkep: "#2a2350", vurgu: "#e4567a", ikincil: "#bfe6d6" },
  Lacivert: { zemin: "#eef1f5", yuzey: "#ffffff", murekkep: "#14213a", vurgu: "#2c62d6", ikincil: "#cfdcf5" },
  Kırmızı: { zemin: "#f4f2f1", yuzey: "#ffffff", murekkep: "#201a1a", vurgu: "#c8322b", ikincil: "#f1d3cd" },
};
const HEX = /^#[0-9a-f]{6}$/i;
/** Renkler stil değişkenine yazıldığı için yalnızca #rrggbb kabul edilir. */
export function temaTemizle(t: Partial<Record<keyof Tema, unknown>> | null | undefined): Tema {
  const v = TEMALAR.Pastel;
  return Object.fromEntries(
    Object.entries(v).map(([k, d]) => {
      const x = t?.[k as keyof Tema];
      return [k, typeof x === "string" && HEX.test(x) ? x : d];
    })
  ) as Tema;
}

export const SEKMELER = [
  ["", "Genel Bakış"],
  ["takvim", "Geliştirme Takvimi"],
  ["gorevler", "Görevler"],
  ["raporlar", "Haftalık Raporlar"],
  ["galeri", "Görsel ve Video Galerisi"],
  ["dosyalar", "Dosyalar"],
  ["onaylar", "Onay ve Revizeler"],
  ["gecmis", "Güncelleme Geçmişi"],
] as const;

export type Gorev = { id: string; asamaId: string; ad: string; aciklama: string; durum: GorevDurumu; tamamlandi: string | null };
export type Asama = { id: string; ad: string; baslangic: string; bitis: string; tur: "hafta" | "teslim"; gorevler: Gorev[] };
export type Dosya = {
  id: string; ad: string; aciklama: string; kategori: Kategori; tur: "dosya" | "baglanti";
  mime: string; boyut: number; url: string; konsept: boolean; indirilebilir: boolean; raporId: string | null; tarih: string;
};
export type Rapor = {
  id: string; tarih: string; baslik: string; yayinda: boolean;
  yapilan: string; devam: string; hedef: string; onayNotu: string; ilerleme: number | null; dosyalar: Dosya[];
};
export type Yanit = { id: string; kimden: "musteri" | "ajans"; tur: "onay" | "revize" | "yorum"; metin: string; zaman: string };
export type Surum = { id: string; no: number; notu: string; zaman: string; karar: "onay" | "revize" | null; kararZamani: string | null; dosyalar: Dosya[]; yanitlar: Yanit[] };
export type Onay = { id: string; baslik: string; aciklama: string; durum: OnayDurumu; surumler: Surum[] };
export type Duyuru = { id: string; baslik: string; metin: string; zaman: string; tur: "guncelleme" | "rapor" | "karar" | "sunum" };

/** Tek ilerleme kuralı: tamamlanan görev / toplam görev. Zamanla ya da elle artmaz. */
export function ilerleme(durumlar: readonly string[]) {
  const toplam = durumlar.length;
  const biten = durumlar.filter((d) => d === "tamamlandi").length;
  // Aşağı yuvarlanır: tek görev bile kaldıysa 100 görünmez.
  return { toplam, biten, yuzde: toplam ? Math.floor((biten / toplam) * 100) : 0 };
}
