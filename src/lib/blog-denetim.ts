import { mdYazilar } from "@/lib/blog";
import { tumKayitlar } from "@/lib/blog-db";
import { denetle, type Bulgu, type DenetimBaglami } from "@/lib/blog-kalite";
import type { BlogDil, BlogKaydi, YaziVerisi } from "@/lib/blog-tur";
import { getAtolye } from "@/lib/atolye";
import { tumHizmetler } from "@/lib/hizmet-rehberi";
import { hizmetler } from "@/lib/hizmetler";
import { getProjects } from "@/lib/projects-db";
import { sektorler } from "@/lib/sektor";

/** Denetimin karşılaştıracağı her şey: öteki yazılar, sitedeki yollar, referanslar. */
export async function denetimBaglami(dil: BlogDil, haricId?: number, hazir?: BlogKaydi[]): Promise<DenetimBaglami> {
  const [kayitlar, atolye, projeler] = await Promise.all([hazir ?? tumKayitlar(), getAtolye(), getProjects()]);
  const kendi = kayitlar.find((k) => k.id === haricId);
  const db = kayitlar.filter((k) => k.dil === dil);
  const digerleri = [
    ...db.filter((k) => k.id !== haricId),
    // Panelde düzenlenen git yazısı kendisiyle karşılaştırılmaz.
    ...(dil === "tr" ? mdYazilar().filter((m) => m.slug !== kendi?.slug && !db.some((k) => k.slug === m.slug)) : []),
  ].map(({ slug, baslik, anahtar, icerik }) => ({ slug, baslik, anahtar, icerik }));

  const yollar = new Set<string>(["/", "/hakkimizda", "/blog", "/fuar-cozumleri", "/fuar-cozumleri/katalog"]);
  for (const d of ["", "/en", "/bs"]) {
    if (d) yollar.add(d);
    for (const y of ["/hizmetler", "/projeler", "/originals", "/atolye"]) yollar.add(d + y);
    for (const h of hizmetler) yollar.add(`${d}/hizmetler/${h.slug}`);
    for (const p of atolye) yollar.add(`${d}/atolye/${p.slug}`);
  }
  for (const h of tumHizmetler) yollar.add(`/hizmetler/${h.slug}`);
  for (const s of sektorler) yollar.add(`/${s.slug}`);
  // Yalnızca yayındaki yazılara bağlantı verilebilir.
  for (const m of mdYazilar()) yollar.add(`/blog/${m.slug}`);
  for (const k of kayitlar)
    if (k.durum === "yayinda" || (k.durum === "zamanli" && k.yayin && Date.parse(k.yayin) <= Date.now()))
      yollar.add(`${k.dil === "en" ? "/en" : ""}/blog/${k.slug}`);

  return {
    digerleri,
    hizmetler: tumHizmetler.map((h) => h.slug),
    yollar,
    projeler: projeler.map((p) => p.image_url),
  };
}

export async function kayitDenetle(k: YaziVerisi & { id?: number; slug: string; dil: BlogDil }): Promise<Bulgu[]> {
  return denetle(k, await denetimBaglami(k.dil, k.id));
}
