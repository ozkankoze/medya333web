"use client";

import { useActionState, useState } from "react";
import { yanitAction } from "../actions";

type Niyet = "onay" | "revize" | "yorum";
const SORU: Record<Niyet, [string, string]> = {
  onay: ["Onayınıza not eklemek isterseniz yazın (isteğe bağlı)", "Onayı gönder"],
  revize: ["Neyin değişmesini istiyorsunuz?", "Revize isteğini gönder"],
  yorum: ["Yorumunuz", "Yorumu gönder"],
};

export default function YanitFormu({ slug, surum, karar }: { slug: string; surum: string; karar: boolean }) {
  const [sonuc, gonder, bekliyor] = useActionState(yanitAction, null);
  const [niyet, sec] = useState<Niyet | null>(null);
  return (
    <div className="mt-7 border-t border-[var(--cizgi)] pt-6">
      <div className="flex flex-wrap gap-2.5">
        {karar && <button type="button" className={`tus ${niyet && niyet !== "onay" ? "ikinci" : ""}`} aria-pressed={niyet === "onay"} onClick={() => sec("onay")}>Onaylıyorum</button>}
        {karar && <button type="button" className={`tus ${niyet === "revize" ? "" : "ikinci"}`} aria-pressed={niyet === "revize"} onClick={() => sec("revize")}>Revize istiyorum</button>}
        <button type="button" className={`tus ${niyet === "yorum" ? "" : "ikinci"}`} aria-pressed={niyet === "yorum"} onClick={() => sec("yorum")}>Yorum ekle</button>
      </div>
      {niyet && (
        <form action={gonder} key={niyet} className="mt-5 max-w-[640px]">
          <input type="hidden" name="slug" value={slug} /><input type="hidden" name="surum" value={surum} /><input type="hidden" name="niyet" value={niyet} />
          <label htmlFor={`m-${surum}`} className="mb-2 block font-medium">{SORU[niyet][0]}</label>
          <textarea id={`m-${surum}`} name="metin" className="girdi" rows={4} maxLength={4000} required={niyet !== "onay"} autoFocus />
          <button className="tus mt-3" disabled={bekliyor}>{bekliyor ? "Kaydediliyor…" : SORU[niyet][1]}</button>
        </form>
      )}
      <div aria-live="polite" className="mt-4 max-w-[640px]">
        {sonuc?.hata && <p className="uyari">{sonuc.hata}</p>}
        {sonuc?.tamam && <p className="olumlu">{sonuc.tamam}</p>}
      </div>
    </div>
  );
}
