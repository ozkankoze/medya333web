import type { Metadata } from "next";
import Link from "next/link";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Menu from "@/components/studyo/Menu";
import ProjeListesi, { GrafikListesi } from "@/components/studyo/ProjeListesi";
import "@/components/atolye/atolye.css";
import "@/components/studyo/studyo.css";
import { getAtolye } from "@/lib/atolye";
import { ilgiliYazilar } from "@/lib/blog";
import type { HizmetSayfasi } from "@/lib/hizmet-detay";
import { getProjects } from "@/lib/projects-db";
import { kirintiSemasi, sssSemasi } from "@/lib/seo";
import { site } from "@/lib/site";
import { Anlatim, Baglantilar, Kesit, Liste, Sorular, Surec, Teklif, Teslim } from "./Bolumler";

const yolu = (s: HizmetSayfasi) => `/hizmetler/${s.slug}`;
const waMesaj = (m: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(m)}`;
const tamBaslik = (s: HizmetSayfasi) => `${s.seoBaslik} | ${site.parentBrand.name}`;

export function hizmetSayfaMeta(s: HizmetSayfasi): Metadata {
  const title = tamBaslik(s);
  return {
    title: { absolute: title },
    description: s.seoAciklama,
    // Bu sayfaların EN ve BS karşılığı yok; olmayan dile hreflang verilmez.
    alternates: { canonical: yolu(s) },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: yolu(s),
      siteName: site.name,
      title,
      description: s.seoAciklama,
      images: [
        s.referanslar.atolye?.[0] === "ocean-gym"
          ? { url: "/atolye/ocean-gym-og.jpg", width: 1200, height: 630, alt: "Ocean Gym cephe grafik tasarımı, dijital uygulama önizlemesi" }
          : { url: "/og.jpg", width: 1200, height: 630, alt: site.name },
      ],
    },
    twitter: { card: "summary_large_image", title, description: s.seoAciklama },
  };
}

/** Tek bir hizmeti arayan kişiye cevap veren bağımsız sayfa (Türkçe). */
export default async function HizmetSayfa({ s }: { s: HizmetSayfasi }) {
  const [siteler, isler, yazilar] = await Promise.all([
    getProjects(),
    getAtolye(),
    ilgiliYazilar(s.slug, s.yazilar),
  ]);
  const sec = <T,>(adlar: string[] | undefined, bul: (ad: string) => T | undefined) =>
    (adlar ?? []).map(bul).filter((x): x is T => Boolean(x));
  const atolye = sec(s.referanslar.atolye, (a) => isler.find((p) => p.slug === a));
  // Atölyede kendi sayfası olan proje ikinci kez site olarak listelenmez.
  const canli = sec(s.referanslar.siteler, (a) => siteler.find((p) => p.title === a)).filter(
    (p) => !atolye.some((x) => x.ad.toLowerCase() === p.title.toLowerCase())
  );
  const wa = waMesaj(s.mesaj);

  const sema = [
    kirintiSemasi([
      { ad: "Ana sayfa", yol: "" },
      { ad: "Hizmetler", yol: "/hizmetler" },
      { ad: s.ad, yol: yolu(s) },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.ad,
      description: s.giris,
      url: `${site.url}${yolu(s)}`,
      provider: { "@id": `${site.url}/#kurum` },
      serviceType: s.ad,
      areaServed: { "@type": "Country", name: "Türkiye" },
      inLanguage: "tr",
    },
    sssSemasi(s.sss),
  ].filter(Boolean);

  return (
    <>
      <JsonLd veri={sema} />
      <Cursor />
      <main data-hizmet={s.slug}>
        <div className="gutter">
          <Menu dil="tr" waHref={wa} yollar={{ tr: yolu(s), en: "/en/hizmetler", bs: "/bs/hizmetler" }} />
          <nav aria-label="Sayfa yolu" className="pt-8 text-[14px] text-mute lg:pt-12">
            <ol className="flex flex-wrap gap-x-2.5 gap-y-1">
              <li><Link href="/" className="hover:text-chalk">Ana sayfa</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/hizmetler" className="hover:text-chalk">Hizmetler</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-chalk">{s.ad}</li>
            </ol>
          </nav>
          <div className="grid gap-9 pb-14 pt-7 lg:grid-cols-12 lg:gap-12 lg:pb-20">
            <h1 className="display text-[clamp(2.5rem,7vw,5.2rem)] [overflow-wrap:anywhere] lg:col-span-7">
              {s.h1}
            </h1>
            <div className="flex flex-col justify-end lg:col-span-5">
              <p className="max-w-[50ch] text-[17px] leading-[1.65] text-mute">{s.giris}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="#teklif" className="btn">Teklif iste</a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="text-[15.5px] text-chalk underline underline-offset-4">
                  WhatsApp&apos;tan yazın
                </a>
              </div>
            </div>
          </div>
        </div>

        <Anlatim bolumler={s.bolumler} />

        <Kesit>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <h2 className="display text-[clamp(2rem,5vw,3.4rem)] lg:col-span-5">Kapsamda neler var?</h2>
            <div className="lg:col-span-7">
              <Liste maddeler={s.kapsam} />
              {s.haric && (
                <p className="mt-6 max-w-[62ch] text-[15.5px] leading-[1.65] text-mute">
                  <strong className="font-medium text-chalk">Kapsam dışı:</strong> {s.haric}
                </p>
              )}
            </div>
          </div>
        </Kesit>

        <Surec adimlar={s.surec} />
        <Teslim maddeler={s.teslim} />

        <section className="relative z-[2] border-t border-[var(--line)] bg-void py-14 lg:py-20">
          <div className="gutter">
            <h2 className="display text-[clamp(2rem,5vw,3.4rem)]">
              {atolye.length + canli.length > 0 ? "Gerçek işlerimizden" : "Referans durumu"}
            </h2>
            {s.referansNotu && (
              <p className="mt-5 max-w-[60ch] text-[16.5px] leading-[1.65] text-mute">{s.referansNotu}</p>
            )}
          </div>
          {atolye.length > 0 && (
            <div className="mt-10">
              <GrafikListesi isler={atolye} dil="tr" />
            </div>
          )}
          {canli.length > 0 && (
            <div className="mt-10">
              <ProjeListesi projeler={canli} duzey="h3" />
            </div>
          )}
        </section>

        <Sorular sss={s.sss} />
        <Teklif hizmet={s.ad} waHref={wa} />
        <Baglantilar ilgili={s.ilgili} yazilar={yazilar} />
      </main>
      <Footer />
    </>
  );
}
