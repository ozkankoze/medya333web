import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Menu from "@/components/studyo/Menu";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
  // Olmayan sayfa ana sayfayı canonical göstermesin.
  alternates: { canonical: null, languages: {} },
};

const YOLLAR = [
  ["/hizmetler", "Hizmetler"],
  ["/projeler", "Projeler"],
  ["/blog", "Blog"],
  ["/hakkimizda", "Hakkımızda"],
] as const;

export default function Bulunamadi() {
  return (
    <>
      <main className="gutter">
        <Menu dil="tr" waHref={waLink} yollar={{ tr: "/", en: "/en", bs: "/bs" }} />
        <div className="py-20 lg:py-28">
          <h1 className="display text-[clamp(2.6rem,8vw,5.6rem)]">Bu sayfa yok.</h1>
          <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.65] text-mute">
            Adres değişmiş ya da yanlış yazılmış olabilir. Aradığınızı buradan bulabilirsiniz.
          </p>
          <ul className="mt-10 max-w-[520px] border-t border-[var(--line)]">
            {YOLLAR.map(([yol, ad]) => (
              <li key={yol} className="border-b border-[var(--line)]">
                <Link href={yol} className="block py-4 text-[18px] text-chalk">
                  {ad}
                </Link>
              </li>
            ))}
          </ul>
          <div id="iletisim" className="mt-10">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn inline-flex">
              WhatsApp&apos;tan yazın
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
