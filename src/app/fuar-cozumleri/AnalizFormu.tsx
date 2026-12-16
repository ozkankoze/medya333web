"use client";

import { useEffect, useRef, useState } from "react";
import { KAMPANYALAR } from "@/lib/kampanya";

/**
 * Ücretsiz ön analiz formu.
 *
 * /api/fuar ucuna gönderir (Neon `leads` + satis@medya333.com bildirimi).
 * UTM parametrelerini adresten okuyup birlikte yollar; başarıda dönüşüm
 * olayı (fair_analysis_form_submit) tetiklenir.
 */

const HIZMETLER = [
  "Kurumsal web sitesi",
  "Dijital ürün kataloğu",
  "QR kodlu katalog",
  "Fuara özel landing page",
  "Online teklif sistemi",
  "Çok dilli içerik",
  "Ziyaretçi analitiği",
];

const alanSinif =
  "w-full border border-[var(--line)] bg-[#0e0e13] px-3.5 py-2.5 text-[15px] text-chalk outline-none transition-colors placeholder:text-faint focus:border-[#3B6EF0]";

type Durum = "bos" | "gonderiliyor" | "tamam" | "hata";

export default function AnalizFormu() {
  const [secili, setSecili] = useState<string[]>([]);
  const [durum, setDurum] = useState<Durum>("bos");
  const [hata, setHata] = useState("");
  const [fuar, setFuar] = useState("");
  const utm = useRef<{ source: string; medium: string; campaign: string }>({
    source: "",
    medium: "",
    campaign: "",
  });

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const campaign = q.get("utm_campaign") || "";
      utm.current = {
        source: q.get("utm_source") || "",
        medium: q.get("utm_medium") || "",
        campaign,
      };
      // Bilinen bir fuar kampanyasıysa "Katılacağınız fuar" alanını önceden doldur.
      const k = KAMPANYALAR[campaign.toLowerCase().trim()];
      if (k) setFuar(k.etiket);
    } catch {
      /* adres okunamadı — sorun değil */
    }
  }, []);

  const toggle = (h: string) =>
    setSecili((prev) =>
      prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]
    );

  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (durum === "gonderiliyor") return;
    setHata("");

    const f = new FormData(e.currentTarget);
    const payload = {
      firma: String(f.get("firma") || ""),
      ad: String(f.get("ad") || ""),
      email: String(f.get("email") || ""),
      website: String(f.get("website") || ""),
      telefon: String(f.get("telefon") || ""),
      fuar: String(f.get("fuar") || ""),
      aciklama: String(f.get("aciklama") || ""),
      sirket_ek: String(f.get("sirket_ek") || ""), // honeypot
      hizmetler: secili,
      utm_source: utm.current.source,
      utm_medium: utm.current.medium,
      utm_campaign: utm.current.campaign,
    };

    setDurum("gonderiliyor");
    try {
      const r = await fetch("/api/fuar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setHata(data?.error || "Gönderilemedi. Lütfen WhatsApp'tan ulaşın.");
        setDurum("hata");
        return;
      }
      setDurum("tamam");
      try {
        const w = window as unknown as {
          gtag?: (...a: unknown[]) => void;
          fbq?: (...a: unknown[]) => void;
        };
        w.gtag?.("event", "fair_analysis_form_submit");
        w.fbq?.("track", "Lead");
      } catch {
        /* analitik yoksa sorun değil */
      }
    } catch {
      setHata("Bağlantı kurulamadı. Lütfen WhatsApp'tan ulaşın.");
      setDurum("hata");
    }
  }

  if (durum === "tamam") {
    return (
      <div className="border border-[var(--line)] bg-[#0e0e13] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#3B6EF0]/15 text-[#3B6EF0]">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="display mt-5 text-[clamp(1.4rem,3vw,1.9rem)]">
          Talebiniz bize ulaştı.
        </h3>
        <p className="mx-auto mt-3 max-w-[42ch] text-[15px] leading-[1.6] text-mute">
          Web sitenizi ve kataloğunuzu inceleyip firmanıza özel önerilerle en
          kısa sürede dönüş yapacağız.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={gonder} className="grid gap-4" noValidate>
      {/* bal küpü — görünmez, sadece botlar doldurur */}
      <input
        type="text"
        name="sirket_ek"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="mono text-mute">Firma adı *</span>
          <input name="firma" required maxLength={120} className={alanSinif} placeholder="Örn. Akın Makine" />
        </label>
        <label className="grid gap-1.5">
          <span className="mono text-mute">Ad soyad *</span>
          <input name="ad" required maxLength={80} className={alanSinif} placeholder="Adınız soyadınız" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="mono text-mute">Kurumsal e-posta *</span>
          <input name="email" type="email" required maxLength={120} className={alanSinif} placeholder="ad@firma.com" />
        </label>
        <label className="grid gap-1.5">
          <span className="mono text-mute">Web siteniz</span>
          <input name="website" maxLength={160} className={alanSinif} placeholder="www.firma.com" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="mono text-mute">Telefon (opsiyonel)</span>
          <input name="telefon" type="tel" maxLength={30} className={alanSinif} placeholder="05xx xxx xx xx" />
        </label>
        <label className="grid gap-1.5">
          <span className="mono text-mute">Katılacağınız fuar (opsiyonel)</span>
          <input name="fuar" value={fuar} onChange={(e) => setFuar(e.target.value)} maxLength={120} className={alanSinif} placeholder="Örn. WIN EURASIA 2027" />
        </label>
      </div>

      <div className="grid gap-2">
        <span className="mono text-mute">İhtiyaç duyulan hizmetler</span>
        <div className="flex flex-wrap gap-2">
          {HIZMETLER.map((h) => {
            const aktif = secili.includes(h);
            return (
              <button
                type="button"
                key={h}
                onClick={() => toggle(h)}
                aria-pressed={aktif}
                className={`rounded-full border px-3.5 py-2 text-[13.5px] transition-colors ${
                  aktif
                    ? "border-[#3B6EF0] bg-[#3B6EF0]/15 text-chalk"
                    : "border-[var(--line)] text-mute hover:border-[#3B6EF0]/60"
                }`}
              >
                {h}
              </button>
            );
          })}
        </div>
      </div>

      <label className="grid gap-1.5">
        <span className="mono text-mute">Ek açıklama (opsiyonel)</span>
        <textarea
          name="aciklama"
          rows={4}
          maxLength={2000}
          className={`${alanSinif} resize-y`}
          placeholder="Hangi fuara hazırlanıyorsunuz, ürün kataloğunuzun durumu, önceliğiniz…"
        />
      </label>

      {durum === "hata" && (
        <p role="alert" className="text-[14px] text-[#ff6b6b]">
          {hata}
        </p>
      )}

      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={durum === "gonderiliyor"}
          className="inline-flex h-[50px] items-center justify-center gap-2 bg-[#3B6EF0] px-7 text-[15px] font-medium text-white transition-colors hover:bg-[#2f5bd0] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {durum === "gonderiliyor" ? "Gönderiliyor…" : "Ücretsiz Ön Analiz Talep Et"}
        </button>
        <p className="max-w-[46ch] text-[13px] leading-[1.5] text-mute">
          Göndererek, bilgilerinizin bu talebi değerlendirmek amacıyla KVKK
          kapsamında işlenmesini kabul etmiş olursunuz. Bilgileriniz üçüncü
          kişilerle paylaşılmaz.
        </p>
      </div>
    </form>
  );
}
