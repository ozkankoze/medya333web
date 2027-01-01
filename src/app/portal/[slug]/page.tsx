import type { CSSProperties } from "react";
import Cerceve from "../Cerceve";
import { Devam, GorevSatiri, guncelAsama } from "../Parcalar";
import { onaylar, plan, raporlar } from "@/lib/portal/veri";
import { DURUM_ADI, ilerleme } from "@/lib/portal/tur";
import { aralikYaz, bugun, gunYaz, kalanYaz, zamanYaz } from "@/lib/portal/tarih";

export default function GenelBakis({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Cerceve
      params={params}
      ic={async (p) => {
        const [asamalar, rapor, onay] = await Promise.all([plan(p.id), raporlar(p.id), onaylar(p.id)]);
        const i = ilerleme(asamalar.flatMap((a) => a.gorevler.map((g) => g.durum)));
        const kalan = kalanYaz(p.baslangic, p.teslim);
        const b = bugun();
        const siradaki = rapor.find((r) => !r.yayinda && r.tarih >= b) ?? rapor.find((r) => !r.yayinda);
        const simdi = guncelAsama(asamalar);
        const bekleyen = onay.filter((o) => o.durum === "bekliyor");
        const bilgi: [string, string][] = [
          ["Başlangıç", gunYaz(p.baslangic)],
          ["Hedef teslim", gunYaz(p.teslim)],
          ["Kalan süre", `${kalan.sayi} ${kalan.metin}`],
          ["Sıradaki haftalık rapor", siradaki ? gunYaz(siradaki.tarih) : "Planlı rapor yok"],
          ["Sürüm", p.surum || "Belirlenmedi"],
          ["Platform", p.platformlar || "Belirlenmedi"],
          ["Proje türü", p.tur || "Belirlenmedi"],
          ...(p.ekranYonu ? [["Ekran yönü", p.ekranYonu] as [string, string]] : []),
          ["Son güncelleme", p.sonGuncelleme ? zamanYaz(p.sonGuncelleme) : "Henüz güncelleme yok"],
        ];
        let n = 0;
        return (
          <>
            {p.kapakId && (
              <div className="prt-kapak">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/${p.slug}/kapak`} alt={`${p.ad} konsept görseli`} />
                <span className="konsept">{p.konseptEtiketi}</span>
              </div>
            )}
            <div className="prt-baslik">
              <div>
                <h1>{p.ad}</h1>
                <p className="mt-3 text-[18px]">{p.asama}</p>
                {p.kapsam && <p className="mt-3 max-w-[68ch] whitespace-pre-line">{p.kapsam}</p>}
              </div>
              <p><span className="soluk">Güncel durum: </span><strong className="font-medium">{DURUM_ADI[p.durum]}</strong></p>
            </div>

            <section className="prt-ilerleme" aria-labelledby="ilerleme">
              <h2 id="ilerleme" className="sr-only">Genel ilerleme</h2>
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                <p className="sayi">%{i.yuzde}</p>
                <p className="max-w-[34ch]"><strong className="font-medium">{i.toplam} görevden {i.biten} tanesi tamamlandı.</strong> <span className="soluk">Oran, yalnızca tamamlanan görevlerden hesaplanır.</span></p>
              </div>
              <div className="prt-adimlar" role="img" aria-label={`${i.toplam} görevden ${i.biten} tanesi tamamlandı`}>
                {asamalar.map((a) => (
                  <span key={a.id} style={{ flex: a.gorevler.length }} title={a.ad}>
                    {a.gorevler.map((g) => <i key={g.id} data-d={g.durum} style={{ "--n": n++ } as CSSProperties} />)}
                  </span>
                ))}
              </div>
              <dl className="prt-bilgi">{bilgi.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </section>

            <div className="prt-iki">
              {simdi && (
                <section>
                  <h2>{simdi.baslangic > b ? "İlk sırada" : "Bu hafta"}</h2>
                  <p className="soluk mb-5 mt-2">{simdi.ad}, {aralikYaz(simdi.baslangic, simdi.bitis)}</p>
                  <ul className="prt-liste">{simdi.gorevler.map((g) => <GorevSatiri key={g.id} g={g} />)}</ul>
                  <Devam href={`/${p.slug}/takvim`}>Tüm takvimi gör</Devam>
                </section>
              )}
              <section>
                <h2>Onayınızı bekleyenler</h2>
                {bekleyen.length ? (
                  <ul className="prt-liste mt-5">{bekleyen.map((o) => <li key={o.id} style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}><span>{o.baslik}</span><span className="durum">Sürüm {o.surumler[0]?.no}</span></li>)}</ul>
                ) : (
                  <p className="soluk mt-4">Şu an karar vermeniz gereken bir çalışma yok.</p>
                )}
                <Devam href={`/${p.slug}/onaylar`}>Onay ve revizelere git</Devam>
              </section>
            </div>
          </>
        );
      }}
    />
  );
}
