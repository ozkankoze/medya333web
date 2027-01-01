"use client";

import { useActionState, type ReactNode } from "react";
import { projeOlustur } from "./actions";

export default function YeniProje({ children }: { children: ReactNode }) {
  const [hata, gonder, bekliyor] = useActionState(projeOlustur, null);
  return (
    <form action={gonder} className="grid gap-5">
      {children}
      {hata && <p role="alert" className="rounded-lg border border-red-400/50 px-4 py-3 text-[14.5px] text-red-300">{hata}</p>}
      <button className="pn-tus ana w-fit" disabled={bekliyor}>{bekliyor ? "Oluşturuluyor…" : "Projeyi oluştur"}</button>
    </form>
  );
}
