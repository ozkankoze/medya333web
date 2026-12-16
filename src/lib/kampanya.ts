/**
 * FUAR KAMPANYALARI — UTM'e göre kişiselleştirme.
 *
 * ?utm_campaign=<anahtar> ile gelen ziyaretçiye hero başlığı, açıklaması ve
 * ilgili sektör içeriği değişir. Bilinmeyen değerlerde genel içerik kalır.
 *
 * ⚠️ Medya333 hiçbir fuarın resmi iş ortağı/sponsoru DEĞİLDİR; metinler
 *    yalnızca "o sektöre özel çözüm" anlatır, resmi ortaklık iddia etmez.
 */

export type KampanyaIcerik = {
  /** Hero'daki etiket (fuar adı). */
  etiket: string;
  /** Hero başlığı. */
  baslik: string;
  /** Hero açıklaması (sektör odaklı). */
  aciklama: string;
};

export const KAMPANYALAR: Record<string, KampanyaIcerik> = {
  exposhipping2027: {
    etiket: "Exposhipping 2027",
    baslik: "Exposhipping 2027'ye dijital olarak hazır mısınız?",
    aciklama:
      "Denizcilik ve gemi ekipmanları sektörüne özel web sitesi, dijital ürün kataloğu ve online teklif çözümleri.",
  },
  eurasiarail2027: {
    etiket: "Eurasia Rail 2027",
    baslik: "Eurasia Rail 2027'ye dijital olarak hazır mısınız?",
    aciklama:
      "Raylı sistemler sektörüne özel web sitesi, dijital ürün kataloğu ve online teklif çözümleri.",
  },
  tubeandwire2027: {
    etiket: "Tube & Wire 2027",
    baslik: "Tube & Wire 2027'ye dijital olarak hazır mısınız?",
    aciklama:
      "Metal, boru ve endüstri ürünleri için özel web sitesi, dijital ürün kataloğu ve online teklif çözümleri.",
  },
  wineurasia2027: {
    etiket: "WIN EURASIA 2027",
    baslik: "WIN EURASIA 2027'ye dijital olarak hazır mısınız?",
    aciklama:
      "Endüstriyel otomasyon ve üretim sektörüne özel web sitesi, dijital ürün kataloğu ve online teklif çözümleri.",
  },
  automechanika2027: {
    etiket: "Automechanika İstanbul 2027",
    baslik: "Automechanika 2027'ye dijital olarak hazır mısınız?",
    aciklama:
      "Otomotiv ve yan sanayi sektörüne özel web sitesi, dijital ürün kataloğu ve online teklif çözümleri.",
  },
};

/** Adresten utm_campaign okuyup ilgili içeriği döndürür (yoksa null). */
export function kampanyaOku(): { anahtar: string; icerik: KampanyaIcerik } | null {
  if (typeof window === "undefined") return null;
  try {
    const c = (new URLSearchParams(window.location.search).get("utm_campaign") || "")
      .toLowerCase()
      .trim();
    const icerik = KAMPANYALAR[c];
    return icerik ? { anahtar: c, icerik } : null;
  } catch {
    return null;
  }
}
