import type { ReactNode } from "react";
import Link from "next/link";
import TeklifFormu from "@/components/TeklifFormu";
import { hizmetYoluSlug, tumHizmetler } from "@/lib/hizmet-rehberi";
import type { Adim, Bolum, SoruCevap } from "@/lib/hizmet-detay";
import type { Yazi } from "@/lib/blog";

/** Hizmet sayfalarının ortak bölümleri. Boş liste gelen bölüm hiç çizilmez. */

const H2 = "display text-[clamp(2rem,5vw,3.4rem)]";

export function Kesit({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <section id={id} className="relative z-[2] border-t border-[var(--line)] bg-void">
      <div className="gutter py-14 lg:py-20">{children}</div>
    </section>
  );
}

export function Anlatim({ bolumler }: { bolumler: Bolum[] }) {
  if (!bolumler.length) return null;
  return (
    <Kesit>
      <div className="grid gap-14 lg:gap-20">
        {bolumler.map((b) => (
          <div key={b.baslik} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <h2 className={`${H2} max-w-[16ch] lg:col-span-5`}>{b.baslik}</h2>
            <div className="grid max-w-[62ch] content-start gap-5 text-[16.5px] leading-[1.7] text-mute lg:col-span-7">
              {b.metin.map((m) => (
                <p key={m.slice(0, 40)}>{m}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Kesit>
  );
}

export function Liste({ maddeler }: { maddeler: string[] }) {
  return (
    <ul className="border-t border-[var(--line)]">
      {maddeler.map((k) => (
        <li key={k} className="border-b border-[var(--line)] py-4 text-[16px] leading-[1.5] text-chalk">
          {k}
        </li>
      ))}
    </ul>
  );
}

export function Surec({ adimlar }: { adimlar: Adim[] }) {
  return (
    <Kesit>
      <h2 className={H2}>Nasıl ilerliyoruz?</h2>
      <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {adimlar.map((a, i) => (
          <li key={a.ad} className="border-t border-[var(--line)] pt-5">
            <h3 className="text-[19px] font-medium leading-tight text-chalk">
              {i + 1}. {a.ad}
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-mute">{a.metin}</p>
          </li>
        ))}
      </ol>
    </Kesit>
  );
}

export function Teslim({ maddeler }: { maddeler: string[] }) {
  return (
    <Kesit>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <h2 className={`${H2} lg:col-span-5`}>Size ne teslim ediyoruz?</h2>
        <div className="lg:col-span-7">
          <Liste maddeler={maddeler} />
        </div>
      </div>
    </Kesit>
  );
}

export function Sorular({ sss }: { sss: SoruCevap[] }) {
  if (!sss.length) return null;
  return (
    <Kesit>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <h2 className={`${H2} lg:col-span-5`}>Sık sorulan sorular</h2>
        <div className="border-t border-[var(--line)] lg:col-span-7">
          {sss.map((f) => (
            <details
              key={f.q}
              className="group border-b border-[var(--line)] [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-start gap-5 py-5">
                <h3 className="flex-1 text-[17.5px] font-medium leading-snug text-chalk">{f.q}</h3>
                <span aria-hidden className="relative mt-1.5 block h-3 w-3 shrink-0">
                  <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-chalk" />
                  <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-chalk transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-[16px] leading-[1.7] text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Kesit>
  );
}

/** İlgili hizmetler ve ilgili yazılar yan yana. */
export function Baglantilar({ ilgili, yazilar }: { ilgili: string[]; yazilar: Yazi[] }) {
  const hizmetler = tumHizmetler.filter((h) => ilgili.includes(h.slug));
  if (!hizmetler.length && !yazilar.length) return null;
  const satir =
    "block border-b border-[var(--line)] py-4 text-[17px] leading-snug text-chalk transition-[padding] duration-300 lg:hover:pl-2.5";
  return (
    <Kesit>
      <div className="grid gap-12 lg:grid-cols-2">
        {hizmetler.length > 0 && (
          <div>
            <h2 className="display text-[clamp(1.7rem,3.6vw,2.4rem)]">İlgili hizmetler</h2>
            <div className="mt-6 border-t border-[var(--line)]">
              {hizmetler.map((h) => (
                <Link key={h.slug} href={hizmetYoluSlug(h.slug)} className={satir}>
                  {h.ad}
                </Link>
              ))}
            </div>
          </div>
        )}
        {yazilar.length > 0 && (
          <div>
            <h2 className="display text-[clamp(1.7rem,3.6vw,2.4rem)]">Bu konuda yazdıklarımız</h2>
            <div className="mt-6 border-t border-[var(--line)]">
              {yazilar.map((y) => (
                <Link key={y.slug} href={`/blog/${y.slug}`} className={satir}>
                  {y.baslik}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Kesit>
  );
}

export function Teklif({ hizmet, waHref }: { hizmet: string; waHref: string }) {
  return (
    <Kesit id="teklif">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className={H2}>İşinizi anlatın.</h2>
          <p className="mt-5 max-w-[40ch] text-[16.5px] leading-[1.65] text-mute">
            Formu doldurun ya da WhatsApp&apos;tan yazın. Kapsamı netleştirip yazılı teklif verelim.
          </p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn mt-7 inline-flex">
            WhatsApp&apos;tan yazın
          </a>
        </div>
        <div className="lg:col-span-7">
          <TeklifFormu hizmet={hizmet} />
        </div>
      </div>
    </Kesit>
  );
}
