import type { ReactNode } from "react";
import Link from "next/link";
import { isLoggedIn } from "@/lib/auth";
import { hasDb } from "@/lib/db";
import LoginForm from "../LoginForm";

export const dugme =
  "rounded-lg border border-line px-3.5 py-2 text-[13.5px] text-muted hover:border-accent/60 hover:text-ink";
export const alan =
  "w-full rounded-lg border border-line bg-paper-2/60 px-3 py-2.5 text-[14px] outline-none focus:border-ink";
export const etiket = "mb-1.5 block text-[12px] text-muted";

const SEKME = [
  ["/panel/blog", "Yazılar"],
  ["/panel/blog/yeni", "Yeni yazı"],
  ["/panel/blog/takvim", "Konu takvimi"],
  ["/panel/blog/kategoriler", "Kategoriler"],
  ["/panel/blog/otomasyon", "Otomasyon"],
] as const;

/** Blog panelinin ortak çerçevesi. Girişi burada denetler; içerik `ic` ile ancak girişten sonra hazırlanır. */
export default async function Kabuk({
  yol,
  baslik,
  ic,
}: {
  yol: string;
  baslik: string;
  ic: () => Promise<ReactNode>;
}) {
  if (!(await isLoggedIn())) return <LoginForm />;
  return (
    <div className="min-h-dvh pb-24">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-xl">
        <div className="container-x flex flex-wrap items-center gap-x-5 gap-y-2 py-4 text-[13.5px]">
          <span className="mr-auto text-[15px] font-semibold">Blog</span>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Blog paneli">
            {SEKME.map(([y, ad]) => (
              <Link
                key={y}
                href={y}
                aria-current={y === yol ? "page" : undefined}
                className={y === yol ? "text-ink underline underline-offset-4" : "text-muted hover:text-ink"}
              >
                {ad}
              </Link>
            ))}
          </nav>
          <Link href="/panel" className="text-muted hover:text-ink">
            Panele dön
          </Link>
        </div>
      </header>
      <main className="container-x pt-9">
        <h1 className="display-sm text-[24px] font-semibold">{baslik}</h1>
        {hasDb ? (
          await ic()
        ) : (
          <p className="card mt-6 p-5 text-[14px] leading-relaxed text-muted">
            Veritabanı bağlı değil. Vercel ayarlarında DATABASE_URL tanımlanınca bu bölüm çalışır.
          </p>
        )}
      </main>
    </div>
  );
}
