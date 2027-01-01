import Link from "next/link";
import { DURUM_ADI, ilerleme, type Asama, type Dosya, type Gorev, type GorevDurumu } from "@/lib/portal/tur";
import { aralikYaz, boyutYaz, bugun, gunYaz } from "@/lib/portal/tarih";
import Simge from "./Simge";
import Gorsel from "./Gorsel";

export function Baslik({ ad, children }: { ad: string; children?: React.ReactNode }) {
  return (
    <header className="mb-8 mt-3">
      <h1>{ad}</h1>
      {children && <p className="soluk mt-4 max-w-[62ch]">{children}</p>}
    </header>
  );
}

export const Isaret = ({ d }: { d: GorevDurumu }) => (
  <span className="isaret" data-d={d} aria-hidden>{d === "tamamlandi" && <Simge ad="tik" boy={13} />}</span>
);

export function GorevSatiri({ g, asama }: { g: Gorev; asama?: string }) {
  return (
    <li>
      <Isaret d={g.durum} />
      <span>{g.ad}</span>
      <span className="durum" data-d={g.durum}>{DURUM_ADI[g.durum]}</span>
      {(g.aciklama || g.tamamlandi || asama) && (
        <span className="ek soluk kucuk metin">{[asama, g.tamamlandi && `${gunYaz(g.tamamlandi)} tarihinde tamamlandı`, g.aciklama].filter(Boolean).join("\n")}</span>
      )}
    </li>
  );
}

/** Açık gelen hafta: içinde bulunulan, yoksa sıradaki ilk bitmemiş hafta. */
export function guncelAsama(l: Asama[]) {
  const b = bugun();
  return l.find((a) => a.baslangic <= b && b <= a.bitis) ?? l.find((a) => a.baslangic > b) ?? l[l.length - 1];
}

export function Hafta({ a, acik }: { a: Asama; acik: boolean }) {
  const i = ilerleme(a.gorevler.map((g) => g.durum));
  return (
    <details className="prt-hafta" open={acik}>
      <summary>
        <span><span className="block text-[18px] font-medium">{a.ad}</span><span className="soluk kucuk">{aralikYaz(a.baslangic, a.bitis)}</span></span>
        <span className="kucuk soluk">{i.biten === i.toplam && i.toplam ? <span className="durum" data-d="tamamlandi">Tamamlandı</span> : `${i.biten} / ${i.toplam} tamam`}</span>
        <Simge ad="ok" />
      </summary>
      <div className="ic"><ul className="prt-liste">{a.gorevler.map((g) => <GorevSatiri key={g.id} g={g} />)}</ul></div>
    </details>
  );
}

export const dosyaYolu = (slug: string, d: Dosya) => `/${slug}/dosya/${d.id}`;

export function DosyaKarti({ d, slug, etiket }: { d: Dosya; slug: string; etiket: string }) {
  const yol = dosyaYolu(slug, d);
  const resim = d.mime.startsWith("image/"), video = d.mime.startsWith("video/");
  return (
    <figure>
      {resim ? (
        <Gorsel src={yol} ad={d.ad} konsept={d.konsept ? etiket : undefined} indir={d.indirilebilir ? `${yol}?indir=1` : undefined} />
      ) : video ? (
        <span className="cer"><video src={yol} controls playsInline preload="metadata" aria-label={d.ad} /></span>
      ) : null}
      <figcaption>
        <h3>{d.ad}</h3>
        {d.aciklama && <p className="soluk kucuk metin">{d.aciklama}</p>}
        <DosyaBag d={d} slug={slug} />
      </figcaption>
    </figure>
  );
}

export function DosyaBag({ d, slug }: { d: Dosya; slug: string }) {
  const yol = dosyaYolu(slug, d);
  if (d.tur === "baglanti")
    return <p className="kucuk mt-1"><a className="bag" href={d.url} target="_blank" rel="noopener noreferrer">Bağlantıyı aç<span className="soluk"> ({new URL(d.url).hostname})</span></a></p>;
  return (
    <p className="kucuk mt-1 flex flex-wrap gap-x-4">
      {d.mime === "application/pdf" && <a className="bag" href={yol} target="_blank" rel="noopener">PDF’i aç</a>}
      {d.indirilebilir && <a className="bag" href={`${yol}?indir=1`} download>İndir ({boyutYaz(d.boyut)})</a>}
    </p>
  );
}

export const Bos = ({ children }: { children: React.ReactNode }) => <p className="bos">{children}</p>;
export const Devam = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} prefetch={false} className="bag mt-5 inline-block">{children}</Link>
);
