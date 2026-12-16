"use client";

import { useMemo, useRef, useState } from "react";
import { URUNLER, KATEGORILER, ILK_GORUNUM, type Urun, type Kategori } from "@/lib/urunler";

/**
 * ETKİLEŞİMLİ DİJİTAL KATALOG DEMOSU
 *
 * Premium bir B2B ürün kataloğu deneyimi: ürün görselleri, kategori filtresi,
 * arama, teknik özellikler ve teklif listesine ekleme. İlk görünümde 6 ürün,
 * gerisi "daha fazla" ile açılır.
 *
 * ⚠️ TAMAMEN TEMSİLİDİR. Ürünler örnektir; "teklif oluştur" gerçek bir talep
 *    oluşturmaz. Müşteri projelerinde kurulan sistemin önizlemesidir.
 */

/* kategoriye göre yedek görsel ikonu (foto yoksa kırık görsel yerine) */
const KATEGORI_IKON: Record<Kategori, React.ReactNode> = {
  "Endüstriyel ekipman": (
    <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8.4 3.5a8.4 8.4 0 0 0-.1-1.2l2.1-1.6-2-3.5-2.5 1a8 8 0 0 0-2-1.2L15.5 1h-4l-.4 2.5a8 8 0 0 0-2 1.2l-2.5-1-2 3.5L4.7 10.8a8.4 8.4 0 0 0 0 2.4l-2.1 1.6 2 3.5 2.5-1c.6.5 1.3.9 2 1.2l.4 2.5h4l.4-2.5c.7-.3 1.4-.7 2-1.2l2.5 1 2-3.5-2.1-1.6c.07-.4.1-.8.1-1.2Z" />
  ),
  "Yangın güvenlik sistemleri": (
    <path d="M12 2c1 3-2 4-2 7a3 3 0 0 0 6 0c0-1-.4-2-.4-2 2 1.4 3.4 3.8 3.4 6.5a7 7 0 1 1-14 0C5 15 7 12 8 9c1-2.6.5-5 4-7Z" />
  ),
  "Pompa ve vana sistemleri": (
    <path d="M12 2c3.5 4 6 7.2 6 10.5a6 6 0 1 1-12 0C6 9.2 8.5 6 12 2Z" />
  ),
  "Makine yedek parçaları": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

function UrunGorsel({ urun }: { urun: Urun }) {
  const [hata, setHata] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(130%_120%_at_50%_0%,#15151c_0%,#0a0a0f_70%)]">
      {!hata ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={urun.img}
          alt={`${urun.ad} — temsili ürün görseli`}
          loading="lazy"
          onError={() => setHata(true)}
          className="h-full w-full object-contain p-4"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            width="64"
            height="64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#3B6EF0]/45"
          >
            {KATEGORI_IKON[urun.kategori]}
          </svg>
        </div>
      )}
      <span className="mono absolute left-3 top-3 rounded-full bg-black/55 px-2 py-1 text-[9px] text-chalk/85 backdrop-blur-sm">
        Temsili
      </span>
    </div>
  );
}

export default function KatalogDemo() {
  const [kategori, setKategori] = useState<string>("Hepsi");
  const [arama, setArama] = useState("");
  const [sepet, setSepet] = useState<string[]>([]);
  const [acik, setAcik] = useState(false);
  const [teklifVerildi, setTeklifVerildi] = useState(false);
  const [hepsi, setHepsi] = useState(false);
  const etkilesimBildirildi = useRef(false);

  const etkilesim = () => {
    if (etkilesimBildirildi.current) return;
    etkilesimBildirildi.current = true;
    try {
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
        "event",
        "fair_catalog_demo_interaction"
      );
    } catch {
      /* analitik yoksa sorun değil */
    }
  };

  const filtreAktif = kategori !== "Hepsi" || arama.trim() !== "";

  const liste = useMemo(() => {
    const a = arama.trim().toLocaleLowerCase("tr");
    return URUNLER.filter((u) => {
      if (kategori !== "Hepsi" && u.kategori !== kategori) return false;
      if (!a) return true;
      return (
        u.ad.toLocaleLowerCase("tr").includes(a) ||
        u.kod.toLocaleLowerCase("tr").includes(a) ||
        u.kategori.toLocaleLowerCase("tr").includes(a)
      );
    });
  }, [kategori, arama]);

  // İlk görünümde 6 ürün; filtre/arama varsa tüm eşleşmeler.
  const gorunen = filtreAktif || hepsi ? liste : liste.slice(0, ILK_GORUNUM);
  const kalan = liste.length - gorunen.length;

  const ekle = (kod: string) => {
    etkilesim();
    setSepet((p) => (p.includes(kod) ? p : [...p, kod]));
    setTeklifVerildi(false);
  };
  const cikar = (kod: string) => {
    setSepet((p) => p.filter((x) => x !== kod));
    setTeklifVerildi(false);
  };

  const sepetUrunleri = URUNLER.filter((u) => sepet.includes(u.kod));

  return (
    <div className="overflow-hidden rounded-[16px] border border-[var(--line)] bg-[#0b0b10]">
      {/* storefront başlığı */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[var(--line)] px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#3B6EF0]/15 text-[#3B6EF0]">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7h16M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
          </span>
          <span className="text-[15px] font-medium text-chalk">Dijital Ürün Kataloğu</span>
        </div>
        <span className="mono text-[#7f94e8]">Canlı demo · temsili ürünler</span>
      </div>

      {/* filtre + arama */}
      <div className="border-b border-[var(--line)] px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {["Hepsi", ...KATEGORILER].map((k) => {
              const aktif = kategori === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    etkilesim();
                    setKategori(k);
                    setHepsi(false);
                  }}
                  aria-pressed={aktif}
                  className={`mx-1 whitespace-nowrap rounded-full border px-4 py-2 text-[13.5px] transition-colors ${
                    aktif
                      ? "border-[#3B6EF0] bg-[#3B6EF0] text-white"
                      : "border-[var(--line)] text-[#c9c7c4] hover:border-[#3B6EF0]/60 hover:text-chalk"
                  }`}
                >
                  {k}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-[280px]">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              value={arama}
              onChange={(e) => {
                etkilesim();
                setArama(e.target.value);
              }}
              placeholder="Ürün adı veya kodu…"
              aria-label="Ürün ara"
              className="w-full rounded-full border border-[var(--line)] bg-[#0e0e13] py-2.5 pl-10 pr-4 text-[14px] text-chalk outline-none transition-colors placeholder:text-mute focus:border-[#3B6EF0]"
            />
          </div>
        </div>
      </div>

      {/* ürün ızgarası */}
      <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
        {gorunen.map((u) => {
          const seciliMi = sepet.includes(u.kod);
          return (
            <div key={u.kod} className="flex flex-col bg-[#0b0b10]">
              <UrunGorsel urun={u} />
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="mono text-mute">{u.kod}</span>
                    <h4 className="duz mt-1 text-[1.15rem] text-chalk">{u.ad}</h4>
                  </div>
                  <span className="mono shrink-0 rounded-full border border-[var(--line)] px-2 py-1 text-[10px] text-[#7f94e8]">
                    {u.kategori.split(" ")[0]}
                  </span>
                </div>

                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#bbb9b5]">{u.ozet}</p>

                <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[var(--line)] pt-3.5">
                  {u.ozellikler.map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-2">
                      <dt className="text-[12px] text-mute">{k}</dt>
                      <dd className="text-[12.5px] font-medium text-chalk">{v}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => (seciliMi ? cikar(u.kod) : ekle(u.kod))}
                  className={`mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border text-[14px] font-medium transition-colors ${
                    seciliMi
                      ? "border-[#3B6EF0] bg-[#3B6EF0]/15 text-chalk"
                      : "border-[var(--line)] text-chalk hover:border-[#3B6EF0] hover:bg-[#3B6EF0]/10"
                  }`}
                >
                  {seciliMi ? (
                    <>Teklif listesinde ✓</>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Teklif listesine ekle
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}

        {liste.length === 0 && (
          <div className="bg-[#0b0b10] p-10 text-center text-[14px] text-mute sm:col-span-2 lg:col-span-3">
            Aramanıza uygun ürün bulunamadı.
          </div>
        )}
      </div>

      {/* daha fazla ürün */}
      {!filtreAktif && kalan > 0 && (
        <div className="border-t border-[var(--line)] bg-[#0b0b10] p-4 text-center sm:p-5">
          <button
            type="button"
            onClick={() => {
              etkilesim();
              setHepsi(true);
            }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] px-6 text-[14px] font-medium text-chalk transition-colors hover:border-[#3B6EF0] hover:bg-[#3B6EF0]/10"
          >
            Daha fazla ürün göster
            <span className="mono text-[#7f94e8]">+{kalan}</span>
          </button>
        </div>
      )}

      {/* teklif listesi şeridi */}
      <div className="border-t border-[var(--line)] bg-[#0e0e13]">
        <button
          type="button"
          onClick={() => setAcik((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-6"
          aria-expanded={acik}
        >
          <span className="flex items-center gap-2.5 text-[14.5px] text-chalk">
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#3B6EF0] px-1.5 text-[12px] font-semibold text-white">
              {sepet.length}
            </span>
            Teklif listesi
          </span>
          <span className="mono text-mute">{acik ? "Gizle" : "Göster"}</span>
        </button>

        {acik && (
          <div className="border-t border-[var(--line)] px-4 pb-5 pt-3 sm:px-6">
            {sepetUrunleri.length === 0 ? (
              <p className="py-3 text-[13.5px] text-[#bbb9b5]">
                Henüz ürün eklenmedi. Ürün kartlarından teklif listenize ekleyin.
              </p>
            ) : (
              <>
                <ul className="divide-y divide-[var(--line)]">
                  {sepetUrunleri.map((u) => (
                    <li key={u.kod} className="flex items-center justify-between gap-3 py-2.5">
                      <span className="min-w-0 text-[13.5px] text-chalk">
                        <span className="mono text-mute">{u.kod}</span>{" "}
                        <span className="truncate">{u.ad}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => cikar(u.kod)}
                        className="mono shrink-0 text-mute transition-colors hover:text-chalk"
                        aria-label={`${u.ad} ürününü çıkar`}
                      >
                        Çıkar ✕
                      </button>
                    </li>
                  ))}
                </ul>

                {teklifVerildi ? (
                  <div className="mt-4 rounded-[10px] border border-[#3B6EF0]/40 bg-[#3B6EF0]/10 p-4 text-[13.5px] leading-[1.55] text-[#e4e2df]">
                    Bu bir <b className="text-chalk">demo</b> teklif akışıdır — gerçek bir talep
                    oluşturulmadı. Müşterilerinizin kataloğunuzda böyle bir
                    liste oluşturup tek dokunuşla size göndermesini sağlıyoruz.
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      etkilesim();
                      setTeklifVerildi(true);
                    }}
                    className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[#3B6EF0] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#2f5bd0]"
                  >
                    Teklif oluştur (demo)
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
