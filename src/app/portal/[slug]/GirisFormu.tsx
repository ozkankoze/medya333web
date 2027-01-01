"use client";

import { useActionState, useState } from "react";
import { girisAction } from "./actions";
import Simge from "../Simge";

export default function GirisFormu({ slug }: { slug: string }) {
  const [hata, gonder, bekliyor] = useActionState(girisAction, null);
  const [acik, ac] = useState(false);
  return (
    <form action={gonder} className="mt-8">
      <input type="hidden" name="slug" value={slug} />
      <label htmlFor="sifre" className="mb-2 block font-medium">Proje şifresi</label>
      <div className="relative">
        <input
          id="sifre" name="sifre" type={acik ? "text" : "password"} required maxLength={200} autoComplete="current-password"
          autoCapitalize="none" spellCheck={false} aria-invalid={Boolean(hata)} aria-describedby={hata ? "giris-hata" : undefined}
          className="girdi" style={{ paddingRight: 104 }}
        />
        <button
          type="button" onClick={() => ac(!acik)} aria-pressed={acik} aria-controls="sifre"
          className="absolute inset-y-0 right-1 flex items-center gap-1.5 px-3 text-[14px] font-medium"
        >
          <Simge ad="goz" boy={18} /> {acik ? "Gizle" : "Göster"}
        </button>
      </div>
      <div aria-live="polite">{hata && <p id="giris-hata" className="uyari mt-4">{hata}</p>}</div>
      <button className="tus mt-5 w-full" style={{ minHeight: 52 }} disabled={bekliyor}>
        {bekliyor ? "Kontrol ediliyor…" : "Projeye giriş"}
      </button>
    </form>
  );
}
