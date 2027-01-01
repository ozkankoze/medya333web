import type { ReactNode } from "react";
import { TEMALAR, type Tema } from "@/lib/portal/tur";

export function Alan({ ad, et, tip = "text", deger, zorunlu, max, satir, ipucu }: { ad: string; et: string; tip?: string; deger?: string; zorunlu?: boolean; max?: number; satir?: number; ipucu?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13.5px] text-ink-2">{et}</span>
      {satir ? <textarea name={ad} rows={satir} defaultValue={deger} maxLength={max} required={zorunlu} className="pn-alan" /> : <input name={ad} type={tip} defaultValue={deger} maxLength={max} required={zorunlu} className="pn-alan" />}
      {ipucu && <span className="mt-1 block text-[13px] text-muted">{ipucu}</span>}
    </label>
  );
}
export function Sec({ ad, et, deger, secenekler, gizliEtiket }: { ad: string; et: string; deger?: string; secenekler: readonly (readonly [string, string])[]; gizliEtiket?: boolean }) {
  return (
    <label className="block">
      <span className={gizliEtiket ? "sr-only" : "mb-1.5 block text-[13.5px] text-ink-2"}>{et}</span>
      <select name={ad} defaultValue={deger} className="pn-alan">{secenekler.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
    </label>
  );
}
export const Kutu = ({ ad, et, secili }: { ad: string; et: string; secili?: boolean }) => (
  <label className="flex min-h-10 items-center gap-2.5 text-[14.5px]"><input type="checkbox" name={ad} defaultChecked={secili} className="h-5 w-5" />{et}</label>
);
export const Gizli = (p: Record<string, string>) => <>{Object.entries(p).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}</>;
export const Not = ({ children }: { children: ReactNode }) => <p className="max-w-[72ch] text-[14.5px] leading-relaxed text-muted">{children}</p>;
export const Kart = ({ baslik, children }: { baslik: string; children: ReactNode }) => (
  <section className="card rounded-2xl p-5 sm:p-6"><h2 className="mb-4 text-[18px] font-medium">{baslik}</h2>{children}</section>
);
export const Ac = ({ et, children }: { et: string; children: ReactNode }) => (
  <details><summary className="w-fit py-1.5 text-[14px] text-muted underline underline-offset-4 hover:text-ink">{et}</summary><div className="pt-4">{children}</div></details>
);

type P = Partial<Record<"ad" | "slug" | "ajans" | "tur" | "asama" | "surum" | "platformlar" | "ekran_yonu" | "kapsam" | "konsept_etiketi" | "baslangic" | "teslim", string>>;
export function ProjeAlanlari({ p = {}, tema }: { p?: P; tema?: Tema }) {
  const t = tema ?? TEMALAR.Pastel;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Alan ad="ad" et="Proje adı" deger={p.ad} max={80} zorunlu />
      <Alan ad="slug" et="Adres (medya333.com/…)" deger={p.slug} max={40} zorunlu ipucu="Küçük harf, rakam ve tire. Örnek: proje-adi" />
      <Alan ad="tur" et="Proje türü" deger={p.tur} max={80} />
      <Alan ad="asama" et="Aktif aşama" deger={p.asama} max={120} />
      <Alan ad="surum" et="Sürüm" deger={p.surum} max={40} />
      <Alan ad="platformlar" et="Platformlar" deger={p.platformlar} max={80} />
      <Alan ad="ekranYonu" et="Ekran yönü" deger={p.ekran_yonu} max={60} ipucu="Boşsa portalda görünmez." />
      <Alan ad="konseptEtiketi" et="Konsept görseli etiketi" deger={p.konsept_etiketi} max={120} ipucu="Boşsa “Konsept Görseli” yazar." />
      <div className="sm:col-span-2"><Alan ad="kapsam" et="Kapsam açıklaması (müşteri görür)" deger={p.kapsam} satir={3} max={1000} ipucu="Genel bakışta proje adının altında görünür." /></div>
      <Alan ad="baslangic" et="Başlangıç" tip="date" deger={p.baslangic} zorunlu />
      <Alan ad="teslim" et="Hedef teslim" tip="date" deger={p.teslim} zorunlu />
      <Sec ad="hazirTema" et="Renk teması" deger={tema ? "ozel" : "Pastel"} secenekler={[["ozel", "Aşağıdaki renkler"], ...Object.keys(TEMALAR).map((k) => [k, k] as const)]} />
      <fieldset><legend className="mb-1.5 text-[13.5px] text-ink-2">Özel renkler</legend>
        <div className="flex flex-wrap gap-3">{([["zemin", "Zemin"], ["yuzey", "Yüzey"], ["murekkep", "Yazı"], ["vurgu", "Vurgu"], ["ikincil", "İkincil"]] as const).map(([k, e]) => (
          <label key={k} className="text-center text-[13px] text-muted"><input type="color" name={`t_${k}`} defaultValue={t[k]} className="block h-10 w-14 rounded-lg" />{e}</label>
        ))}</div>
      </fieldset>
    </div>
  );
}
