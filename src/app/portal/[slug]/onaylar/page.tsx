import Cerceve from "../../Cerceve";
import { Baslik, Bos, DosyaKarti } from "../../Parcalar";
import { onaylar } from "@/lib/portal/veri";
import { ONAY_DURUMU, type Surum } from "@/lib/portal/tur";
import { zamanYaz } from "@/lib/portal/tarih";
import YanitFormu from "./YanitFormu";

const TUR = { onay: "Onay", revize: "Revize isteği", yorum: "Yorum" } as const;

function SurumIci({ s, slug, etiket }: { s: Surum; slug: string; etiket: string }) {
  return (
    <div className="grid gap-6">
      <p className="soluk kucuk">{zamanYaz(s.zaman)} tarihinde sunuldu</p>
      {s.notu && <p className="metin">{s.notu}</p>}
      {s.dosyalar.length > 0 && <div className="prt-galeri">{s.dosyalar.map((d) => <DosyaKarti key={d.id} d={d} slug={slug} etiket={etiket} />)}</div>}
      {s.yanitlar.length > 0 && (
        <div>{s.yanitlar.map((y) => (
          <div key={y.id} className="prt-yanit" data-k={y.kimden}>
            <p className="kucuk"><strong className="font-medium">{y.kimden === "ajans" ? "Medya333" : "Siz"}</strong> <span className="soluk">{TUR[y.tur]}, {zamanYaz(y.zaman)}</span></p>
            <p className="metin">{y.metin || "Bu sürüm onaylandı."}</p>
          </div>
        ))}</div>
      )}
    </div>
  );
}

export default function Onaylar({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Cerceve params={params} ic={async (p) => {
      const l = await onaylar(p.id);
      return (
        <>
          <Baslik ad="Onay ve Revizeler">Onayınıza sunulan çalışmaları inceleyin; onaylayın, revize isteyin ya da yorum yazın. Kararlar tarih ve saatiyle saklanır.</Baslik>
          {!l.length && <Bos>Onayınıza sunulan bir çalışma henüz yok. Hazır olduğunda burada göreceksiniz.</Bos>}
          {l.map((o) => {
            const [son, ...eski] = o.surumler;
            if (!son) return null;
            return (
              <article key={o.id} className="prt-kart" id={o.id}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h2>{o.baslik}</h2>
                  <p className="durum" data-d={o.durum === "onaylandi" ? "tamamlandi" : o.durum === "bekliyor" ? "onay" : ""}>{ONAY_DURUMU[o.durum]}, sürüm {son.no}</p>
                </div>
                {o.aciklama && <p className="metin soluk mb-5">{o.aciklama}</p>}
                <SurumIci s={son} slug={p.slug} etiket={p.konseptEtiketi} />
                {o.durum !== "kapali" && <YanitFormu key={`${son.id}-${o.durum}`} slug={p.slug} surum={son.id} karar={o.durum === "bekliyor"} />}
                {eski.length > 0 && (
                  <details className="mt-7 border-t border-[var(--cizgi)] pt-5">
                    <summary className="bag w-fit">Önceki sürümler ({eski.length})</summary>
                    <div className="mt-6 grid gap-10">{eski.map((s) => (
                      <section key={s.id}><h3 className="mb-2">Sürüm {s.no}{s.karar && <span className="soluk"> ({s.karar === "onay" ? "onaylandı" : "revize istendi"}, {zamanYaz(s.kararZamani!)})</span>}</h3><SurumIci s={s} slug={p.slug} etiket={p.konseptEtiketi} /></section>
                    ))}</div>
                  </details>
                )}
              </article>
            );
          })}
        </>
      );
    }} />
  );
}
