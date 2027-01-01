import Link from "next/link";
import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Goz from "@/components/atolye/Goz";
import { Konusalim } from "@/components/atolye/UstCubuk";
import { getAtolye } from "@/lib/atolye";
import { ATOLYE_SOZLUK, LOCALE } from "@/lib/atolye-dil";
import type { DilKodu } from "@/lib/diller";
import { hizmetler, hizmetYolu, wa } from "@/lib/hizmetler";
import { getProjects } from "@/lib/projects-db";
import { projeleriCevir } from "@/lib/proje-ceviri";
import { hizmetGruplari, hizmetYoluSlug } from "@/lib/hizmet-rehberi";
import { kirintiSemasi } from "@/lib/seo";
import { site } from "@/lib/site";
import { STUDYO, ucYol, yol } from "@/lib/studyo-dil";
import Hizmetler from "./Hizmetler";
import Menu from "./Menu";
import Originals from "./Originals";
import ProjeListesi, { GrafikListesi } from "./ProjeListesi";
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
  const [isler, siteler] = await Promise.all([getAtolye(), getProjects()]);
  return (
    <Kabuk
      s="hizmet"
      dil={dil}
      sema={hizmetler.map((h) => ({
        "@context": "https://schema.org",
        "@type": "Service",
        name: h.ad[dil],
        description: h.metin[dil],
        url: `${site.url}${hizmetYolu(dil, h.kod)}`,
        provider: { "@id": `${site.url}/#kurum` },
        serviceType: h.ad[dil],
      }))}
    >
      <Hizmetler dil={dil} ayrinti isler={isler} siteler={siteler} />
      {dil === "tr" && <HizmetDizini />}
    </Kabuk>
  );
}

/** Türkçe hizmet sayfalarının tam listesi. */
function HizmetDizini() {
  return (
    <section id="tum-hizmetler" className="gutter relative z-[2] border-t border-[var(--line)] py-14 lg:py-20">
      <h2 className="display text-[clamp(2.2rem,6vw,4.4rem)]">Bütün hizmetler</h2>
      <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-2">
        {hizmetGruplari.map((g) => (
          <div key={g.ad}>
            <h3 className="text-[17px] font-medium text-mute">{g.ad}</h3>
            <ul className="mt-4 border-t border-[var(--line)]">
              {g.hizmetler.map((h) => (
                <li key={h.slug} className="border-b border-[var(--line)]">
                  <a href={hizmetYoluSlug(h.slug)} className="block py-4 transition-[padding] duration-300 lg:hover:pl-2.5">
                    <span className="block text-[18px] text-chalk">{h.ad}</span>
                    <span className="mt-1 block max-w-[54ch] text-[15px] leading-[1.55] text-mute">{h.kisa}</span>
                  </a>
                </li>
              ))}
              {g.ad.startsWith("Web") && (
                <li className="border-b border-[var(--line)]">
                  <Link href="/fuar-cozumleri" className="block py-4 transition-[padding] duration-300 lg:hover:pl-2.5">
                    <span className="block text-[18px] text-chalk">Fuar Çözümleri ve Dijital Katalog</span>
                    <span className="mt-1 block max-w-[54ch] text-[15px] leading-[1.55] text-mute">
                      Fuara katılan firmalar için site, katalog ve QR kodlu yönlendirme.
                    </span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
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
  const [siteler, isler] = await Promise.all([getProjects(), getAtolye()]);
  const projeler = projeleriCevir(siteler, dil);
  const grafik = isler.filter((p) => p.tur === "grafik" && p.durum === "tamam");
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
        <ProjeListesi projeler={projeler} />
        {grafik.length > 0 && (
          <section id="grafik-tasarim" className="pr-tur">
            <div className="gutter">
              <h2 className="display">{t.grafik.baslik}</h2>
              <p className="at-giris">{t.grafik.metin}</p>
            </div>
            <GrafikListesi isler={grafik} dil={dil} />
          </section>
        )}
      </section>
    </Kabuk>
  );
}
