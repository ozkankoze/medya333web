import Cerceve from "../../Cerceve";
import { Baslik, Bos, guncelAsama, Hafta } from "../../Parcalar";
import { plan } from "@/lib/portal/veri";

export default function Takvim({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Cerceve params={params} ic={async (p) => {
      const l = await plan(p.id);
      const simdi = guncelAsama(l)?.id;
      return (
        <>
          <Baslik ad="Geliştirme Takvimi">Haftaya dokunun, o haftanın görevleri açılsın. Biten görevler yeşil tikle görünür.</Baslik>
          {l.length ? l.map((a) => <Hafta key={a.id} a={a} acik={a.id === simdi} />) : <Bos>Takvim henüz eklenmedi.</Bos>}
        </>
      );
    }} />
  );
}
