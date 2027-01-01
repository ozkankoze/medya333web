import type { ReactNode } from "react";
import type { Metadata } from "next";
import type { DilKodu } from "@/lib/diller";
import { SOZLUK } from "@/lib/diller";
import { getAtolye } from "@/lib/atolye";
import { ATOLYE_SOZLUK, LOCALE } from "@/lib/atolye-dil";
import { getProjects } from "@/lib/projects-db";
import { hizmetler, hizmetYolu, type Hizmet, type HizmetKodu } from "@/lib/hizmetler";
import { kirintiSemasi, sssSemasi } from "@/lib/seo";
import { EK_ICERIK } from "@/lib/hizmet-detay";
import { ANA_BASLIK, site } from "@/lib/site";
import { STUDYO, ucYol, yol } from "@/lib/studyo-dil";
import { kaynak } from "@/components/atolye/Gorsel";
import { duvarGorseli } from "@/lib/mockup";
import { ILK_KARELER } from "./Hizmetler";
import HizmetPaneli from "./HizmetPaneli";
import HizmetYuvasi from "./HizmetYuvasi";

const tam = (b: string) => `${b} | ${site.name}`;

/** Hizmet şeridi ve altındaki alan. `children` ana sayfanın kendi bölümleridir. */
export default async function HizmetAlani({
  dil,
  kod,
  children,
}: {
  dil: DilKodu;
  /** Sayfa bir hizmetin kendi adresiyle açıldıysa. */
  kod?: HizmetKodu;
  children: ReactNode;
}) {
  const [isler, siteler] = await Promise.all([getAtolye(), getProjects()]);
  return (
    <HizmetYuvasi
      dil={dil}
      ilk={kod ?? null}
      etiket={STUDYO[dil].menu.hizmetler}
      ev={{
        yol: yol(dil),
        ad: ATOLYE_SOZLUK[dil].anaSayfa,
        baslik: dil === "tr" ? ANA_BASLIK : tam(SOZLUK[dil].meta.baslik),
      }}
      sekmeler={hizmetler.map((h) => ({
        kod: h.kod,
        ad: h.kisa[dil],
        yol: hizmetYolu(dil, h.kod),
        baslik: tam(h.meta.baslik[dil]),
        onden: ILK_KARELER[h.kod].map(([src, sizes]) => {
          const duvar = /^\/mockup\/(.+)-d\.webp$/.exec(src)?.[1];
          return {
            ...(duvar ? { src, srcSet: duvarGorseli(duvar).srcSet } : kaynak(src)),
            sizes,
          };
        }),
      }))}
      paneller={
        Object.fromEntries(
          hizmetler.map((h) => [
            h.kod,
            <HizmetPaneli
              key={h.kod}
              h={h}
              dil={dil}
              isler={isler}
              siteler={siteler}
              duzey={kod === h.kod ? "h1" : "h2"}
            />,
          ])
        ) as Record<HizmetKodu, ReactNode>
      }
    >
      {children}
    </HizmetYuvasi>
  );
}

export function hizmetMeta(h: Hizmet, dil: DilKodu): Metadata {
  const y = hizmetYolu(dil, h.kod);
  const title = h.meta.baslik[dil];
  const description = h.meta.aciklama[dil];
  return {
    title,
    description,
    alternates: { canonical: y, languages: ucYol(`/hizmetler/${h.slug}`) },
    openGraph: {
      type: "website",
      locale: LOCALE[dil],
      url: y,
      siteName: site.name,
      title,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

/** Hizmet sayfasının yapılandırılmış verisi: hizmetin kendisi ve yol izi. */
export function HizmetSemasi({ h, dil }: { h: Hizmet; dil: DilKodu }) {
  const y = hizmetYolu(dil, h.kod);
  const sema = [
    kirintiSemasi([
      { ad: ATOLYE_SOZLUK[dil].anaSayfa, yol: dil === "tr" ? "" : `/${dil}` },
      { ad: STUDYO[dil].menu.hizmetler, yol: yol(dil, "/hizmetler") },
      { ad: h.ad[dil], yol: y },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: h.ad[dil],
      description: h.metin[dil],
      url: `${site.url}${y}`,
      provider: { "@id": `${site.url}/#kurum` },
      serviceType: h.ad[dil],
    },
    // Sorular yalnızca Türkçe sayfada görünüyor, şema da yalnızca orada.
    ...(dil === "tr" ? [sssSemasi(EK_ICERIK[h.kod].sss)] : []),
  ].filter(Boolean);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(sema) }}
    />
  );
}
