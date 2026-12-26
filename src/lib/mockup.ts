/**
 * Vitrindeki dizüstü ve telefon görselleri.
 *
 * public/mockup/<anahtar>-d.webp  → sitenin masaüstü hali (560 px geniş)
 * public/mockup/<anahtar>-m.webp  → sitenin mobil hali (300 px geniş)
 *
 * Görseller sayfanın tamamını kapsar ve çerçeve içinde yavaşça kaydırılır,
 * bu yüzden en-boy oranını bilmemiz gerekiyor (yükseklik / genişlik).
 *
 * Yeni referans eklerken: iki görseli public/mockup/ içine koy, oranları
 * buraya yaz. Oran yoksa görsel yine görünür, sadece kayma hızı varsayılana
 * düşer.
 */

type Oran = { d: number; m: number };

const ORAN: Record<string, Oran> = {
  locksansafety: { d: 3.611, m: 6.153 },
  lockoutturkey: { d: 3.611, m: 6.153 },
  otocentermarket: { d: 2.927, m: 6.153 },
  nextstop: { d: 1.813, m: 6.153 },
  sofilx: { d: 3.611, m: 6.153 },
  sofilxloto: { d: 3.611, m: 6.153 },
  derengigi: { d: 3.611, m: 6.153 },
  erenmobilya: { d: 3.611, m: 6.153 },
  kkdmarkt: { d: 2.7, m: 6.153 },
  ekedurunleri: { d: 3.611, m: 6.153 },
  nextopluluk: { d: 2.2, m: 6.153 },
  beyperde: { d: 5.959, m: 6.537 },
  salonkolay: { d: 3.354, m: 6.5 },
  nexdoviz: { d: 1.262, m: 6.153 },
  // "Bir dilimin anatomisi" bölümü kaydırdıkça kuruluyor: yufka uçuşuyor,
  // fıstık dökülüyor, şerbet iniyor. O kareler de görselin içinde.
  gaziefendibaklava: { d: 6.188, m: 12.983 },
  koseisguvenligi: { d: 3.301, m: 7.692 },
  maisonazelia: { d: 5.07, m: 20.38 },
  sunpide: { d: 5.666, m: 13.333 },
  ismailin: { d: 0.632, m: 4.123 },
  // Telefonda sitenin mobil hali değil, uygulamanın kendi ekranları dönüyor.
  stoicum: { d: 7.5, m: 9.817 },
};

const VARSAYILAN: Oran = { d: 2.6, m: 6.0 };

export function mockupSrc(anahtar: string) {
  const a = (anahtar || "").trim();
  return {
    masa: `/mockup/${a}-d.webp`,
    mobil: `/mockup/${a}-m.webp`,
  };
}

/**
 * Hizmet duvarında akan küçük siteler. Orada görsel ~270 px geniş durduğu
 * için 380 px'lik kopyası (<anahtar>-k.webp) da verilir.
 */
export const DUVAR_SIZES = "(min-width: 900px) 20vw, 36vw";
export function duvarGorseli(anahtar: string) {
  return {
    src: `/mockup/${anahtar}-d.webp`,
    srcSet: `/mockup/${anahtar}-k.webp 380w, /mockup/${anahtar}-d.webp 560w`,
    width: 560,
    height: Math.round(560 * mockupOran(anahtar).d),
  };
}

export function mockupOran(anahtar: string): Oran {
  return ORAN[(anahtar || "").trim()] ?? VARSAYILAN;
}

/** Sabit hızda kaydırmak için süre (sn). */
export function kaymaSuresi(
  gorselYukseklik: number,
  pencereYukseklik: number,
  temel = 6
): number {
  const yol = Math.max(0, gorselYukseklik - pencereYukseklik);
  return Math.min(52, Math.max(16, (yol / 100) * 1.1 + temel));
}
