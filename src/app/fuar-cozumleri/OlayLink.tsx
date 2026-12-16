"use client";

/**
 * Tıklandığında bir dönüşüm olayı (gtag) gönderen bağlantı.
 * Fuar sayfasındaki CTA ve WhatsApp tıklamalarını ölçmek için kullanılır.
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
      }}
    >
      {children}
    </a>
  );
}
