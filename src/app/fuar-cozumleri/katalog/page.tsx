import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";
import KatalogDemo from "../KatalogDemo";

const ACCENT = "#3B6EF0";

export const metadata: Metadata = {
  title: { absolute: "Dijital Ürün Kataloğu — Demo | Medya333" },
  description:
    "QR ile açılan mobil ürün kataloğu demosu. Ürünleri inceleyin, teklif listenizi oluşturun. Temsili bir önizlemedir.",
  alternates: { canonical: "/fuar-cozumleri/katalog" },
  robots: { index: false, follow: true },
};

/**
 * QR KOD HEDEFİ — fuar ziyaretçisinin telefonundan açtığı mobil katalog.
 * Fuar sayfasındaki QR bu adrese yönlendirir. Mobil öncelikli, sade.
 */
export default function KatalogDemoSayfasi() {
  return (
    <main style={{ ["--vurgu" as string]: ACCENT }} className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[#050508]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[760px] items-center justify-between gap-4 px-4 py-3">
          <a href="/fuar-cozumleri" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mockup/logo-beyaz.webp"
              alt={site.name}
              width={300}
              height={133}
              className="block h-[22px] w-auto"
            />
          </a>
          <span className="mono text-[#7f94e8]">Dijital Katalog · Demo</span>
        </div>
      </header>

      <div className="mx-auto max-w-[760px] px-4 py-7">
        <span className="mono text-mute">Medya333 / Fuar Kataloğu</span>
        <h1 className="display mt-4 text-[clamp(1.9rem,8vw,2.6rem)]">
          Ürünleri inceleyin, teklif listenizi oluşturun.
        </h1>
        <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.6] text-[#c9c7c4]">
          Fuar standında QR kodu okutan bir ziyaretçi bu ekranı görür. Kategori
          seçin, ürün arayın ve teklif listenize ekleyin. Aşağıdaki katalog{" "}
          <span className="text-chalk">temsilidir</span>; firmanızın gerçek
          ürünleriyle kurulur.
        </p>

        <div className="mt-7">
          <KatalogDemo />
        </div>

        <div className="mt-9 rounded-[14px] border border-[var(--line)] bg-[#0b0b10] p-6 text-center">
          <h2 className="display text-[clamp(1.4rem,6vw,1.9rem)]">
            Kendi ürünlerinizle isteyin.
          </h2>
          <p className="mx-auto mt-3 max-w-[42ch] text-[14.5px] leading-[1.6] text-[#c9c7c4]">
            Bu kataloğun firmanıza özel sürümünü fuarınıza hazırlayalım. Ücretsiz
            ön analizle başlayalım.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="/fuar-cozumleri#analiz"
              className="inline-flex h-[52px] items-center justify-center rounded-[10px] bg-[#3B6EF0] px-7 text-[15px] font-semibold text-white"
            >
              Ücretsiz Ön Analiz Al
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-[var(--line)] px-7 text-[15px] font-medium text-chalk"
            >
              WhatsApp'tan yazın
            </a>
          </div>
        </div>

        <p className="mono mt-8 text-center text-mute">
          Medya333 · Fuar Çözümleri
        </p>
      </div>
    </main>
  );
}
