import type { CSSProperties, ReactNode } from "react";
import { notFound } from "next/navigation";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import { getAtolye, type AtolyeProje, type Medya } from "@/lib/atolye";
import type { DilKodu } from "@/lib/diller";
import { ATOLYE_SOZLUK, atolyeYolu, cevir, yuzde } from "@/lib/atolye-dil";
import { gorselSemasi, kirintiSemasi } from "@/lib/seo";
import { hizmetYoluSlug, tumHizmetler } from "@/lib/hizmet-rehberi";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { STUDYO, yol } from "@/lib/studyo-dil";
import Galeri from "./Galeri";
import Goz from "./Goz";
import Gorsel from "./Gorsel";
import Gunluk from "./Gunluk";
import { cizgiStili, Kadraj } from "./Tezgah";
import UstCubuk, { Konusalim } from "./UstCubuk";
import { Dongu, Film } from "./Video";
import "./atolye.css";

/** Yan yana gelen aynı tür malzemeleri tek sahnede toplar. */
function grupla(medya: Medya[]) {
  const g: Medya[][] = [];
  for (const m of medya) {
    const son = g[g.length - 1];
    if (son && son[0].tur === m.tur) son.push(m);
    else g.push([m]);
  }
  return g;
}

function Malzemeler({ p, dil }: { p: AtolyeProje; dil: DilKodu }) {
  const t = ATOLYE_SOZLUK[dil];
  const alt = (m: Medya) => `${p.ad}: ${cevir(m.aciklama, dil)}`;
  const kare = (m: Medya, ic: ReactNode, sinif?: string) => (
    <figure key={m.src} className={sinif}>
      {ic}
      <figcaption>{cevir(m.aciklama, dil)}</figcaption>
    </figure>
  );
  // Reklam filmlerinde kısa kesitler kartta zaten dönüyor; detayda filmin
  // tamamı var, aynı görüntü iki kez gösterilmez.
  const liste =
    p.boy === "film" ? p.medya.filter((m) => m.tur !== "dongu") : p.medya;

  return (
    <div className="gutter md">
      {grupla(liste).map((g, gi) => {
        switch (g[0].tur) {
          case "galeri":
            return (
              <Galeri
                key={gi}
                t={t.galeri}
                kareler={g.map((m) => ({
                  src: m.src,
                  alt: m.alt ? cevir(m.alt, dil) : alt(m),
                  yazi: cevir(m.aciklama, dil),
                }))}
              />
            );
          case "ekran":
          case "dongu":
            return g.map((m, i) =>
              kare(
                m,
                <div className="md-pencere">
                  <div className="md-oran">
                    {m.tur === "dongu" ? (
                      <Dongu
                        src={m.src}
                        poster={m.poster ?? ""}
                        alt={alt(m)}
                        sizes="(min-width: 900px) 80vw, 100vw"
                        oynat={t.oynat}
                        durdur={t.durdur}
                      />
                    ) : (
                      <Gorsel
                        src={m.src}
                        alt={alt(m)}
                        sizes="(min-width: 900px) 80vw, 100vw"
                      />
                    )}
                  </div>
                </div>,
                `md-ekran ${(gi + i) % 2 ? "sag" : ""}`
              )
            );
          case "genis":
            return (
              <div className="md-genisler" key={gi}>
                {g.map((m) =>
                  kare(
                    m,
                    <div className="md-oran">
                      <Gorsel
                        src={m.src}
                        alt={alt(m)}
                        sizes="(min-width: 900px) 86vw, 100vw"
                      />
                    </div>
                  )
                )}
              </div>
            );
          case "telefon":
            return (
              <div className="md-telefonlar" key={gi}>
                {g.map((m) =>
                  kare(
                    m,
                    <div className="md-telefon">
                      <Gorsel src={m.src} alt={alt(m)} />
                    </div>
                  )
                )}
              </div>
            );
          case "film":
            return (
              <div className="md-filmler" key={gi}>
                {g.map((m) =>
                  kare(
                    m,
                    <div className="md-film">
                      <Film
                        src={m.src}
                        poster={m.poster ?? ""}
                        alt={alt(m)}
                        ac={t.filmiAc}
                      />
                    </div>
                  )
                )}
              </div>
            );
        }
      })}
    </div>
  );
}

export default async function ProjeDetay({
  slug,
  dil,
}: {
  slug: string;
  dil: DilKodu;
}) {
  const hepsi = await getAtolye();
  const i = hepsi.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = hepsi[i];
  const sonraki = hepsi[(i + 1) % hepsi.length];
  const t = ATOLYE_SOZLUK[dil];
  const ev = dil === "tr" ? "/" : `/${dil}`;

  const kirinti = kirintiSemasi([
    { ad: t.anaSayfa, yol: ev === "/" ? "" : ev },
    { ad: t.atolye, yol: atolyeYolu(dil) },
    { ad: p.ad, yol: atolyeYolu(dil, p.slug) },
  ]);
  const is = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.ad,
    description: cevir(p.ozet, dil),
    url: `${site.url}${atolyeYolu(dil, p.slug)}`,
    inLanguage: dil,
    image: [
      p.kapak && { src: p.kapak, aciklama: cevir(p.gorselNotu ?? p.ozet, dil) || p.ad },
      ...p.medya
        .filter((m) => m.tur === "galeri" || m.tur === "genis" || m.tur === "ekran")
        .map((m) => ({ src: m.src, aciklama: cevir(m.alt ?? m.aciklama, dil) || p.ad })),
    ]
      .filter((g): g is { src: string; aciklama: string } => Boolean(g))
      .filter((g, k, l) => l.findIndex((x) => x.src === g.src) === k)
      .slice(0, 8)
      .map(gorselSemasi),
    creator: { "@id": `${site.url}/#kurum` },
    creativeWorkStatus:
      p.durum === "devam" ? "In progress" : p.tur === "grafik" ? "Completed" : "Published",
    ...(p.baglantilar.length ? { sameAs: p.baglantilar.map((b) => b.url) } : {}),
  };

  const ilgili = tumHizmetler.filter((h) => p.hizmetler?.includes(h.slug));

  // Uzun adlar tek satıra sığacak puntoya iner.
  const vw = Math.min(15.5, 200 / Math.max(p.ad.length, 1)).toFixed(1);

  return (
    <>
      <JsonLd veri={[kirinti, is]} />
      <Cursor />
      <div className="at pd" lang={dil} style={{ "--renk": p.renk } as CSSProperties}>
        <Goz />
        <UstCubuk dil={dil} slug={p.slug} tur={p.tur} />
        <main>
          <div className="gutter pd-ust">
            <nav className="mono pd-yol" aria-label={t.atolye}>
              <a href={atolyeYolu(dil)}>{t.atolye}</a>
              <span aria-hidden>/</span>
              {p.kategori === "original" ? (
                <a href={yol(dil, "/originals")} lang="en">{STUDYO[dil].originals.kategori}</a>
              ) : (
                <span>{STUDYO[dil].originals.musteri}</span>
              )}
            </nav>
            <h1
              className="display pd-ad"
              style={{ "--vw": vw } as CSSProperties}
            >
              <span>
                <span>{p.ad}</span>
              </span>
            </h1>
          </div>

          {p.durum === "devam" ? (
            <div className="pd-kadraj" style={cizgiStili(p)}>
              <Kadraj p={p} dil={dil} genis oncelik sizes="100vw" />
            </div>
          ) : (
            <div
              className="sh-kadraj pd-acilis"
              style={{ viewTransitionName: `at-${p.slug}`, animation: "none" }}
            >
              {p.onizleme ? (
                <Dongu
                  src={p.onizleme}
                  poster={p.sahne || p.kapak}
                  alt={`${p.ad}, ${cevir(p.hizmet, dil)}`}
                  odak={p.odak}
                  oynat={t.oynat}
                  durdur={t.durdur}
                />
              ) : (
                <Gorsel
                  src={p.sahne || p.kapak}
                  alt={`${p.ad}, ${cevir(p.hizmet, dil)}`}
                  odak={p.odak}
                  oncelik
                />
              )}
            </div>
          )}
          {(p.gorselNotu?.tr || p.kapakSahne) && (
            <div className="gutter">
              <p className="pd-not">
                {p.gorselNotu?.tr ? cevir(p.gorselNotu, dil) : t.kapakNotu}
              </p>
            </div>
          )}

          <div className="gutter pd-bilgi">
            <dl>
              <div>
                <dt>{t.hizmet}</dt>
                <dd>{cevir(p.hizmet, dil)}</dd>
              </div>
              <div>
                <dt>{t.durum}</dt>
                <dd>
                  {p.durum === "devam"
                    ? `${t.uretiliyor}, ${yuzde(p.ilerleme, dil)}`
                    : p.durumMetni?.tr
                      ? cevir(p.durumMetni, dil)
                      : t.tamamlandi}
                </dd>
              </div>
              {p.kunye?.map((b) => (
                <div key={b.ad.tr}>
                  <dt>{cevir(b.ad, dil)}</dt>
                  <dd>{cevir(b.deger, dil)}</dd>
                </div>
              ))}
              {p.baglantilar.length > 0 && (
                <div>
                  <dt>{t.baglanti}</dt>
                  <dd>
                    {p.baglantilar.map((b) => (
                      <a key={b.url} href={b.url} target="_blank" rel="noopener noreferrer">
                        {b.ad} ↗
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
            <div>
              <p className="display pd-ozet">{cevir(p.ozet, dil)}</p>
              <div className="pd-metin">
                {cevir(p.metin, dil)
                  .split(/\n\s*\n/)
                  .filter(Boolean)
                  .map((x) => (
                    <p key={x.slice(0, 40)}>{x}</p>
                  ))}
              </div>
              {[
                [t.ihtiyac, p.ihtiyac],
                [t.cozum, p.cozum],
              ].map(([ad, m]) =>
                m && typeof m !== "string" && m.tr ? (
                  <section key={String(ad)} className="pd-kapsam pd-anlatim">
                    <h2 className="display">{String(ad)}</h2>
                    <p>{cevir(m, dil)}</p>
                  </section>
                ) : null
              )}
              {!!p.kapsam?.length && (
                <section className="pd-kapsam">
                  <h2 className="display">{t.kapsam}</h2>
                  <dl>
                    {p.kapsam.map((b) => (
                      <div key={b.ad.tr}>
                        <dt>{cevir(b.ad, dil)}</dt>
                        <dd>{cevir(b.deger, dil)}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
              {p.teslim?.tr && (
                <section className="pd-kapsam pd-anlatim">
                  <h2 className="display">{t.teslim}</h2>
                  <ul>
                    {cevir(p.teslim, dil)
                      .split("\n")
                      .filter(Boolean)
                      .map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                  </ul>
                </section>
              )}
            </div>
          </div>

          <Gunluk p={p} dil={dil} />

          {p.medya.length > 0 ? (
            <Malzemeler p={p} dil={dil} />
          ) : (
            <div className="gutter pd-bos">
              <p className="display">{t.bosBaslik}</p>
              <p>{t.bosMetin}</p>
            </div>
          )}

          {dil === "tr" && ilgili.length > 0 && (
            <nav className="gutter pd-hizmetler" aria-label="İlgili hizmetler">
              <h2 className="display">İlgili hizmetler</h2>
              <ul>
                {ilgili.map((h) => (
                  <li key={h.slug}>
                    <a href={hizmetYoluSlug(h.slug)}>{h.ad}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {sonraki.slug !== p.slug && (
            <nav className="gutter" aria-label={t.siradaki}>
              <a href={atolyeYolu(dil, sonraki.slug)} className="pd-siradaki">
                <span>{t.siradaki}</span>
                <strong className="display">{sonraki.ad}</strong>
              </a>
            </nav>
          )}
          <Konusalim dil={dil} tur={p.tur} />
        </main>
      </div>
      <Footer dil={dil} />
    </>
  );
}
