import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import AcikAtolye from "@/components/atolye/AcikAtolye";
import Disiplinler from "@/components/studyo/Hizmetler";
import HizmetAlani from "@/components/studyo/HizmetAlani";
import Originals from "@/components/studyo/Originals";
import Hizmetler from "@/components/Hizmetler";
import Surec from "@/components/Surec";
import Sss from "@/components/Sss";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";
import { getAtolye } from "@/lib/atolye";
import type { HizmetKodu } from "@/lib/hizmetler";

/**
 * Türkçe ana sayfanın gövdesi. "/" ve "/hizmetler/<slug>" aynı gövdeyi
 * kullanır; `kod` verilirse sayfa o hizmet açık halde başlar.
 */
export default async function AnaSayfa({ kod }: { kod?: HizmetKodu }) {
  const isler = await getAtolye();
  return (
    <>
      <Cursor />
      <main>
        <Hero hizmette={!!kod} />
        <HizmetAlani dil="tr" kod={kod}>
          <AcikAtolye dil="tr" secili bolum="devam" />
          <Disiplinler dil="tr" />
          <AcikAtolye dil="tr" secili bolum="tamam" />
          <Originals dil="tr" isler={isler} />
          <Hizmetler />
          <Surec />
          <Sss />
          <Chat />
        </HizmetAlani>
      </main>
      <Footer />
    </>
  );
}
