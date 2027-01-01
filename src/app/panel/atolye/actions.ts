"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { sql } from "@/lib/db";
import { veriTazele } from "@/lib/onbellek";
import { tumHizmetler } from "@/lib/hizmet-rehberi";
import {
  atolyeTablosu,
  BOS_GUNLUK,
  BOS_PROJE,
  tumAtolye,
  type AtolyeProje,
  type GunlukNotu,
  type KartBoyu,
  type Medya,
  type Metin,
  type ProjeTuru,
} from "@/lib/atolye";

const YOL = "/panel/atolye";

const metin = (fd: FormData, k: string, max = 500) =>
  String(fd.get(k) ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);

const ucDil = (fd: FormData, k: string, max: number): Metin => ({
  tr: metin(fd, `${k}_tr`, max),
  en: metin(fd, `${k}_en`, max),
  bs: metin(fd, `${k}_bs`, max),
});

const oran = (n: unknown) => Math.min(100, Math.max(0, Math.round(Number(n) || 0)));

/** Yalnızca site içi yol ya da https adresi kabul edilir. */
const adres = (s: string) => (/^(\/(?!\/)|https:\/\/)/.test(s) ? s : "");

const slugYap = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

async function guard() {
  if (!(await isLoggedIn())) throw new Error("Yetkisiz işlem.");
  if (!sql) throw new Error("DATABASE_URL tanımlı değil.");
  await atolyeTablosu();
}

async function yaz(p: AtolyeProje) {
  const { slug, ...veri } = p;
  delete (veri as { kaynak?: string }).kaynak;
  await sql!`
    INSERT INTO atolye (slug, veri) VALUES (${slug}, ${JSON.stringify(veri)}::jsonb)
    ON CONFLICT (slug) DO UPDATE SET veri = EXCLUDED.veri, guncellendi = NOW()
  `;
}

/** Değişiklik sitenin üç dilinde de hemen görünsün. */
function tazele() {
  veriTazele();
  for (const d of ["", "/en", "/bs"]) {
    revalidatePath(d || "/");
    revalidatePath(`${d}/atolye`);
    revalidatePath(`${d}/hizmetler`);
    revalidatePath(`${d}/originals`);
    revalidatePath(`${d}/atolye/[slug]`, "page");
  }
  revalidatePath("/sitemap.xml");
  revalidatePath(YOL);
}

async function bul(fd: FormData) {
  const slug = metin(fd, "slug", 60);
  const p = (await tumAtolye()).find((x) => x.slug === slug);
  if (!p) throw new Error("Proje bulunamadı.");
  return p;
}

/** Satır biçimi: tür | dosya | kapak | TR | EN | BS */
function medyaOku(s: string): Medya[] {
  const turler = ["ekran", "genis", "telefon", "dongu", "film", "galeri"];
  return s
    .split("\n")
    .map((l) => l.split("|").map((x) => x.trim()))
    .filter((l) => turler.includes(l[0]) && adres(l[1] ?? ""))
    .slice(0, 40)
    .map(([tur, src, poster = "", tr = "", en = "", bs = ""]) => ({
      tur: tur as Medya["tur"],
      src,
      ...(adres(poster) ? { poster } : {}),
      aciklama: { tr, en, bs },
    }));
}

const TARIH = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

/** Satır biçimi: tarih | TR | EN | BS | görsel | görsel yazısı TR | EN | BS */
function notlariOku(s: string): GunlukNotu[] {
  return s
    .split("\n")
    .map((l) => l.split("|").map((x) => x.trim()))
    .filter((l) => TARIH.test(l[0]) && l[1])
    .slice(0, 200)
    .map(([tarih, tr, en = "", bs = "", gorsel = "", gtr = "", gen = "", gbs = ""]) => ({
      tarih,
      metin: { tr, en, bs },
      ...(adres(gorsel)
        ? { gorsel, gorselAciklama: { tr: gtr, en: gen, bs: gbs } }
        : {}),
    }));
}

/** Listeden hızlı not: en yeni not aynı zamanda "son tamamlanan" olabilir. */
export async function notEkleAction(fd: FormData) {
  await guard();
  const p = await bul(fd);
  const [yeni] = notlariOku(
    [fd.get("tarih"), fd.get("not")]
      .map((x) => String(x ?? "").replace(/[|\n\r]+/g, " ").trim())
      .join(" | ")
  );
  if (!yeni) throw new Error("Tarih ve not zorunludur.");
  const g = p.gunluk ?? BOS_GUNLUK;
  await yaz({
    ...p,
    gunluk: {
      ...g,
      notlar: [yeni, ...g.notlar],
      ...(fd.get("son") === "on" ? { son: yeni.metin } : {}),
    },
  });
  tazele();
}

export async function kaydetAction(fd: FormData) {
  await guard();
  const ad = metin(fd, "ad", 80);
  if (!ad) throw new Error("Proje adı zorunludur.");
  const hepsi = await tumAtolye();
  const eski = hepsi.find((x) => x.slug === metin(fd, "slug", 60));

  let slug = eski?.slug ?? slugYap(ad);
  if (!eski) {
    if (!slug) throw new Error("Proje adında en az bir harf olmalı.");
    const kok = slug;
    for (let i = 2; hepsi.some((x) => x.slug === slug); i++) slug = `${kok}-${i}`;
  }

  await yaz({
    ...(eski ?? BOS_PROJE),
    slug,
    ad,
    tur: (metin(fd, "tur", 10) || "web") as ProjeTuru,
    boy: (metin(fd, "boy", 10) || "yatay") as KartBoyu,
    kategori: fd.get("kategori") === "original" ? "original" : "musteri",
    durum: fd.get("durum") === "tamam" ? "tamam" : "devam",
    ilerleme: oran(fd.get("ilerleme")),
    hizmet: ucDil(fd, "hizmet", 80),
    ozet: ucDil(fd, "ozet", 220),
    metin: ucDil(fd, "metin", 4000),
    ihtiyac: ucDil(fd, "ihtiyac", 1200),
    cozum: ucDil(fd, "cozum", 1200),
    teslim: ucDil(fd, "teslim", 1200),
    hizmetler: fd.getAll("hizmetler").map(String).filter((s) => tumHizmetler.some((h) => h.slug === s)),
    gorselNotu: ucDil(fd, "gorselNotu", 240),
    kapakEtiketi: ucDil(fd, "kapakEtiketi", 80),
    gunluk: {
      son: ucDil(fd, "gunluk_son", 200),
      asama: ucDil(fd, "gunluk_asama", 200),
      hedef: ucDil(fd, "gunluk_hedef", 200),
      notlar: notlariOku(metin(fd, "gunluk_notlar", 40000)),
    },
    kapak: adres(metin(fd, "kapak")),
    taslak: adres(metin(fd, "taslak")),
    sahne: adres(metin(fd, "sahne")),
    sahneTaslak: adres(metin(fd, "sahneTaslak")),
    onizleme: adres(metin(fd, "onizleme")),
    kapakSahne: fd.get("kapakSahne") === "on",
    odak: /^\d{1,3}% \d{1,3}%$/.test(metin(fd, "odak", 12))
      ? metin(fd, "odak", 12)
      : "50% 50%",
    renk: /^#[0-9a-f]{6}$/i.test(metin(fd, "renk", 7)) ? metin(fd, "renk", 7) : "#6B5CF0",
    // Formda alanı olmayan ayrıntılı alt metin, kayıtta kaybolmasın.
    medya: medyaOku(metin(fd, "medya", 20000)).map((m) => {
      const alt = eski?.medya.find((x) => x.src === m.src)?.alt;
      return alt ? { ...m, alt } : m;
    }),
    baglantilar: metin(fd, "baglantilar", 2000)
      .split("\n")
      .map((l) => l.split("|").map((x) => x.trim()))
      .filter(([b, u]) => b && /^https:\/\//.test(u ?? ""))
      .map(([b, u]) => ({ ad: b, url: u })),
    sira: Number(fd.get("sira")) || 0,
    vitrin: fd.get("vitrin") === "on",
    yayinda: fd.get("yayinda") === "on",
  });
  tazele();
  if (!eski) redirect(`${YOL}?eklendi=${slug}`);
}

export async function ilerlemeAction(fd: FormData) {
  await guard();
  await yaz({ ...(await bul(fd)), ilerleme: oran(fd.get("ilerleme")) });
  tazele();
}

/** Devam edeni tamamlananlara taşır; geri de alır. */
export async function durumAction(fd: FormData) {
  await guard();
  const p = await bul(fd);
  const durum = p.durum === "devam" ? "tamam" : "devam";
  const son = Math.max(
    0,
    ...(await tumAtolye()).filter((x) => x.durum === durum).map((x) => x.sira)
  );
  await yaz({ ...p, durum, sira: son + 1 });
  tazele();
}

export async function yayinAction(fd: FormData) {
  await guard();
  const p = await bul(fd);
  await yaz({ ...p, yayinda: !p.yayinda });
  tazele();
}

/** Komşusuyla yer değiştirir ve listeyi 1, 2, 3… diye yeniden numaralar. */
export async function siraAction(fd: FormData) {
  await guard();
  const p = await bul(fd);
  const yon = fd.get("yon") === "yukari" ? -1 : 1;
  const liste = (await tumAtolye()).filter((x) => x.durum === p.durum);
  const i = liste.findIndex((x) => x.slug === p.slug);
  const j = i + yon;
  if (j < 0 || j >= liste.length) return;
  [liste[i], liste[j]] = [liste[j], liste[i]];
  for (const [n, x] of liste.entries()) if (x.sira !== n + 1) await yaz({ ...x, sira: n + 1 });
  tazele();
}

/**
 * Panelden eklenen projeyi siler. Koddaki bir projede ise panel
 * değişikliklerini siler ve proje koddaki haline döner.
 */
export async function silAction(fd: FormData) {
  await guard();
  await sql!`DELETE FROM atolye WHERE slug = ${metin(fd, "slug", 60)}`;
  tazele();
}
