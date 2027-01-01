import AnaSayfa from "@/components/AnaSayfa";
import { faqs } from "@/lib/content";
import { sssSemasi } from "@/lib/seo";

export const revalidate = 3600;

export default function Home() {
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
      <AnaSayfa />
      {sss && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sss) }}
        />
      )}
    </>
  );
}
