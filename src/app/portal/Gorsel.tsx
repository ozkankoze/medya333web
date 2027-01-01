"use client";

import { useRef } from "react";
import Simge from "./Simge";

/* eslint-disable @next/next/no-img-element -- özel dosyalar görsel sunucusundan geçmez */
export default function Gorsel({ src, ad, konsept, indir }: { src: string; ad: string; konsept?: string; indir?: string }) {
  const d = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="cer" onClick={() => d.current?.showModal()} aria-label={`${ad}: büyüt`}>
        <img src={src} alt={ad} loading="lazy" />
        {konsept && <span className="konsept">{konsept}</span>}
      </button>
      <dialog ref={d} aria-label={ad} onClick={(e) => e.target === d.current && d.current?.close()}>
        <div className="cubuk">
          <span><span className="font-medium">{ad}</span>{konsept && <span className="block text-[14px]">{konsept}</span>}</span>
          <span className="flex gap-2">
            {indir && <a className="tus" href={indir} download>İndir</a>}
            <button type="button" className="tus" onClick={() => d.current?.close()}><Simge ad="kapat" boy={16} />Kapat</button>
          </span>
        </div>
        <img src={src} alt={ad} loading="lazy" />
      </dialog>
    </>
  );
}
