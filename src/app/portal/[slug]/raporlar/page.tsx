import Cerceve from "../../Cerceve";
import { Baslik, Bos, DosyaKarti } from "../../Parcalar";
import Simge from "../../Simge";
import { raporlar } from "@/lib/portal/veri";
import { gunYaz } from "@/lib/portal/tarih";

export default function Raporlar({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Cerceve params={params} ic={async (p) => {
      const l = await raporlar(p.id);
      const son = l.filter((r) => r.yayinda).at(-1)?.id;
      return (
        <>
          <Baslik ad="Haftalık Raporlar">Her cuma yazılı ve görsel olarak yayınlanır.</Baslik>
          {!l.length && <Bos>Planlanmış rapor yok.</Bos>}
          {l.map((r) =>
            r.yayinda ? (
              <details key={r.id} className="prt-hafta" open={r.id === son}>
                <summary>
                  <span><span className="block text-[18px] font-medium">{r.baslik}</span><span className="soluk kucuk">{gunYaz(r.tarih)}</span></span>
                  <span className="durum" data-d="tamamlandi">Yayında</span><Simge ad="ok" />
                </summary>
                <div className="ic grid gap-7 pb-4 pt-2">
                  <p><strong className="font-medium">Genel ilerleme: %{r.ilerleme}</strong> <span className="soluk">(raporun yayınlandığı andaki oran)</span></p>
                  {([["Tamamlanan çalışmalar", r.yapilan], ["Devam eden çalışmalar", r.devam], ["Gelecek haftanın hedefleri", r.hedef], ["Onayınıza ihtiyaç duyulan konular", r.onayNotu]] as const).map(
                    ([b, m]) => m && <section key={b}><h3>{b}</h3><p className="metin mt-1">{m}</p></section>
                  )}
                  {r.dosyalar.length > 0 && (
                    <section><h3 className="mb-3">Görseller ve videolar</h3><div className="prt-galeri">{r.dosyalar.map((d) => <DosyaKarti key={d.id} d={d} slug={p.slug} etiket={p.konseptEtiketi} />)}</div></section>
                  )}
                </div>
              </details>
            ) : (
              <div key={r.id} className="prt-hafta flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-[18px]">
                <span><span className="block text-[18px] font-medium">{r.baslik}</span><span className="soluk kucuk">{gunYaz(r.tarih)}</span></span>
                <span className="soluk kucuk">Rapor henüz yayınlanmadı</span>
              </div>
            )
          )}
        </>
      );
    }} />
  );
}
