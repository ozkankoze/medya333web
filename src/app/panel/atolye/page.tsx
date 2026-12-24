import type { Metadata } from "next";
import Link from "next/link";
import { isLoggedIn } from "@/lib/auth";
import { hasDb } from "@/lib/db";
import { tumAtolye } from "@/lib/atolye";
import LoginForm from "../LoginForm";
import AtolyeForm from "./AtolyeForm";
import { durumAction, ilerlemeAction, notEkleAction, silAction, siraAction, yayinAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Açık Atölye Yönetimi",
  robots: { index: false, follow: false },
};

const dugme =
  "rounded-lg border border-line px-3 py-1.5 text-[13px] text-muted hover:border-accent/60 hover:text-ink";

export default async function AtolyePanel({
  searchParams,
}: {
  searchParams: Promise<{ eklendi?: string }>;
}) {
  if (!(await isLoggedIn())) return <LoginForm />;
  const { eklendi } = await searchParams;
  const hepsi = await tumAtolye();
  const bugun = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Istanbul" }).format(new Date());

  return (
    <div className="min-h-dvh pb-24">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-xl">
        <div className="container-x flex h-[68px] items-center justify-between">
          <span className="text-[15px] font-semibold">Açık Atölye</span>
          <span className="flex items-center gap-4 text-[13.5px] text-muted">
            <Link href="/panel" className="hover:text-ink">
              Panele dön
            </Link>
            <Link href="/atolye" className="hover:text-ink">
              Sayfayı gör
            </Link>
          </span>
        </div>
      </header>

      <div className="container-x pt-10">
        {!hasDb && (
          <p className="card mb-8 p-5 text-[14px] leading-relaxed text-muted">
            Veritabanı bağlı değil: liste koddaki haliyle görünüyor, buradan kaydedilemez.
            Yerelde değişiklik için <code>src/lib/atolye-veri.ts</code> dosyasını düzenleyin.
          </p>
        )}
        {eklendi && (
          <p className="mb-8 text-[14px] text-emerald-300">
            Proje eklendi. Yayına almak için listeden &quot;Yayınla&quot; deyin.
          </p>
        )}

        {(["devam", "tamam"] as const).map((durum) => {
          const liste = hepsi.filter((p) => p.durum === durum);
          return (
            <section key={durum} className="mb-14">
              <h2 className="text-[20px] font-semibold">
                {durum === "devam" ? "Devam eden işlerimiz" : "Yeni tamamlanan işlerimiz"}
              </h2>
              <div className="mt-5 space-y-3">
                {liste.map((p, i) => (
                  <div key={p.slug} className="card">
                    <div className="flex flex-wrap items-center gap-2.5 px-5 py-4">
                      <form action={siraAction} className="flex gap-1">
                        <input type="hidden" name="slug" value={p.slug} />
                        <button
                          name="yon"
                          value="yukari"
                          disabled={i === 0}
                          aria-label={`${p.ad} yukarı`}
                          className={`${dugme} disabled:opacity-30`}
                        >
                          ↑
                        </button>
                        <button
                          name="yon"
                          value="asagi"
                          disabled={i === liste.length - 1}
                          aria-label={`${p.ad} aşağı`}
                          className={`${dugme} disabled:opacity-30`}
                        >
                          ↓
                        </button>
                      </form>
                      <span className="ml-1 text-[15px] font-semibold">{p.ad}</span>
                      <span className="text-[13px] text-muted-2">{p.hizmet.tr}</span>
                      {!p.yayinda && (
                        <span className="rounded-full border border-line px-2 py-0.5 text-[11.5px] text-muted-2">
                          Gizli
                        </span>
                      )}

                      <span className="ml-auto flex flex-wrap items-center gap-2">
                        {durum === "devam" && (
                          <form action={ilerlemeAction} className="flex items-center gap-1.5">
                            <input type="hidden" name="slug" value={p.slug} />
                            <input
                              key={p.ilerleme}
                              name="ilerleme"
                              type="number"
                              min={0}
                              max={100}
                              defaultValue={p.ilerleme}
                              aria-label={`${p.ad} ilerleme yüzdesi`}
                              className="w-[68px] rounded-lg border border-line bg-paper-2/60 px-2.5 py-1.5 text-[13.5px] outline-none focus:border-ink"
                            />
                            <button className={dugme}>% güncelle</button>
                          </form>
                        )}
                        <form action={durumAction}>
                          <input type="hidden" name="slug" value={p.slug} />
                          <button className={dugme}>
                            {durum === "devam" ? "Tamamlandı" : "Devam edene al"}
                          </button>
                        </form>
                        <form action={yayinAction}>
                          <input type="hidden" name="slug" value={p.slug} />
                          <button className={dugme}>{p.yayinda ? "Gizle" : "Yayınla"}</button>
                        </form>
                      </span>
                    </div>
                    <details className="border-t border-line">
                      <summary className="cursor-pointer px-5 py-3 text-[13.5px] text-muted hover:text-ink">
                        Günlüğe not ekle ({p.gunluk?.notlar.length ?? 0})
                      </summary>
                      <form action={notEkleAction} className="flex flex-wrap items-center gap-2.5 px-5 pb-5">
                        <input type="hidden" name="slug" value={p.slug} />
                        <input
                          name="tarih"
                          type="date"
                          required
                          defaultValue={bugun}
                          aria-label="Tarih"
                          className="rounded-lg border border-line bg-paper-2/60 px-3 py-2 text-[13.5px] outline-none focus:border-ink"
                        />
                        <input
                          name="not"
                          required
                          maxLength={300}
                          placeholder="Ne tamamlandı?"
                          aria-label="Not"
                          className="min-w-[220px] flex-1 rounded-lg border border-line bg-paper-2/60 px-3 py-2 text-[13.5px] outline-none focus:border-ink"
                        />
                        <label className="flex items-center gap-2 text-[13px] text-muted">
                          <input name="son" type="checkbox" className="h-4 w-4 accent-[#6b5cf0]" />
                          Son tamamlanan olarak göster
                        </label>
                        <button className={dugme}>Ekle</button>
                      </form>
                    </details>
                    <details className="border-t border-line">
                      <summary className="cursor-pointer px-5 py-3 text-[13.5px] text-muted hover:text-ink">
                        Metin, görsel ve video düzenle
                      </summary>
                      <div className="px-5 pb-6 pt-2">
                        <AtolyeForm p={p} />
                        {p.kaynak !== "kod" && (
                          <form action={silAction} className="mt-5 border-t border-line pt-5">
                            <input type="hidden" name="slug" value={p.slug} />
                            <button className="rounded-lg border border-red-500/40 px-4 py-2 text-[13.5px] text-red-300 hover:bg-red-500/10">
                              {p.kaynak === "panel"
                                ? "Projeyi sil"
                                : "Panel değişikliklerini sil, ilk haline döndür"}
                            </button>
                          </form>
                        )}
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <details className="card">
          <summary className="cursor-pointer px-5 py-4 text-[16px] font-semibold">
            Yeni proje ekle
          </summary>
          <div className="px-5 pb-6">
            <AtolyeForm />
          </div>
        </details>
      </div>
    </div>
  );
}
