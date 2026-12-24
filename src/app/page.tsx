import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import AcikAtolye from "@/components/atolye/AcikAtolye";
import Disiplinler from "@/components/studyo/Hizmetler";
import Originals from "@/components/studyo/Originals";
import Hizmetler from "@/components/Hizmetler";
import Surec from "@/components/Surec";
import Sss from "@/components/Sss";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";
import { faqs } from "@/lib/content";
import { sssSemasi } from "@/lib/seo";
import { getAtolye } from "@/lib/atolye";

export const revalidate = 60;

export default async function Home() {
  const isler = await getAtolye();

  /**
   * ⚠️ FAQPage ŞEMASI SAYFADA ÜRETİLİR, bileşenin içinde değil: aynı
   * sayfada iki FAQPage bulunması doğrulama hatası verir.
   *
   * ⚠️ ProfessionalService şeması burada TEKRARLANMAZ — o, layout.tsx
   * içinde bütün sayfalara tek seferde konuyor.
   */
  const sss = sssSemasi(faqs);

  return (
    <>
      <Cursor />
      <main>
        <Hero />
        <AcikAtolye dil="tr" secili bolum="devam" />
        <Disiplinler dil="tr" />
        <AcikAtolye dil="tr" secili bolum="tamam" />
        <Originals dil="tr" isler={isler} />
        <Hizmetler />
        <Surec />
        <Sss />
        <Chat />
      </main>
      <Footer />
      {sss && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sss) }}
        />
      )}
    </>
  );
}
