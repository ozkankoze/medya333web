import { NextResponse, type NextRequest } from "next/server";
import { ADRES_DESENI } from "@/lib/portal/adres";
import { portalAdresiVar } from "@/lib/portal/adres-listesi";

/**
 * MÜŞTERİ PORTALI KAPISI
 *
 * Yalnızca sitede sayfası olmayan kök adreslerde ve portal yönetiminde
 * çalışır; mevcut sayfaların hiçbiri buradan geçmez. Adres bir portala ait
 * değilse istek olduğu gibi bırakılır ve sitenin normal 404 sayfası açılır.
 *
 * ⚠️ Burası GÜVENLİK KAPISI DEĞİLDİR: oturum her sayfada, her işlemde ve her
 *    dosyada ayrıca denetlenir. Burada yönlendirme yapılır ve başlıklar eklenir.
 *    Nonce'lu CSP, kök düzendeki reklam ve ölçüm etiketlerini de durdurur:
 *    müşteri sayfaları Google'a ya da Meta'ya bildirilmez.
 */
export async function proxy(istek: NextRequest) {
  const url = istek.nextUrl;
  const [, slug = "", ...kalan] = url.pathname.split("/");
  // İç adres dışarıdan açılmaz.
  if (slug === "portal") return NextResponse.rewrite(new URL("/_portal-yok", url), { status: 404 });
  const yonetim = slug === "panel";
  // Tarayıcılar sayfa açarken bu başlığı gönderir, adres tarayan botların çoğu göndermez.
  const kisi = istek.headers.get("sec-fetch-mode") === "navigate";
  if (!yonetim && !(ADRES_DESENI.test(slug) && (await portalAdresiVar(slug, kisi)))) return NextResponse.next();

  const nonce = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64");
  const gelistirme = process.env.NODE_ENV === "development";
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${gelistirme ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "media-src 'self' blob:",
    "font-src 'self'",
    `connect-src 'self'${gelistirme ? " ws:" : ""}`,
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  const basliklar = new Headers(istek.headers);
  basliklar.set("x-nonce", nonce);
  basliklar.set("content-security-policy", csp);
  const hedef = url.clone();
  if (!yonetim) hedef.pathname = `/portal/${[slug, ...kalan].join("/")}`;
  const yanit = yonetim
    ? NextResponse.next({ request: { headers: basliklar } })
    : NextResponse.rewrite(hedef, { request: { headers: basliklar } });
  yanit.headers.set("content-security-policy", csp);
  yanit.headers.set("x-robots-tag", "noindex, nofollow, noarchive, noimageindex");
  yanit.headers.set("referrer-policy", "no-referrer");
  yanit.headers.set("cache-control", "private, no-store");
  return yanit;
}

// Desen sabit metin olmak zorunda. Liste src/lib/portal/adres.ts ile aynıdır.
export const config = {
  matcher: [
    "/panel/portal/:yol*",
    "/portal/:yol*",
    "/((?!(?:admin|api|atolye|blog|blog-kapak|bs|en|form|fuar|fuar-cozumleri|gezgin|hakkimizda|hizmetler|lululu|mockup|originals|panel|portal|projeler|referanslar|reklam|is-guvenligi-web-tasarim|_next)(?:/|$))[a-z0-9-]{3,40})",
    "/((?!(?:admin|api|atolye|blog|blog-kapak|bs|en|form|fuar|fuar-cozumleri|gezgin|hakkimizda|hizmetler|lululu|mockup|originals|panel|portal|projeler|referanslar|reklam|is-guvenligi-web-tasarim|_next)(?:/|$))[a-z0-9-]{3,40})/:yol+",
  ],
};
