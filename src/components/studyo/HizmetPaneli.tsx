import type { DilKodu } from "@/lib/diller";
import type { AtolyeProje } from "@/lib/atolye";
import type { Project } from "@/lib/projects";
import { ATOLYE_SOZLUK, cevir } from "@/lib/atolye-dil";
import { projeleriCevir } from "@/lib/proje-ceviri";
import { wa, type Hizmet } from "@/lib/hizmetler";
import { EK_ICERIK } from "@/lib/hizmet-detay";
import { ilgiliYazilar } from "@/lib/blog";
import { Anlatim, Baglantilar, Sorular, Surec, Teklif, Teslim } from "@/components/hizmet/Bolumler";
import { STUDYO } from "@/lib/studyo-dil";
import Goz from "@/components/atolye/Goz";
import Sahne from "@/components/atolye/Sahne";
import Tezgah from "@/components/atolye/Tezgah";
import { Konusalim } from "@/components/atolye/UstCubuk";
import { Film } from "@/components/atolye/Video";
import { gosterilecek, HizmetSahnesi, ONE_CIKAN, sade, SITELER } from "./Hizmetler";
import ProjeListesi from "./ProjeListesi";
import "@/components/atolye/atolye.css";
import "./studyo.css";

const sirasi = (ad: string) => {
  const i = ONE_CIKAN.indexOf(ad);
  return i < 0 ? ONE_CIKAN.length : i;
};

/**
 * Tek bir hizmetin sayfası: sahne, yapılan işler, atölyedeki projeler,
 * tanıtım filmleri, yayındaki siteler ve o hizmetin iletişim düğmesi.
 * Hepsi sitede zaten bulunan verilerden kurulur; içeriği olmayan bölüm çıkmaz.
 */
export default async function HizmetPaneli({
  h,
  dil,
  isler,
  siteler,
  duzey,
}: {
  h: Hizmet;
  dil: DilKodu;
  isler: AtolyeProje[];
  siteler: Project[];
  /** Hizmetin kendi adresinde iddia sayfanın ana başlığıdır. */
  duzey: "h1" | "h2";
}) {
  const t = STUDYO[dil].hizmet;
  const a = ATOLYE_SOZLUK[dil];
  const ilgili = gosterilecek(isler, h.kod);
  // Boydan boya duran iş başa geçer; tek kalan dikey kart künyesini yanına alır.
  const devam = ilgili
    .filter((p) => p.durum === "devam")
    .sort((x, y) => Number(y.boy === "tam") - Number(x.boy === "tam"));
  const yalniz = !devam.some((p) => p.boy === "yatay");
  const tamam = ilgili.filter((p) => p.durum === "tamam");
  // AI filmlerin tamamı zaten sahnede, sesli oynatıcıyla duruyor.
  const filmler =
    h.kod === "film"
      ? []
      : ilgili.flatMap((p) =>
          p.medya.filter((m) => m.tur === "film").map((m) => ({ ...m, proje: p.ad }))
        );
  const gorulen = new Set(ilgili.map((p) => sade(p.ad)));
  const olur = SITELER[h.kod];
  const liste = olur
    ? projeleriCevir(
        siteler
          .filter((p) => olur(p) && !gorulen.has(sade(p.title)) && p.title !== "Stoicum")
          // Öne çıkanlar başta, kalanlar kendi sırasında.
          .sort((x, y) => sirasi(x.title) - sirasi(y.title)),
        dil
      )
    : [];

  // Kendi adresinde bölüm başlıkları h1'in altında h2 olur.
  const Baslik = duzey === "h1" ? "h2" : "h3";
  // Ayrıntılı bölümler yalnızca Türkçe hizmet sayfasında; sekmede açılınca çizilmez.
  const ek = duzey === "h1" && dil === "tr" ? EK_ICERIK[h.kod] : null;
  const yazilar = ek ? await ilgiliYazilar(h.slug, ek.yazilar) : [];

  return (
    <div className="at hz hz-uzun" lang={dil}>
      <Goz />
      <section className={`hz-kare hz-${h.kod}`}>
        <HizmetSahnesi h={h} dil={dil} sesli hemen={duzey === "h1"} duzey={duzey} />
      </section>

      <section className="gutter hz-ek">
        <Baslik>{t.kapsam}</Baslik>
        <ul>
          {h.kapsam[dil].map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </section>

      {ilgili.length > 0 && (
        <section className="hs-isler">
          <Baslik className="gutter display hs-baslik">{t.ornekler}</Baslik>
          {devam.length > 0 && (
            <ul className={`gutter tz-izgara ${yalniz ? "tz-yalniz" : ""}`}>
              {devam.map((p) => (
                <Tezgah key={p.slug} p={p} dil={dil} ozetli />
              ))}
            </ul>
          )}
          {tamam.length > 0 && (
            <ul className="sh-akis">
              {tamam.map((p) => (
                <Sahne key={p.slug} p={p} dil={dil} />
              ))}
            </ul>
          )}
        </section>
      )}

      {filmler.length > 0 && (
        <section className="gutter hs-filmler md-filmler">
          {filmler.map((m) => (
            <figure key={m.src}>
              <div className="md-film">
                <Film
                  src={m.src}
                  poster={m.poster ?? ""}
                  alt={`${m.proje}: ${cevir(m.aciklama, dil)}`}
                  ac={a.filmiAc}
                />
              </div>
              <figcaption>
                {m.proje}. {cevir(m.aciklama, dil)}
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      {liste.length > 0 && (
        <section className="hs-siteler">
          <Baslik className="gutter display hs-baslik">
            {STUDYO[dil].projeler.baslik.join(" ")}
          </Baslik>
          <ProjeListesi projeler={liste} duzey="h3" />
        </section>
      )}

      {ek && (
        <>
          <Anlatim bolumler={ek.bolumler} />
          <Surec adimlar={ek.surec} />
          <Teslim maddeler={ek.teslim} />
          <Sorular sss={ek.sss} />
          <Baglantilar ilgili={ek.ilgili} yazilar={yazilar} />
          <Teklif hizmet={h.ad.tr} waHref={wa("tr", h.kod)} />
        </>
      )}

      <Konusalim dil={dil} tur={h.kod} />
    </div>
  );
}
