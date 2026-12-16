"use client";

import { trackConversion, conversions } from "@/lib/gtag";
import { metaOlay } from "@/lib/meta";

/**
 * Tıklandığında dönüşüm olayı gönderen bağlantı.
 *
 * - Her tıklamada özel bir gtag olayı (CTA/WhatsApp ölçümü) gönderir.
 * - WhatsApp tıklamalarında ayrıca sitenin GERÇEK Google Ads WhatsApp
 *   dönüşümünü ve Meta "Contact" olayını tetikler (ana sitedeki WhatsApp
 *   butonlarıyla aynı dönüşüm). Böylece fuar sayfasından gelen WhatsApp
 *   tıklamaları da reklam panelinde dönüşüm olarak sayılır.
 */
export default function OlayLink({
  href,
  olay,
  className,
  target,
  rel,
  children,
}: {
  href: string;
  olay: string;
  className?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={className}
      onClick={() => {
        try {
          (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
            "event",
            olay
          );
        } catch {
          /* analitik yoksa sorun değil */
        }
        if (olay === "fair_whatsapp_click") {
          // Link zaten yeni sekmede açıldığı için yönlendirmeyi bağlantıya
          // bırakıyoruz; burada sadece dönüşümü gönderiyoruz.
          trackConversion(conversions.whatsapp);
          metaOlay("Contact");
        }
      }}
    >
      {children}
    </a>
  );
}
