import type { CSSProperties, ReactNode } from "react";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import { oturumVar } from "@/lib/portal/guvenlik";
import { projeBul, type PortalProje } from "@/lib/portal/veri";
import GirisFormu from "./[slug]/GirisFormu";
import Gezinme from "./Gezinme";

const Logo = () => (
  <span className="prt-logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.png" alt="Medya333" />
  </span>
);

/**
 * Her portal sayfası bu çerçeveden geçer. İçerik `ic` ile ancak oturum
 * doğrulandıktan sonra hazırlanır; oturumsuz istekte veri hiç okunmaz.
 */
export default async function Cerceve({ params, ic }: { params: Promise<{ slug: string }>; ic: (p: PortalProje) => Promise<ReactNode> }) {
  const p = await projeBul((await params).slug);
  if (!p) notFound();
  const tema = Object.fromEntries(Object.entries(p.tema).map(([k, v]) => [`--${k}`, v])) as CSSProperties;

  if (!p.acik)
    return (
      <main className="prt grid place-items-center px-6 text-center" style={tema}>
        <div>
          <Logo />
          <h1 className="mt-8">Bu portal şu an kapalı</h1>
          <p className="soluk mx-auto mt-4 max-w-[44ch]">Erişim açıldığında aynı adresten giriş yapabilirsiniz. Sorularınız için Medya333 ile görüşün.</p>
        </div>
      </main>
    );

  if (!(await oturumVar(p.id)))
    return (
      <main className="prt prt-giris" style={tema}>
        <div className="sahne">
          {p.kapakId && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/${p.slug}/kapak`} alt={`${p.ad} için hazırlanan konsept görsel`} fetchPriority="high" />
              <span className="konsept">Konsept Görseli</span>
            </>
          )}
        </div>
        <div className="form">
          <div><Logo /></div>
          <h1 className="mt-9" style={{ fontSize: "clamp(2.5rem, 4.4vw, 3.7rem)" }}>{p.ad}</h1>
          <p className="soluk mt-4">Projenizin takvimi, raporları ve onayınızı bekleyen çalışmalar burada.</p>
          <GirisFormu slug={p.slug} />
          <p className="soluk kucuk mt-6">Şifrenizi bilmiyorsanız Medya333 ile görüşün.</p>
        </div>
      </main>
    );

  const [{ n }] = await sql!`SELECT COUNT(*)::int AS n FROM portal_onaylari WHERE proje_id = ${p.id} AND durum = 'bekliyor'`;
  return (
    <div className="prt prt-duzen" style={tema}>
      <Gezinme slug={p.slug} ad={p.ad} bekleyen={n} logo={<Logo />} />
      <main className="prt-govde">{await ic(p)}</main>
    </div>
  );
}
