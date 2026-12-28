"use client";

import { useState } from "react";
import { olay } from "@/lib/olcum";
import { metaOlay } from "@/lib/meta";
import { site } from "@/lib/site";

const alan =
  "w-full border border-[var(--line)] bg-[#0e0e13] px-3.5 py-3 text-[15.5px] text-chalk outline-none transition-colors placeholder:text-faint focus:border-chalk/60";

type Durum = "bos" | "gonderiliyor" | "tamam" | "hata";

/**
 * Kısa teklif formu. Talep /api/contact üzerinden panele düşer.
 * `hizmet` seçilmiş gelir; ziyaretçi hangi sayfadan yazdığını anlatmak
 * zorunda kalmaz.
 */
export default function TeklifFormu({ hizmet }: { hizmet: string }) {
  const [durum, setDurum] = useState<Durum>("bos");
  const [hata, setHata] = useState("");

  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (durum === "gonderiliyor") return;
    const f = new FormData(e.currentTarget);
    const al = (k: string) => String(f.get(k) ?? "").trim();
    if (!al("name") || al("phone").replace(/\D/g, "").length < 10) {
      setHata("Adınızı ve ulaşabileceğimiz bir telefon numarasını yazın.");
      setDurum("hata");
      return;
    }
    setHata("");
    setDurum("gonderiliyor");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: al("name"),
          phone: al("phone"),
          email: al("email"),
          message: al("message"),
          website: al("website"),
          service: hizmet,
        }),
      });
      const c = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(c?.error || "Gönderilemedi. Lütfen WhatsApp'tan yazın.");
      setDurum("tamam");
      olay("teklif_formu", { hizmet });
      metaOlay("Lead");
    } catch (x) {
      setHata(
        x instanceof TypeError
          ? "Bağlantı kurulamadı. Lütfen WhatsApp'tan yazın."
          : (x as Error).message
      );
      setDurum("hata");
    }
  }

  if (durum === "tamam") {
    return (
      <div role="status" className="border border-[var(--line)] p-7">
        <p className="duz text-[1.4rem] text-chalk">Talebiniz bize ulaştı.</p>
        <p className="mt-3 text-[15px] leading-[1.6] text-mute">
          Verdiğiniz numaradan size döneceğiz. Aceleniz varsa {site.phoneDisplay} numarasını
          arayabilirsiniz.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={gonder} noValidate className="grid gap-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-[14px] text-mute">
          Ad soyad *
          <input name="name" required maxLength={80} autoComplete="name" className={alan} />
        </label>
        <label className="grid gap-2 text-[14px] text-mute">
          Telefon *
          <input name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="05xx xxx xx xx" className={alan} />
        </label>
      </div>
      <label className="grid gap-2 text-[14px] text-mute">
        E-posta
        <input name="email" type="email" maxLength={120} autoComplete="email" className={alan} />
      </label>
      <label className="grid gap-2 text-[14px] text-mute">
        Ne yaptırmak istiyorsunuz?
        <textarea name="message" rows={4} maxLength={2000} className={`${alan} resize-y`} />
      </label>
      {durum === "hata" && (
        <p role="alert" className="text-[14.5px] text-[#ff8080]">
          {hata}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={durum === "gonderiliyor"} className="btn disabled:opacity-60">
          {durum === "gonderiliyor" ? "Gönderiliyor…" : "Teklif iste"}
        </button>
        <p className="max-w-[40ch] text-[13px] leading-[1.5] text-mute">
          Bilgilerinizi yalnızca bu talebe dönüş yapmak için kullanırız.
        </p>
      </div>
    </form>
  );
}
