import Link from "next/link";
import { site } from "@/lib/site";
import type { DilKodu } from "@/lib/diller";
import { STUDYO, yol } from "@/lib/studyo-dil";

export default function Footer({ dil = "tr" }: { dil?: DilKodu }) {
  const yil = new Date().getFullYear();
  const t = STUDYO[dil];

  return (
    <footer className="relative z-[2] bg-void" lang={dil}>
      <div className="gutter">
        <div className="mono flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-[var(--line)] pb-8 pt-[18px] text-faint">
          <span>
            © {yil} {site.name} — {t.footer.hak}
          </span>
          <a href={yol(dil, "/hizmetler")} className="hover:text-chalk">
            {t.menu.hizmetler}
          </a>
          <a href={yol(dil, "/atolye")} className="hover:text-chalk">
            {t.menu.atolye}
          </a>
          <a href={yol(dil, "/originals")} lang="en" className="hover:text-chalk">
            Originals
          </a>
          <a href={yol(dil, "/projeler")} className="hover:text-chalk">
            {t.menu.projeler}
          </a>
          {dil === "tr" && (
            <>
              <Link href="/hizmetler/grafik-tasarim" className="hover:text-chalk">
                Grafik tasarım
              </Link>
              <Link href="/hizmetler/seo-hizmetleri" className="hover:text-chalk">
                SEO
              </Link>
              <Link href="/fuar-cozumleri" className="hover:text-chalk">
                Fuar çözümleri
              </Link>
            </>
          )}
          {/* ⚠️ HAKKIMIZDA BAĞLANTISI ŞART: sayfaya hiçbir yerden link
              verilmezse hem ziyaretçi bulamaz hem de arama motorları onu
              "yetim sayfa" sayıp daha az güvenir. */}
          <a href="/hakkimizda" hrefLang="tr" className="hover:text-chalk">
            {t.footer.hakkimizda}
          </a>
          <a href="/blog" hrefLang="tr" className="hover:text-chalk">
            {t.footer.blog}
          </a>
          {site.parentBrand.url ? (
            <a
              href={site.parentBrand.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-chalk"
            >
              {t.footer.marka} ↗
            </a>
          ) : (
            <span>{t.footer.marka}</span>
          )}
        </div>
      </div>
    </footer>
  );
}
