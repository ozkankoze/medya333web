import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import { getAtolye } from "@/lib/atolye";
import type { DilKodu } from "@/lib/diller";
import { ATOLYE_SOZLUK, atolyeDilleri, atolyeYolu, cevir, LOCALE } from "@/lib/atolye-dil";
import { kirintiSemasi } from "@/lib/seo";
import { site } from "@/lib/site";
import AcikAtolye from "./AcikAtolye";
import ProjeDetay from "./ProjeDetay";
import UstCubuk, { Konusalim } from "./UstCubuk";

/**
 * Üç dilin sayfaları aynı gövdeyi kullanır. app/ altındaki dosyalar yalnızca
 * dili söyler: app/atolye, app/en/atolye, app/bs/atolye.
 */

export function listeMeta(dil: DilKodu): Metadata {
  const { meta } = ATOLYE_SOZLUK[dil];
  return {
    title: meta.baslik,
    description: meta.aciklama,
    alternates: { canonical: atolyeYolu(dil), languages: atolyeDilleri() },
    openGraph: {
      type: "website",
      locale: LOCALE[dil],
      url: atolyeYolu(dil),
      siteName: site.name,
      title: meta.baslik,
      description: meta.aciklama,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
  };
}

export async function detayMeta(dil: DilKodu, slug: string): Promise<Metadata> {
  const p = (await getAtolye()).find((x) => x.slug === slug);
  if (!p) return {};
  const baslik = p.seo ? cevir(p.seo.baslik, dil) : `${p.ad}: ${cevir(p.hizmet, dil)}`;
  const aciklama = cevir(p.seo?.aciklama ?? p.ozet, dil);
  const gorsel = p.seo?.gorsel || p.sahne || p.kapak;
  // Özel paylaşım görseli her zaman 1200×630 hazırlanır.
  const olcu = p.seo?.gorsel ? { width: 1200, height: 630 } : {};
  return {
    title: baslik,
    description: aciklama,
    alternates: { canonical: atolyeYolu(dil, slug), languages: atolyeDilleri(slug) },
    openGraph: {
      type: "article",
      locale: LOCALE[dil],
      url: atolyeYolu(dil, slug),
      siteName: site.name,
      title: baslik,
      description: aciklama,
      images: gorsel ? [{ url: gorsel, alt: p.ad, ...olcu }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: baslik,
      description: aciklama,
      images: gorsel ? [gorsel] : undefined,
    },
  };
}

export async function detayYollari() {
  return (await getAtolye()).map((p) => ({ slug: p.slug }));
}

export function ListeSayfasi({ dil }: { dil: DilKodu }) {
  const t = ATOLYE_SOZLUK[dil];
  const kirinti = kirintiSemasi([
    { ad: t.anaSayfa, yol: dil === "tr" ? "" : `/${dil}` },
    { ad: t.atolye, yol: atolyeYolu(dil) },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kirinti) }}
      />
      <Cursor />
      <UstCubuk dil={dil} />
      <main>
        <AcikAtolye dil={dil} />
        <Konusalim dil={dil} />
      </main>
      <Footer dil={dil} />
    </>
  );
}

export { ProjeDetay };
