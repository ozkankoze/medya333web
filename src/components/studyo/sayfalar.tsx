import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Goz from "@/components/atolye/Goz";
import { Konusalim } from "@/components/atolye/UstCubuk";
import { getAtolye } from "@/lib/atolye";
import { ATOLYE_SOZLUK, LOCALE } from "@/lib/atolye-dil";
import type { DilKodu } from "@/lib/diller";
import { hizmetler, wa } from "@/lib/hizmetler";
import { mockupSrc } from "@/lib/mockup";
import { getProjects, prettyHost } from "@/lib/projects";
import { projeleriCevir } from "@/lib/proje-ceviri";
import { kirintiSemasi } from "@/lib/seo";
import { site } from "@/lib/site";
import { STUDYO, ucYol, yol } from "@/lib/studyo-dil";
import Hizmetler from "./Hizmetler";
import Menu from "./Menu";
import Originals from "./Originals";
import "@/components/atolye/atolye.css";
import "./studyo.css";

/**
 * /hizmetler, /projeler ve /originals sayfalarının gövdesi.
 * app/ altındaki dosyalar yalnızca dili söyler.
 */

const YOL = {
  hizmet: "/hizmetler",
  projeler: "/projeler",
  originals: "/originals",
} as const;
type Sayfa = keyof typeof YOL;

const AD = (s: Sayfa, dil: DilKodu) =>
  s === "originals"
    ? STUDYO[dil].originals.kategori
    : s === "hizmet"
      ? STUDYO[dil].menu.hizmetler
      : STUDYO[dil].menu.projeler;

export function studyoMeta(s: Sayfa, dil: DilKodu): Metadata {
  const { meta } = STUDYO[dil][s];
  const y = yol(dil, YOL[s]);
  const gorsel =
    s === "originals" ? "/atolye/istanbul-life.webp" : "/og.jpg";
  return {
    title: meta.baslik,
    description: meta.aciklama,
    alternates: { canonical: y, languages: ucYol(YOL[s]) },
    openGraph: {
      type: "website",
      locale: LOCALE[dil],
      url: y,
      siteName: site.name,
      title: meta.baslik,
      description: meta.aciklama,
      images: [{ url: gorsel, alt: site.name }],
    },
  };
}

function Kabuk({
  s,
  dil,
  sema = [],
  children,
}: {
  s: Sayfa;
  dil: DilKodu;
  sema?: Record<string, unknown>[];
  children: React.ReactNode;
}) {
  const kirinti = kirintiSemasi([
    { ad: ATOLYE_SOZLUK[dil].anaSayfa, yol: dil === "tr" ? "" : `/${dil}` },
    { ad: AD(s, dil), yol: yol(dil, YOL[s]) },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([kirinti, ...sema]) }}
      />
      <Cursor />
      <Goz />
      <div className="gutter relative z-[4]">
        <Menu dil={dil} waHref={wa(dil)} yollar={ucYol(YOL[s])} />
      </div>
      <main lang={dil}>
        {children}
        <Konusalim dil={dil} />
      </main>
      <Footer dil={dil} />
    </>
  );
}

export async function HizmetlerSayfasi({ dil }: { dil: DilKodu }) {
  const isler = await getAtolye();
  return (
    <Kabuk
      s="hizmet"
      dil={dil}
      sema={hizmetler.map((h) => ({
        "@context": "https://schema.org",
        "@type": "Service",
        name: h.ad[dil],
        description: h.metin[dil],
        url: `${site.url}${yol(dil, YOL.hizmet)}#${h.kod}`,
        provider: { "@id": `${site.url}/#kurum` },
        serviceType: h.ad[dil],
      }))}
    >
      <Hizmetler dil={dil} ayrinti isler={isler} />
    </Kabuk>
  );
}

export async function OriginalsSayfasi({ dil }: { dil: DilKodu }) {
  const isler = await getAtolye();
  return (
    <Kabuk s="originals" dil={dil}>
      <Originals dil={dil} isler={isler} sayfa />
    </Kabuk>
  );
}

export async function ProjelerSayfasi({ dil }: { dil: DilKodu }) {
  const projeler = projeleriCevir(await getProjects(), dil);
  const t = STUDYO[dil].projeler;
  return (
    <Kabuk
      s="projeler"
      dil={dil}
      sema={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: projeler.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: p.url,
          })),
        },
      ]}
    >
      <section className="pr">
        <div className="gutter at-bas">
          <h1 className="display at-dev">
            {t.baslik.map((s, i) => (
              <span key={s}>
                <span>{i ? s : `${s} `}</span>
              </span>
            ))}
          </h1>
          <p className="at-giris">{t.metin}</p>
        </div>
        <ul className="gutter pr-liste">
          {projeler.map((p) => (
            <li key={p.id ?? p.url}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                <h2 className="display pr-ad">{p.title}</h2>
                <p className="pr-aciklama">{p.description}</p>
                <span className="pr-bilgi">
                  <span>{p.category}</span>
                  <span>{prettyHost(p.url)} ↗</span>
                </span>
                <span className="pr-gorsel">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mockupSrc(p.image_url).masa}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Kabuk>
  );
}
