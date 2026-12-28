import type { Metadata } from "next";
import Link from "next/link";
import Cursor from "@/components/Cursor";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Menu from "@/components/studyo/Menu";
import { Konusalim } from "@/components/atolye/UstCubuk";
import { tarihYaz, yaziYolu, yazilar } from "@/lib/blog";
import type { BlogDil } from "@/lib/blog-tur";
import { kirintiSemasi } from "@/lib/seo";
import { site, waLink } from "@/lib/site";
import { BLOG_METIN } from "./metin";

const YOL = { tr: "/blog", en: "/en/blog" } as const;

export async function blogListeMeta(dil: BlogDil): Promise<Metadata> {
  const t = BLOG_METIN[dil];
  const enVar = (await yazilar("en")).length > 0;
  const title = `Blog | ${site.name}`;
  return {
    title: { absolute: title },
    description: t.meta,
    alternates: {
      canonical: YOL[dil],
      // İngilizce blog ancak yazısı olunca var sayılır.
      ...(enVar ? { languages: { tr: YOL.tr, en: YOL.en, "x-default": YOL.tr } } : {}),
    },
    openGraph: {
      type: "website",
      locale: dil === "en" ? "en_GB" : "tr_TR",
      url: YOL[dil],
      siteName: site.name,
      title,
      description: t.meta,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description: t.meta },
  };
}

export default async function BlogListe({ dil }: { dil: BlogDil }) {
  const t = BLOG_METIN[dil];
  const liste = await yazilar(dil);
  const enVar = (await yazilar("en")).length > 0;
  return (
    <>
      <JsonLd
        veri={kirintiSemasi([
          { ad: t.ana, yol: dil === "en" ? "/en" : "" },
          { ad: t.blog, yol: YOL[dil] },
        ])}
      />
      <Cursor />
      <main lang={dil}>
        <section className="border-b border-[var(--line)]">
          <div className="gutter">
            <Menu dil={dil} waHref={waLink} yollar={{ tr: YOL.tr, en: enVar ? YOL.en : "/en", bs: "/bs" }} />
            <div className="py-14 lg:py-20">
              <h1 className="duz max-w-[17ch] text-[clamp(2.2rem,6.4vw,4rem)]">{t.baslik}</h1>
              <p className="mt-7 max-w-[52ch] text-[16px] leading-[1.65] text-mute">{t.giris}</p>
            </div>
          </div>
        </section>

        <section>
          <div className="gutter py-12 lg:py-16">
            {liste.length === 0 && <p className="text-[15px] text-mute">{t.bos}</p>}
            {liste.length > 0 && (
              <div className="border-t border-[var(--line)]">
                {liste.map((y) => (
                  <Link
                    key={y.slug}
                    href={yaziYolu(y)}
                    style={{ ["--vurgu" as string]: y.renk }}
                    className="group relative block border-b border-[var(--line)] py-7 transition-[padding] duration-300 lg:hover:pl-5"
                  >
                    {/* sol kenarda yazının rengi */}
                    <span
                      aria-hidden
                      className="absolute bottom-7 left-0 top-7 w-[3px] origin-top scale-y-0 rounded-full bg-[var(--vurgu)] transition-transform duration-[450ms] group-hover:scale-y-100"
                    />
                    {/* arkada hafif ışıma */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -inset-x-6 inset-y-0 -z-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(42% 92% at 0% 50%, color-mix(in srgb, var(--vurgu) 24%, transparent) 0%, transparent 72%)",
                      }}
                    />
                    <div className="mono flex flex-wrap items-center gap-x-4 gap-y-1.5 text-faint">
                      <span
                        className="rounded-full px-2.5 py-1"
                        style={{
                          color: y.renk,
                          background: "color-mix(in srgb, var(--vurgu) 16%, transparent)",
                        }}
                      >
                        {y.etiket}
                      </span>
                      <span>{tarihYaz(y.tarih, dil)}</span>
                      <span>
                        {y.dakika} {t.dk}
                      </span>
                    </div>
                    <h2 className="duz mt-3.5 max-w-[28ch] text-[clamp(1.35rem,3.6vw,2.1rem)]">{y.baslik}</h2>
                    <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.6] text-mute">{y.ozet}</p>
                    <span className="mono mt-4 inline-flex items-center gap-2 text-faint transition-colors group-hover:text-chalk">
                      {t.oku}
                      <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
        {/* Sohbet kutusunun metinleri Türkçe; İngilizcede çok dilli iletişim alanı durur. */}
        {dil === "tr" ? <Chat /> : <Konusalim dil="en" />}
      </main>
      <Footer dil={dil} />
    </>
  );
}
