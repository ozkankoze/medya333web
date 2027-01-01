import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { sektorler } from "@/lib/sektor";
import { yazilar, yaziYolu } from "@/lib/blog";
import { hizmetSayfalari } from "@/lib/hizmet-detay";
import { getAtolye } from "@/lib/atolye";
import { atolyeDilleri } from "@/lib/atolye-dil";
import { hizmetler } from "@/lib/hizmetler";
import { ucYol } from "@/lib/studyo-dil";

export const revalidate = 3600;

/**
 * Sabit sayfaların içeriğinin en son değiştiği gün. Bir sayfanın metni
 * değişince buradaki tarih güncellenir.
 *
 * ⚠️ Eskiden her sayfaya "şimdi" yazılıyordu. Google, her okumada değişen bir
 *    lastmod değerine güvenmeyi bırakır; doğru tarih ya da hiç tarih gerekir.
 */
const tarih = (g: string) => (/^\d{4}-\d{2}-\d{2}$/.test(g) ? new Date(g) : undefined);
const STUDYO_TARIHI = new Date("2026-12-27");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = STUDYO_TARIHI;
  const [blog, blogEn] = await Promise.all([yazilar("tr"), yazilar("en")]);
  const atolye = await getAtolye();

  return [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    // Yabancı dil sayfaları
    ...["en", "bs"].map((k) => ({
      url: `${site.url}/${k}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      // ⚠️ VARLIK SAYFASI: "Medya 333 kimdir" sorusunun tek adresi.
      url: `${site.url}/hakkimizda`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      // Fuar katılımcılarına özel landing — outreach kampanyalarının hedefi.
      url: `${site.url}/fuar-cozumleri`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    // Tek ihtiyacı anlatan hizmet sayfaları (yalnızca Türkçe)
    ...hizmetSayfalari.map((h) => ({
      url: `${site.url}/hizmetler/${h.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Stüdyo sayfaları, üç dilde
    ...[
      "/hizmetler",
      ...hizmetler.map((h) => `/hizmetler/${h.slug}`),
      "/projeler",
      "/originals",
    ].flatMap((s) => {
      const diller = ucYol(s);
      return Object.values(diller).map((yol) => ({
        url: `${site.url}${yol}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(diller).map(([k, y]) => [k, `${site.url}${y}`])
          ),
        },
      }));
    }),
    // Açık Atölye: liste ve proje sayfaları, üç dilde
    ...["", ...atolye.map((p) => p.slug)].flatMap((slug) => {
      const diller = atolyeDilleri(slug);
      return Object.values(diller).map((yol) => ({
        url: `${site.url}${yol}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: slug ? 0.7 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(diller).map(([k, y]) => [k, `${site.url}${y}`])
          ),
        },
      }));
    }),
    // Sektöre özel landing sayfaları — outreach bu adreslere gider.
    ...sektorler.map((s) => ({
      url: `${site.url}/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...[
      { liste: blog, yol: "/blog" },
      { liste: blogEn, yol: "/en/blog" },
    ].flatMap(({ liste, yol }) =>
      liste.length
        ? [
            {
              url: `${site.url}${yol}`,
              lastModified: tarih(liste[0].guncelleme || liste[0].tarih),
              changeFrequency: "daily" as const,
              priority: 0.8,
            },
            ...liste.map((y) => ({
              url: `${site.url}${yaziYolu(y)}`,
              lastModified: tarih(y.guncelleme || y.tarih),
              changeFrequency: "yearly" as const,
              priority: 0.7,
              images: y.kapak ? [y.kapak.startsWith("/") ? `${site.url}${y.kapak}` : y.kapak] : undefined,
            })),
          ]
        : []
    ),
    {
      // Uçan Lülülü oyununun gizlilik politikası. App Store bu adresi
      // istiyor; arama sonuçlarında öne çıkmasına gerek yok.
      url: `${site.url}/lululu`,
      lastModified: new Date("2026-11-11"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];
}
