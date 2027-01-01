import type { Metadata } from "next";
import Link from "next/link";
import Cursor from "@/components/Cursor";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ProjeKarti from "@/components/ProjeKarti";
import TeklifFormu from "@/components/TeklifFormu";
import Menu from "@/components/studyo/Menu";
import { Konusalim } from "@/components/atolye/UstCubuk";
import { kapakYolu, tarihYaz, yaziYolu, type Yazi } from "@/lib/blog";
import { kelimeSay } from "@/lib/blog-md";
import { hizmetler } from "@/lib/hizmetler";
import { hizmetYoluSlug, tumHizmetler } from "@/lib/hizmet-rehberi";
import { getProjects } from "@/lib/projects-db";
import { gorselSemasi, kirintiSemasi, markdownSss, sssSemasi } from "@/lib/seo";
import { site, waLink } from "@/lib/site";
import { BLOG_METIN } from "./metin";

const mutlak = (u: string) => (u.startsWith("/") ? `${site.url}${u}` : u);

export function yaziMeta(y: Yazi, karsilik?: Yazi): Metadata {
  const title = `${y.seoBaslik} | ${site.parentBrand.name}`;
  const yol = yaziYolu(y);
  const tr = y.dil === "tr" ? y : karsilik;
  const en = y.dil === "en" ? y : karsilik;
  const gorsel = {
    url: kapakYolu(y),
    ...(y.kapak ? {} : { width: 1200, height: 630 }),
    alt: y.kapakAlt || y.baslik,
  };
  return {
    title: { absolute: title },
    description: y.seoAciklama,
    alternates: {
      canonical: yol,
      ...(tr && en ? { languages: { tr: yaziYolu(tr), en: yaziYolu(en), "x-default": yaziYolu(tr) } } : {}),
    },
    openGraph: {
      type: "article",
      locale: y.dil === "en" ? "en_GB" : "tr_TR",
      url: yol,
      siteName: site.name,
      title: y.seoBaslik,
      description: y.seoAciklama,
      publishedTime: y.tarih,
      ...(y.guncelleme ? { modifiedTime: y.guncelleme } : {}),
      images: [gorsel],
    },
    twitter: { card: "summary_large_image", title: y.seoBaslik, description: y.seoAciklama, images: [gorsel] },
    robots: { index: true, follow: true },
  };
}

/** `::proje:anahtar::` işaretlerini bulup metni parçalara ayırır. */
function parcala(html: string) {
  const desen = /<p>\s*::proje:([a-z0-9-]+)::\s*<\/p>/gi;
  const parcalar: Array<{ tip: "html"; icerik: string } | { tip: "proje"; anahtar: string }> = [];
  let son = 0;
  let m: RegExpExecArray | null;
  while ((m = desen.exec(html))) {
    if (m.index > son) parcalar.push({ tip: "html", icerik: html.slice(son, m.index) });
    parcalar.push({ tip: "proje", anahtar: m[1] });
    son = m.index + m[0].length;
  }
  if (son < html.length) parcalar.push({ tip: "html", icerik: html.slice(son) });
  return parcalar;
}

export default async function YaziSayfasi({
  y,
  digerleri,
  karsilik,
  onizleme = false,
}: {
  y: Yazi;
  digerleri: Yazi[];
  karsilik?: Yazi;
  /** Panel önizlemesi: şema basılmaz, form gösterilmez. */
  onizleme?: boolean;
}) {
  const t = BLOG_METIN[y.dil];
  const projeler = await getProjects();
  const parcalar = parcala(y.html);
  const ilgili = tumHizmetler.filter((h) => y.hizmetler.includes(h.slug));
  // İngilizcede yalnızca karşılığı olan beş ana hizmet gösterilir.
  const hizmetBaglari =
    y.dil === "tr"
      ? ilgili.map((h) => ({ ad: h.ad, yol: hizmetYoluSlug(h.slug) }))
      : hizmetler
          .filter((h) => y.hizmetler.includes(h.slug))
          .map((h) => ({ ad: h.ad.en, yol: `/en/hizmetler/${h.slug}` }));
  const blogYolu = y.dil === "en" ? "/en/blog" : "/blog";

  const sema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: y.baslik,
      description: y.seoAciklama,
      datePublished: y.tarih,
      dateModified: y.guncelleme || y.tarih,
      mainEntityOfPage: `${site.url}${yaziYolu(y)}`,
      // Sayfada görünen kapak ImageObject olarak, üretilen kapak yalnızca adres olarak yazılır.
      image: y.kapak
        ? gorselSemasi({ src: y.kapak, aciklama: y.kapakAlt || y.baslik })
        : mutlak(kapakYolu(y)),
      // ⚠️ Yazar ve yayıncı ana sayfadaki kurum kaydına BAĞLANIR (`@id`).
      author: { "@type": "Organization", "@id": `${site.url}/#kurum`, name: site.parentBrand.name, url: site.url },
      publisher: { "@id": `${site.url}/#kurum` },
      inLanguage: y.dil,
      articleSection: y.etiket,
      ...(y.kisaCevap ? { abstract: y.kisaCevap } : {}),
      ...(y.kaynaklar.length ? { citation: y.kaynaklar.map((k) => k.url) } : {}),
      wordCount: kelimeSay(y.icerik),
    },
    kirintiSemasi([
      { ad: t.ana, yol: y.dil === "en" ? "/en" : "" },
      { ad: t.blog, yol: blogYolu },
      { ad: y.baslik, yol: yaziYolu(y) },
    ]),
    // Soru cevap şeması yazının kendi metninden üretilir; bölüm yoksa basılmaz.
    sssSemasi(markdownSss(y.icerik)),
  ].filter(Boolean);

  return (
    <>
      {!onizleme && <JsonLd veri={sema} />}
      <Cursor />
      <main lang={y.dil} data-blog={y.slug} style={{ ["--vurgu" as string]: y.renk }}>
        <section className="relative isolate overflow-hidden border-b border-[var(--line)]">
          {/* yazının rengiyle ışıyan başlık alanı */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-[320px] -z-1 h-[640px] opacity-[0.28]"
            style={{ background: "radial-gradient(44% 52% at 50% 60%, var(--vurgu) 0%, transparent 70%)" }}
          />
          <div className="gutter">
            <Menu
              dil={y.dil}
              waHref={waLink}
              yollar={{
                tr: y.dil === "tr" ? yaziYolu(y) : karsilik ? yaziYolu(karsilik) : "/blog",
                en: y.dil === "en" ? yaziYolu(y) : karsilik ? yaziYolu(karsilik) : "/en",
                bs: "/bs",
              }}
            />
            <div className="mx-auto max-w-[68ch] py-12 lg:py-16">
              <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-mute">
                <Link href={y.dil === "en" ? "/en" : "/"} className="hover:text-chalk">
                  {t.ana}
                </Link>{" "}
                /{" "}
                <Link href={blogYolu} className="hover:text-chalk">
                  {t.blog}
                </Link>
              </nav>
              <div className="mono flex flex-wrap items-center gap-x-4 gap-y-1.5 text-faint">
                <span
                  className="rounded-full px-2.5 py-1"
                  style={{ color: y.renk, background: "color-mix(in srgb, var(--vurgu) 16%, transparent)" }}
                >
                  {y.etiket}
                </span>
                <time dateTime={y.tarih}>{tarihYaz(y.tarih, y.dil)}</time>
                <span>
                  {y.dakika} {t.dk}
                </span>
                {y.guncelleme && (
                  <span>
                    {t.guncel}: <time dateTime={y.guncelleme}>{tarihYaz(y.guncelleme, y.dil)}</time>
                  </span>
                )}
              </div>
              <h1 className="duz mt-6 text-[clamp(2rem,5.4vw,3.3rem)]">{y.baslik}</h1>
              <p className="mt-6 text-[17px] leading-[1.6] text-mute">{y.ozet}</p>
              {/* ⚠️ KISA CEVAP KUTUSU: yazının sorusunu tek paragrafta yanıtlar,
                  başlığın hemen altında durur ki alıntılanan metin doğru cevap olsun. */}
              {y.kisaCevap && (
                <div
                  className="mt-7 rounded-[14px] border p-5"
                  style={{
                    borderColor: "color-mix(in srgb, var(--vurgu) 38%, transparent)",
                    background: "color-mix(in srgb, var(--vurgu) 9%, transparent)",
                  }}
                >
                  <p className="mono" style={{ color: y.renk }}>
                    {t.kisa}
                  </p>
                  <p className="mt-2.5 text-[16.5px] leading-[1.65] text-chalk">{y.kisaCevap}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section>
          <div className="gutter py-12 lg:py-16">
            {y.kapak && (
              <figure className="mx-auto mb-12 max-w-[920px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={y.kapak} alt={y.kapakAlt} className="block h-auto w-full rounded-[14px]" decoding="async" />
                <figcaption className="mt-3 text-[13.5px] leading-[1.5] text-mute">{y.kapakAlt}</figcaption>
              </figure>
            )}
            <div className="yazi mx-auto max-w-[68ch]">
              {parcalar.map((p, i) => {
                if (p.tip === "html") return <div key={i} dangerouslySetInnerHTML={{ __html: p.icerik }} />;
                const proje = projeler.find((x) => x.image_url === p.anahtar);
                return proje ? <ProjeKarti key={i} proje={proje} /> : null;
              })}
              {y.kaynaklar.length > 0 && (
                <div>
                  <h2>{t.kaynak}</h2>
                  <ul>
                    {y.kaynaklar.map((k) => (
                      <li key={k.url}>
                        <a href={k.url} target="_blank" rel="noopener noreferrer">
                          {k.ad}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {hizmetBaglari.length > 0 && (
              <nav aria-label={t.hizmet} className="mx-auto mt-14 max-w-[68ch]">
                <h2 className="duz text-[1.4rem] text-chalk">{t.hizmet}</h2>
                <div className="mt-4 border-t border-[var(--line)]">
                  {hizmetBaglari.map((h) => (
                    <Link
                      key={h.yol}
                      href={h.yol}
                      className="block border-b border-[var(--line)] py-4 text-[17px] text-chalk transition-[padding] duration-300 lg:hover:pl-2.5"
                    >
                      {h.ad}
                    </Link>
                  ))}
                </div>
              </nav>
            )}

            {!onizleme && (
              <div id="teklif" className="mx-auto mt-14 max-w-[68ch] border-t border-[var(--line)] pt-8">
                <h2 className="duz text-[1.6rem] text-chalk">{t.teklif}</h2>
                <p className="mt-3 text-[16px] leading-[1.6] text-mute">{t.cta}</p>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="pill mt-5 inline-flex">
                  {t.wa}
                </a>
                {y.dil === "tr" && (
                  <div className="mt-8">
                    <TeklifFormu hizmet={ilgili[0]?.ad ?? "Blog"} />
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {digerleri.length > 0 && (
          <section className="border-t border-[var(--line)]">
            <div className="gutter py-12 lg:py-16">
              <h2 className="duz text-[1.4rem] text-chalk">{t.diger}</h2>
              <div className="mt-6 border-t border-[var(--line)]">
                {digerleri.map((d) => (
                  <Link
                    key={d.slug}
                    href={yaziYolu(d)}
                    className="group flex items-start gap-3.5 border-b border-[var(--line)] py-5 transition-[padding] duration-300 lg:hover:pl-3"
                  >
                    <i aria-hidden className="mt-[9px] block h-2 w-2 flex-none rounded-full" style={{ background: d.renk }} />
                    <span className="min-w-0">
                      <span className="mono block text-faint">{d.etiket}</span>
                      <span className="duz mt-1.5 block max-w-[34ch] text-[clamp(1.05rem,2.6vw,1.35rem)] text-chalk">
                        {d.baslik}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {y.dil === "tr" ? <Chat /> : <Konusalim dil="en" />}
      </main>
      <Footer dil={y.dil} />
    </>
  );
}

/** Aynı hizmete bağlı yazılar önce, sonra en yeniler. */
export function digerYazilar(y: Yazi, hepsi: Yazi[]) {
  const kalan = hepsi.filter((d) => d.slug !== y.slug);
  const yakin = kalan.filter((d) => d.hizmetler.some((h) => y.hizmetler.includes(h)));
  return [...yakin, ...kalan.filter((d) => !yakin.includes(d))].slice(0, 3);
}
