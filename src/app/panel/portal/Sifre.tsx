"use client";

import { useActionState } from "react";
import { sifreBelirle } from "./actions";

export default function Sifre({ proje, var: varMi }: { proje: string; var: boolean }) {
  const [s, gonder, bekliyor] = useActionState(sifreBelirle, null);
  return (
    <form action={gonder} className="grid max-w-[520px] gap-3">
      <input type="hidden" name="proje" value={proje} />
      <label className="block"><span className="mb-1.5 block text-[13.5px] text-ink-2">Kendi şifreniz (isteğe bağlı, en az 12 karakter)</span>
        <input name="sifre" type="password" autoComplete="new-password" minLength={12} maxLength={200} className="pn-alan" /></label>
      <button className="pn-tus ana w-fit" disabled={bekliyor}>{bekliyor ? "Hazırlanıyor…" : varMi ? "Şifreyi değiştir" : "Şifre oluştur"}</button>
      <p className="text-[13.5px] text-muted">Boş bırakırsanız güçlü bir şifre üretilir. Değişince açık müşteri oturumları kapanır.</p>
      <div aria-live="polite">
        {s?.hata && <p className="text-[14.5px] text-red-300">{s.hata}</p>}
        {s?.mesaj && <p className="text-[14.5px] text-emerald-300">{s.mesaj}</p>}
        {s?.sifre && <p className="rounded-lg border border-emerald-400/50 p-4 text-[14.5px]">Yeni şifre: <code data-yeni-sifre className="select-all text-[18px]">{s.sifre}</code><br /><span className="text-muted">Şimdi kopyalayın; bir daha gösterilmez.</span></p>}
      </div>
    </form>
  );
}
