"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SEKMELER } from "@/lib/portal/tur";
import { cikisAction } from "./[slug]/actions";
import Simge from "./Simge";

const ALT = [["", "Genel"], ["takvim", "Takvim"], ["raporlar", "Raporlar"], ["onaylar", "Onaylar"]] as const;

export default function Gezinme({ slug, ad, bekleyen, logo }: { slug: string; ad: string; bekleyen: number; logo: ReactNode }) {
  const yer = usePathname().split("/")[2] ?? "";
  const [acik, ac] = useState(false);
  const yol = (s: string) => `/${slug}${s ? `/${s}` : ""}`;
  const secili = (s: string) => (s === yer ? ("page" as const) : undefined);
  const rozet = (s: string) => s === "onaylar" && bekleyen > 0 && <span className="rozet"><span className="sr-only">Bekleyen onay: </span>{bekleyen}</span>;
  const cikis = (sinif: string) => (
    <form action={cikisAction}>
      <input type="hidden" name="slug" value={slug} />
      <button className={sinif}><Simge ad="cikis" /> Güvenli çıkış</button>
    </form>
  );
  return (
    <>
      <header className="prt-ust">{logo}<span className="font-medium">{ad}</span></header>
      <aside className="prt-yan">
        <div>{logo}</div>
        <p className="mt-5 px-1 font-medium">{ad}</p>
        <nav aria-label="Proje bölümleri" style={{ marginTop: 22 }}>
          {SEKMELER.map(([s, a]) => (
            <Link key={s} href={yol(s)} prefetch={false} aria-current={secili(s)}><Simge ad={s} />{a}{rozet(s)}</Link>
          ))}
        </nav>
        <div className="mt-auto pt-6">{cikis("flex min-h-11 items-center gap-3 px-3 text-[15px] hover:underline")}</div>
      </aside>
      <div className="prt-alt">
        {acik && (
          <div className="menu" id="prt-menu">
            {SEKMELER.filter(([s]) => !ALT.some(([a]) => a === s)).map(([s, a]) => (
              <Link key={s} href={yol(s)} prefetch={false} aria-current={secili(s)} onClick={() => ac(false)}><Simge ad={s} />{a}</Link>
            ))}
            {cikis("w-full")}
          </div>
        )}
        <nav aria-label="Ana bölümler">
          {ALT.map(([s, a]) => (
            <Link key={s} href={yol(s)} prefetch={false} aria-current={secili(s)} onClick={() => ac(false)}>
              <Simge ad={s} /><span className="flex items-center gap-1">{a}{rozet(s)}</span>
            </Link>
          ))}
          <button type="button" aria-expanded={acik} aria-controls="prt-menu" onClick={() => ac(!acik)}><Simge ad={acik ? "kapat" : "menu"} />Menü</button>
        </nav>
      </div>
    </>
  );
}
