import { hizmetler } from "@/lib/hizmetler";
import { GRUPLAR, hizmetSayfalari } from "@/lib/hizmet-detay";

/**
 * BÜTÜN HİZMET SAYFALARININ TEK LİSTESİ
 *
 * Ana sayfadaki beş hizmet ile bağımsız hizmet sayfalarını birleştirir.
 * /hizmetler dizini, site haritası, panel ve kalite denetimi buradan okur.
 */
export type HizmetSatiri = {
  slug: string;
  ad: string;
  kisa: string;
  grup: string;
};

const YER: Record<string, string> = {
  web: GRUPLAR.web,
  yazilim: "Yazılım, uygulama ve oyun",
  mobil: "Yazılım, uygulama ve oyun",
  oyun: "Yazılım, uygulama ve oyun",
  film: GRUPLAR.video,
};

export const tumHizmetler: HizmetSatiri[] = [
  ...hizmetler.map((h) => ({
    slug: h.slug,
    ad: h.ad.tr,
    kisa: h.kapsam.tr[0],
    grup: YER[h.kod],
  })),
  ...hizmetSayfalari.map((s) => ({
    slug: s.slug,
    ad: s.ad,
    kisa: s.kisa,
    grup: GRUPLAR[s.grup],
  })),
];

export const hizmetGruplari = [...new Set(tumHizmetler.map((h) => h.grup))].map((ad) => ({
  ad,
  hizmetler: tumHizmetler.filter((h) => h.grup === ad),
}));

export const hizmetYoluSlug = (slug: string) => `/hizmetler/${slug}`;
