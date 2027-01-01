import Cerceve from "../../Cerceve";
import { Baslik, Bos, DosyaKarti } from "../../Parcalar";
import { dosyalar } from "@/lib/portal/veri";
import { GALERI, KATEGORILER } from "@/lib/portal/tur";

export default function Galeri({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Cerceve params={params} ic={async (p) => {
      const l = await dosyalar(p.id);
      const dolu = GALERI.filter((k) => l.some((d) => d.kategori === k));
      const eksik = GALERI.filter((k) => !dolu.includes(k));
      return (
        <>
          <Baslik ad="Görsel ve Video Galerisi">Görsele dokununca büyür. Konsept görselleri fikir aşamasını gösterir, oyunun son hali değildir.</Baslik>
          <div className="grid gap-12">
            {dolu.map((k) => (
              <section key={k}><h2 className="mb-5">{KATEGORILER[k]}</h2><div className="prt-galeri">{l.filter((d) => d.kategori === k).map((d) => <DosyaKarti key={d.id} d={d} slug={p.slug} etiket={p.konseptEtiketi} />)}</div></section>
            ))}
            {eksik.length > 0 && <Bos>{dolu.length ? "Henüz eklenmeyenler: " : "Galeriye henüz bir şey eklenmedi. Hazır oldukça burada göreceğiniz başlıklar: "}{eksik.map((k) => KATEGORILER[k]).join(", ")}.</Bos>}
          </div>
        </>
      );
    }} />
  );
}
