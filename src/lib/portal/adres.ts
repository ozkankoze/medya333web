/**
 * Portal adresleri sitenin kökünde durur (/proje-adi). Aşağıdaki adresler
 * siteye aittir, hiçbir projeye verilemez. src/proxy.ts'deki desen bu listeyle
 * aynı olmalıdır; scripts/portal-test.mjs ikisini karşılaştırır.
 */
import { sektorler } from "@/lib/sektor";

export const SITE_ADRESLERI = [
  "admin", "api", "atolye", "blog", "blog-kapak", "bs", "en", "form", "fuar", "fuar-cozumleri", "gezgin",
  "hakkimizda", "hizmetler", "lululu", "mockup", "originals", "panel", "portal", "projeler", "referanslar", "reklam",
];
export const ADRES_DESENI = /^[a-z0-9](?:[a-z0-9-]{1,38})[a-z0-9]$/;

export function adresHatasi(slug: string): string | null {
  if (!ADRES_DESENI.test(slug) || slug.includes("--")) return "Adres 3-40 karakter olmalı; yalnızca küçük harf, rakam ve tire içerebilir.";
  if (SITE_ADRESLERI.includes(slug) || sektorler.some((s) => s.slug === slug)) return "Bu adres sitenin kendi sayfasına ait.";
  return null;
}
