import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { sektorler } from "@/lib/sektor";
import { yazilar } from "@/lib/blog";
import { getAtolye } from "@/lib/atolye";
import { atolyeDilleri } from "@/lib/atolye-dil";
import { hizmetler } from "@/lib/hizmetler";
import { ucYol } from "@/lib/studyo-dil";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const blog = yazilar();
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
    ...(blog.length
      ? [
          {
            url: `${site.url}/blog`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    ...blog.map((y) => ({
      url: `${site.url}/blog/${y.slug}`,
      lastModified: new Date(y.guncelleme || y.tarih || now),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      // Uçan Lülülü oyununun gizlilik politikası. App Store bu adresi
      // istiyor; arama sonuçlarında öne çıkmasına gerek yok.
      url: `${site.url}/lululu`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];
}
