/**
 * GA4 OLAYLARI
 *
 * Google Analytics kimliği (G-...) Vercel'de NEXT_PUBLIC_GA4_ID değişkenine
 * yazılınca çalışır; tanımlı değilse hiçbir olay gönderilmez. Google Ads
 * dönüşümleri bundan bağımsızdır ve gtag.ts içinde durur.
 *
 * ⚠️ Olaylara ad, telefon, e-posta ya da mesaj metni EKLENMEZ.
 */
const ham = process.env.NEXT_PUBLIC_GA4_ID?.trim() ?? "";
export const ga4Id = /^G-[A-Z0-9]+$/.test(ham) ? ham : "";

export type OlayAdi =
  | "whatsapp_tiklama"
  | "telefon_tiklama"
  | "eposta_tiklama"
  | "teklif_formu"
  | "hizmet_goruntuleme"
  | "blogdan_hizmete"
  | "referanstan_iletisime";

export function olay(ad: OlayAdi, bilgi: Record<string, string> = {}) {
  if (!ga4Id || typeof window === "undefined") return;
  window.gtag?.("event", ad, {
    send_to: ga4Id,
    sayfa: window.location.pathname,
    transport_type: "beacon",
    ...bilgi,
  });
}
