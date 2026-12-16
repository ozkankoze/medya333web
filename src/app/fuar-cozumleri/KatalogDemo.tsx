"use client";

import { useMemo, useRef, useState } from "react";

/**
 * ETKİLEŞİMLİ DİJİTAL KATALOG DEMOSU
 *
 * Gerçek bir ürün kataloğunun deneyimini gösterir: kategori filtreleme,
 * arama, teknik özellikler ve teklif listesine ekleme.
 *
 * ⚠️ TAMAMEN TEMSİLİDİR. Ürünler örnektir, hiçbir gerçek firmaya ait
 *    değildir; "teklif oluştur" hiçbir e-posta göndermez, gerçek bir talep
 *    oluşturmaz. Bu, müşteri projelerinde kurulan sistemin bir önizlemesidir.
 */

type Urun = {
  kod: string;
  ad: string;
  kategori: string;
  ozet: string;
  ozellikler: [string, string][];
};

const KATEGORILER = [
  "Endüstriyel ekipman",
  "Yangın güvenlik sistemleri",
  "Pompa ve vana sistemleri",
  "Makine yedek parçaları",
] as const;

const URUNLER: Urun[] = [
  {
    kod: "END-1200",
    ad: "Redüktörlü Motor",
    kategori: "Endüstriyel ekipman",
    ozet: "Konveyör ve karıştırıcı hatları için flanşlı redüktörlü motor.",
    ozellikler: [
      ["Güç", "7,5 kW"],
      ["Devir", "1450 rpm"],
      ["Koruma", "IP55"],
      ["Gövde", "Döküm"],
    ],
  },
  {
    kod: "END-860",
    ad: "Frekans İnvertörü",
    kategori: "Endüstriyel ekipman",
    ozet: "Değişken hız kontrolü için vektör kontrollü sürücü.",
    ozellikler: [
      ["Güç", "11 kW"],
      ["Giriş", "3x380 V"],
      ["Kontrol", "Vektör"],
      ["Soğutma", "Fanlı"],
    ],
  },
  {
    kod: "END-540",
    ad: "Modüler Konveyör Bandı",
    kategori: "Endüstriyel ekipman",
    ozet: "Üretim hatları için modüler taşıma bandı.",
    ozellikler: [
      ["Genişlik", "800 mm"],
      ["Hız", "0,5 m/s"],
      ["Taşıma", "120 kg/m"],
    ],
  },
  {
    kod: "YG-480",
    ad: "Yangın Dolabı",
    kategori: "Yangın güvenlik sistemleri",
    ozet: "Bina içi yangın müdahalesi için hortumlu dolap.",
    ozellikler: [
      ["Hortum", "30 m"],
      ["Çap", "2″"],
      ["Malzeme", "Paslanmaz"],
      ["Standart", "TS EN 671-1"],
    ],
  },
  {
    kod: "YG-220",
    ad: "Optik Duman Dedektörü",
    kategori: "Yangın güvenlik sistemleri",
    ozet: "Erken uyarı için adreslenebilir duman dedektörü.",
    ozellikler: [
      ["Tip", "Optik"],
      ["Besleme", "24 V DC"],
      ["Alan", "60 m²"],
      ["Sertifika", "CE"],
    ],
  },
  {
    kod: "YG-700",
    ad: "Temiz Gazlı Söndürme Tüpü",
    kategori: "Yangın güvenlik sistemleri",
    ozet: "Sunucu ve pano odaları için otomatik söndürme.",
    ozellikler: [
      ["Hacim", "40 L"],
      ["Gaz", "Temiz gaz"],
      ["Tetik", "Elektriksel"],
    ],
  },
  {
    kod: "PV-90",
    ad: "Santrifüj Pompa",
    kategori: "Pompa ve vana sistemleri",
    ozet: "Temiz su ve proses sıvıları için uçtan emişli pompa.",
    ozellikler: [
      ["Debi", "50 m³/h"],
      ["Basma", "32 m"],
      ["Güç", "5,5 kW"],
      ["Bağlantı", "DN65"],
    ],
  },
  {
    kod: "PV-150",
    ad: "Kelebek Vana",
    kategori: "Pompa ve vana sistemleri",
    ozet: "Akış kontrolü için merkezi geçişli kelebek vana.",
    ozellikler: [
      ["Çap", "DN150"],
      ["Basınç", "PN16"],
      ["Gövde", "Döküm"],
      ["Sızdırmazlık", "EPDM"],
    ],
  },
  {
    kod: "PV-45",
    ad: "Dişli Pompa",
    kategori: "Pompa ve vana sistemleri",
    ozet: "Yüksek viskoziteli akışkanlar için dişli pompa.",
    ozellikler: [
      ["Debi", "12 m³/h"],
      ["Viskozite", "1000 cSt"],
      ["Sızdırmazlık", "Mekanik"],
    ],
  },
  {
    kod: "MYP-55",
    ad: "Rulman",
    kategori: "Makine yedek parçaları",
    ozet: "Çift taraflı sızdırmaz bilyalı rulman.",
    ozellikler: [
      ["Tip", "6205-2RS"],
      ["İç çap", "25 mm"],
      ["Dış çap", "52 mm"],
    ],
  },
  {
    kod: "MYP-120",
    ad: "Hidrolik Keçe",
    kategori: "Makine yedek parçaları",
    ozet: "Hidrolik silindirler için mil keçesi.",
    ozellikler: [
      ["Ölçü", "50×65×8"],
      ["Malzeme", "NBR"],
      ["Sıcaklık", "-30/+100 °C"],
    ],
  },
  {
    kod: "MYP-310",
    ad: "V Kayış",
    kategori: "Makine yedek parçaları",
    ozet: "Güç aktarımı için dar profilli V kayış.",
    ozellikler: [
      ["Profil", "SPB"],
      ["Boy", "2000 mm"],
      ["Malzeme", "Kauçuk"],
    ],
  },
];

export default function KatalogDemo() {
  const [kategori, setKategori] = useState<string>("Hepsi");
  const [arama, setArama] = useState("");
  const [sepet, setSepet] = useState<string[]>([]);
  const [acik, setAcik] = useState(false);
  const [teklifVerildi, setTeklifVerildi] = useState(false);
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
    <div className="overflow-hidden rounded-[14px] border border-[var(--line)] bg-[#0b0b10]">
      {/* üst şerit — temsili uyarısı */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[var(--line)] bg-[#0e0e13] px-4 py-2.5 sm:px-5">
        <span className="mono text-faint">Canlı katalog demosu</span>
        <span className="mono text-[#3B6EF0]">Temsili — örnek ürünler</span>
      </div>

      {/* filtre + arama */}
      <div className="border-b border-[var(--line)] px-4 py-4 sm:px-5">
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
                  }}
                  aria-pressed={aktif}
                  className={`mx-1 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
                    aktif
                      ? "border-[#3B6EF0] bg-[#3B6EF0]/15 text-chalk"
                      : "border-[var(--line)] text-mute hover:border-[#3B6EF0]/60"
                  }`}
                >
                  {k}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-[260px]">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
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
              className="w-full border border-[var(--line)] bg-[#0e0e13] py-2.5 pl-9 pr-3 text-[14px] text-chalk outline-none transition-colors placeholder:text-faint focus:border-[#3B6EF0]"
            />
          </div>
        </div>
      </div>

      {/* ürün ızgarası */}
      <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
        {liste.map((u) => {
          const seciliMi = sepet.includes(u.kod);
          return (
            <div key={u.kod} className="flex flex-col bg-[#0b0b10] p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="mono text-faint">{u.kod}</span>
                  <h4 className="duz mt-1 text-[1.12rem] text-chalk">{u.ad}</h4>
                </div>
                <span className="mono shrink-0 rounded-full border border-[var(--line)] px-2 py-1 text-[9px] text-mute">
                  Temsili
                </span>
              </div>

              <p className="mt-2 text-[13.5px] leading-[1.5] text-mute">{u.ozet}</p>

              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[var(--line)] pt-3">
                {u.ozellikler.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-2">
                    <dt className="text-[12px] text-faint">{k}</dt>
                    <dd className="text-[12.5px] text-chalk">{v}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() => (seciliMi ? cikar(u.kod) : ekle(u.kod))}
                className={`mt-4 inline-flex h-10 items-center justify-center gap-2 border text-[13.5px] font-medium transition-colors ${
                  seciliMi
                    ? "border-[#3B6EF0] bg-[#3B6EF0]/15 text-chalk"
                    : "border-[var(--line)] text-chalk hover:border-[#3B6EF0]"
                }`}
              >
                {seciliMi ? "Teklif listesinde ✓" : "Teklif listesine ekle"}
              </button>
            </div>
          );
        })}

        {liste.length === 0 && (
          <div className="bg-[#0b0b10] p-8 text-center text-[14px] text-mute sm:col-span-2 lg:col-span-3">
            Aramanıza uygun ürün bulunamadı.
          </div>
        )}
      </div>

      {/* teklif listesi şeridi */}
      <div className="border-t border-[var(--line)] bg-[#0e0e13]">
        <button
          type="button"
          onClick={() => setAcik((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5"
          aria-expanded={acik}
        >
          <span className="flex items-center gap-2.5 text-[14px] text-chalk">
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#3B6EF0] px-1.5 text-[12px] font-semibold text-white">
              {sepet.length}
            </span>
            Teklif listesi
          </span>
          <span className="mono text-faint">{acik ? "Gizle" : "Göster"}</span>
        </button>

        {acik && (
          <div className="border-t border-[var(--line)] px-4 pb-4 pt-3 sm:px-5">
            {sepetUrunleri.length === 0 ? (
              <p className="py-3 text-[13.5px] text-mute">
                Henüz ürün eklenmedi. Ürün kartlarından teklif listenize ekleyin.
              </p>
            ) : (
              <>
                <ul className="divide-y divide-[var(--line)]">
                  {sepetUrunleri.map((u) => (
                    <li key={u.kod} className="flex items-center justify-between gap-3 py-2.5">
                      <span className="min-w-0 text-[13.5px] text-chalk">
                        <span className="mono text-faint">{u.kod}</span>{" "}
                        <span className="truncate">{u.ad}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => cikar(u.kod)}
                        className="mono shrink-0 text-faint transition-colors hover:text-chalk"
                        aria-label={`${u.ad} ürününü çıkar`}
                      >
                        Çıkar ✕
                      </button>
                    </li>
                  ))}
                </ul>

                {teklifVerildi ? (
                  <div className="mt-3 border border-[#3B6EF0]/40 bg-[#3B6EF0]/10 p-3.5 text-[13.5px] leading-[1.55] text-chalk">
                    Bu bir <b>demo</b> teklif akışıdır — gerçek bir talep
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
                    className="mt-3 inline-flex h-11 items-center justify-center gap-2 bg-[#3B6EF0] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#2f5bd0]"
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
