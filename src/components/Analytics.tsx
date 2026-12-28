"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { conversions, trackConversion } from "@/lib/gtag";
import { metaOlay } from "@/lib/meta";
import { olay } from "@/lib/olcum";

/**
 * Dönüşüm yakalama.
 *
 * Google etiketinin kendisi layout.tsx içinde <head>'de duruyor.
 * Burada sadece tıklamalar dinlenir: sayfadaki TÜM WhatsApp (wa.me) ve
 * telefon (tel:) bağlantıları otomatik olarak dönüşüm sayılır.
 *
 * GA4 olayları (bkz. olcum.ts) aynı dinleyiciden çıkar: e-posta tıklaması,
 * blogdan hizmete ve referanstan iletişime geçiş. Google Ads dönüşümlerine
 * dokunmazlar.
 */
export default function Analytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const isWhatsApp = /wa\.me|whatsapp/i.test(href);
      const isPhone = /^tel:/i.test(href);
      const isMail = /^mailto:/i.test(href);

      const yer = window.location.pathname;
      const iletisim = isWhatsApp || isPhone || isMail || /#(iletisim|teklif)$/.test(href);
      if (isWhatsApp) olay("whatsapp_tiklama");
      if (isPhone) olay("telefon_tiklama");
      if (isMail) olay("eposta_tiklama");
      if (/^\/(en\/)?blog\/./.test(yer) && /^\/(en\/|bs\/)?hizmetler\/./.test(link.pathname) && link.host === location.host)
        olay("blogdan_hizmete", { hedef: link.pathname });
      if (/^\/(en\/|bs\/)?(atolye|projeler|originals)(\/|$)/.test(yer) && iletisim)
        olay("referanstan_iletisime");

      if (!isWhatsApp && !isPhone) return;

      const etiket = isPhone ? conversions.telefon : conversions.whatsapp;

      // Meta tarafı: iki kanal da "Contact" sayılıyor. Google'ın
      // yönlendirmeyi bekletmesinden bağımsız, hemen gönderiliyor.
      metaOlay("Contact");

      // yeni sekmede açılıyorsa yönlendirmeyi biz yapmayalım
      const newTab =
        link.target === "_blank" || e.metaKey || e.ctrlKey || e.button === 1;

      if (newTab) {
        trackConversion(etiket);
        return;
      }

      e.preventDefault();
      trackConversion(etiket, link.href);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Hizmet sayfası görüntüleme: ilk açılışta ve site içi geçişte.
  const yer = usePathname();
  useEffect(() => {
    const m = yer.match(/^\/(?:en\/|bs\/)?hizmetler\/([^/]+)/);
    if (m) olay("hizmet_goruntuleme", { hizmet: m[1] });
  }, [yer]);

  return null;
}
