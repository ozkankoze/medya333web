"use client";

import { useEffect, useState } from "react";
import { kampanyaOku, type KampanyaIcerik } from "@/lib/kampanya";

/**
 * UTM kampanyasına göre kişiselleşen hero başlığı.
 *
 * Sunucuda (ve JS kapalıyken) GENEL içerik render edilir — arama motorları
 * bunu görür. Tarayıcıda, bilinen bir ?utm_campaign varsa başlık, açıklama ve
 * etiket o fuara göre değişir. Resmi iş ortaklığı iddia edilmez.
 */

const VARSAYILAN: KampanyaIcerik = {
  etiket: "Fuar Çözümleri",
  baslik: "Fuar yatırımınızı dijital satış fırsatına dönüştürün.",
  aciklama:
    "Fuar öncesinde, sırasında ve sonrasında müşterilerinize ulaşmanızı kolaylaştıran kurumsal web siteleri, dijital ürün katalogları ve QR'lı online teklif sistemleri geliştiriyoruz.",
};

export default function HeroKampanya() {
  const [ic, setIc] = useState<KampanyaIcerik>(VARSAYILAN);
  const [kampanyali, setKampanyali] = useState(false);

  useEffect(() => {
    const k = kampanyaOku();
    if (!k) return;
    setIc(k.icerik);
    setKampanyali(true);
    try {
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
        "event",
        "fair_campaign_view",
        { campaign: k.anahtar }
      );
    } catch {
      /* analitik yoksa sorun değil */
    }
  }, []);

  return (
    <>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#3B6EF0]/40 bg-[#3B6EF0]/10 px-3.5 py-1.5 text-[12.5px] font-medium text-[#9fb2f3]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#3B6EF0]" />
        {ic.etiket}
      </span>
      <h1 className="display mt-6 text-[clamp(2.5rem,6.4vw,4.8rem)]">{ic.baslik}</h1>
      <p className="mt-7 max-w-[52ch] text-[16.5px] leading-[1.65] text-[#c9c7c4] lg:text-[18px]">
        {ic.aciklama}
      </p>
      {kampanyali && (
        <p className="mt-4 text-[13px] text-mute">
          Medya333 bağımsız dijital çözüm sağlayıcısıdır.
        </p>
      )}
    </>
  );
}
