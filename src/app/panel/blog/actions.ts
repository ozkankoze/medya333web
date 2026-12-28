"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { kayittanYazi, mdYazilar } from "@/lib/blog";
import { ayniKelime, konuBenzerligi } from "@/lib/blog-benzerlik";
import {
  ayarYaz, blogTablolari, durumYaz, kayitBul, kayitEkle, konuDurumu, konular, tumKayitlar,
} from "@/lib/blog-db";
import { kayitDenetle } from "@/lib/blog-denetim";
import { yayinaUygun, type Bulgu } from "@/lib/blog-kalite";
import { blogTazele, gunlukUretim } from "@/lib/blog-robot";
import type { Konu } from "@/lib/blog-takvim";
import { BOS_YAZI, istanbulGunu, slugYap, type BlogDil, type YaziVerisi } from "@/lib/blog-tur";
import { sql } from "@/lib/db";
import { tumHizmetler } from "@/lib/hizmet-rehberi";

const YOL = "/panel/blog";
const GUN = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

const metin = (fd: FormData, k: string, max = 500) =>
  String(fd.get(k) ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);
const secili = (fd: FormData) =>
  fd.getAll("hizmetler").map(String).filter((s) => tumHizmetler.some((h) => h.slug === s));
const kimlik = (fd: FormData) => Number(fd.get("id")) || 0;

async function guard() {
  if (!(await isLoggedIn())) throw new Error("Yetkisiz işlem.");
  if (!sql) throw new Error("DATABASE_URL tanımlı değil.");
  await blogTablolari();
}

function oku(fd: FormData): YaziVerisi {
  return {
    ...BOS_YAZI,
    baslik: metin(fd, "baslik", 200),
    ozet: metin(fd, "ozet", 500),
    kisaCevap: metin(fd, "kisaCevap", 1000),
    icerik: metin(fd, "icerik", 60_000),
    etiket: metin(fd, "etiket", 40) || "Rehber",
    renk: /^#[0-9a-f]{6}$/i.test(metin(fd, "renk")) ? metin(fd, "renk") : BOS_YAZI.renk,
    seoBaslik: metin(fd, "seoBaslik", 200),
    seoAciklama: metin(fd, "seoAciklama", 400),
    anahtar: metin(fd, "anahtar", 120),
    kapak: metin(fd, "kapak", 400),
    kapakAlt: metin(fd, "kapakAlt", 300),
    hizmetler: secili(fd),
    // Satır biçimi: ad | https://…
    kaynaklar: metin(fd, "kaynaklar", 6000)
      .split("\n")
      .map((s) => s.split("|").map((x) => x.trim()))
      .filter(([ad, url]) => ad && /^https:\/\//.test(url ?? ""))
      .map(([ad, url]) => ({ ad, url })),
    guncelleme: GUN.test(metin(fd, "guncelleme")) ? metin(fd, "guncelleme") : "",
    karsilik: slugYap(metin(fd, "karsilik", 80)),
  };
}

export type FormSonucu = { tur: "tamam" | "hata"; mesaj: string; bulgular: Bulgu[]; id?: number };

/** Formdaki tek kapı: kaydet, yayınla, zamanla, taslağa al. */
export async function yaziKaydet(fd: FormData): Promise<FormSonucu> {
  await guard();
  const niyet = metin(fd, "niyet", 20) || "kaydet";
  const eski = kimlik(fd) ? await kayitBul(kimlik(fd)) : null;
  if (kimlik(fd) && !eski) return { tur: "hata", mesaj: "Yazı bulunamadı.", bulgular: [] };

  const veri = oku(fd);
  if (!veri.baslik) return { tur: "hata", mesaj: "Başlık zorunlu.", bulgular: [] };
  const dil: BlogDil = eski?.dil ?? (fd.get("dil") === "en" ? "en" : "tr");
  // Yayına girmiş yazının adresi değişmez: eski bağlantılar kırılırdı.
  const sabit = Boolean(eski && (eski.durum !== "taslak" || eski.yayin));
  const slug = sabit ? eski!.slug : slugYap(metin(fd, "slug", 90) || veri.baslik);
  if (!slug) return { tur: "hata", mesaj: "Adres için başlıkta en az bir harf olmalı.", bulgular: [] };

  if (eski) {
    veri.konu = eski.konu;
    const degisti = eski.icerik !== veri.icerik || eski.baslik !== veri.baslik;
    if (eski.durum === "yayinda" && degisti && veri.guncelleme === eski.guncelleme) veri.guncelleme = istanbulGunu();
  }

  const bulgular = await kayitDenetle({ ...veri, id: eski?.id, slug, dil });
  const uygun = yayinaUygun(bulgular);
  const canli = eski?.durum === "yayinda" || eski?.durum === "zamanli";
  if (!uygun && (niyet === "yayinla" || niyet === "zamanla" || (canli && niyet === "kaydet")) && canli)
    return { tur: "hata", mesaj: "Yayındaki yazı değiştirilmedi: önce aşağıdaki hataları giderin.", bulgular, id: eski!.id };

  let zaman: string | null = null;
  if (niyet === "zamanla") {
    const m = metin(fd, "yayin", 16);
    const t = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(m) ? new Date(`${m}:00+03:00`) : null;
    if (!t || Number.isNaN(t.getTime()) || t.getTime() < Date.now())
      return { tur: "hata", mesaj: "Zamanlamak için ileri bir tarih ve saat seçin.", bulgular, id: eski?.id };
    zaman = t.toISOString();
  }

  let id = eski?.id;
  if (id) {
    const cakisan = (await tumKayitlar()).some((k) => k.id !== id && k.dil === dil && k.slug === slug);
    if (cakisan) return { tur: "hata", mesaj: `/${slug} adresi dolu.`, bulgular, id };
    await sql!`UPDATE blog_yazilari SET slug = ${slug}, veri = ${JSON.stringify(veri)}::jsonb, guncellendi = NOW() WHERE id = ${id}`;
  } else {
    const dolu = dil === "tr" && mdYazilar().some((m) => m.slug === slug);
    id = dolu ? undefined : ((await kayitEkle({ dil, slug, kaynak: "panel", veri })) ?? undefined);
    if (!id) return { tur: "hata", mesaj: `/${slug} adresinde zaten yazı var. Adresi değiştirin.`, bulgular };
  }

  let mesaj = "Kaydedildi.";
  if (niyet === "yayinla" || niyet === "zamanla") {
    if (!uygun) mesaj = "Taslak olarak kaydedildi. Yayınlamak için hataları giderin.";
    else {
      const ilk = eski?.durum === "yayinda" && eski.yayin ? eski.yayin : new Date().toISOString();
      await durumYaz(id, niyet === "zamanla" ? "zamanli" : "yayinda", zaman ?? ilk);
      mesaj = niyet === "zamanla" ? "Zamanlandı." : "Yayınlandı.";
    }
  } else if (niyet === "taslak") {
    // Tarih durur: yazı bir kez yayına girdiyse adresi kilitli kalır.
    await durumYaz(id, "taslak", eski?.yayin ?? null);
    mesaj = "Taslağa alındı.";
  }
  blogTazele();
  return { tur: !uygun && niyet !== "kaydet" && niyet !== "taslak" ? "hata" : "tamam", mesaj, bulgular, id };
}

export async function yaziSilAction(fd: FormData) {
  await guard();
  // Yayındaki yazı silinmeden önce taslağa alınmalı.
  await sql!`DELETE FROM blog_yazilari WHERE id = ${kimlik(fd)} AND durum = 'taslak'`;
  blogTazele();
  redirect(`${YOL}?durum=taslak`);
}

/** Git'teki yazıyı panelde düzenlenebilir hâle getirir; yayın tarihi ve adresi aynı kalır. */
export async function gittenAlAction(fd: FormData) {
  await guard();
  const m = mdYazilar().find((x) => x.slug === metin(fd, "slug", 90));
  if (!m) throw new Error("Yazı bulunamadı.");
  const eski = (await tumKayitlar()).find((k) => k.dil === "tr" && k.slug === m.slug);
  let id = eski?.id ?? null;
  if (!id) {
    id = await kayitEkle({
      dil: "tr", slug: m.slug, kaynak: "panel",
      veri: {
        ...BOS_YAZI,
        baslik: m.baslik, ozet: m.ozet, kisaCevap: m.kisaCevap ?? "", icerik: m.icerik.trim(), etiket: m.etiket,
        renk: m.renk, seoBaslik: m.seoBaslik, seoAciklama: m.seoAciklama, anahtar: m.anahtar, kapak: m.kapak,
        kapakAlt: m.kapakAlt, hizmetler: m.hizmetler, guncelleme: m.guncelleme ?? "",
      },
    });
    if (id) await durumYaz(id, "yayinda", new Date(`${m.tarih}T10:00:00+03:00`).toISOString());
  }
  blogTazele();
  redirect(`${YOL}/${id}`);
}

/* ---------- kategori ---------- */
export async function kategoriKaydetAction(fd: FormData) {
  await guard();
  const ad = metin(fd, "ad", 40);
  const renk = metin(fd, "renk", 7);
  if (!ad || !/^#[0-9a-f]{6}$/i.test(renk)) throw new Error("Ad ve renk zorunlu.");
  await sql!`INSERT INTO blog_kategorileri (ad, renk) VALUES (${ad}, ${renk})
    ON CONFLICT (ad) DO UPDATE SET renk = EXCLUDED.renk`;
  revalidatePath(`${YOL}/kategoriler`);
}

export async function kategoriSilAction(fd: FormData) {
  await guard();
  const ad = metin(fd, "ad", 40);
  const kullanan = (await tumKayitlar()).some((k) => k.etiket === ad) || (await konular()).some((k) => k.kategori === ad && k.durum === "bekliyor");
  if (!kullanan) await sql!`DELETE FROM blog_kategorileri WHERE ad = ${ad}`;
  revalidatePath(`${YOL}/kategoriler`);
}

/* ---------- takvim ---------- */
export async function konuKaydetAction(fd: FormData) {
  await guard();
  const hepsi = await konular();
  const eski = hepsi.find((k) => k.slug === metin(fd, "eski", 90));
  const baslik = metin(fd, "baslik", 160);
  const anahtar = metin(fd, "anahtar", 120);
  const slug = eski?.slug ?? slugYap(metin(fd, "slug", 90) || baslik);
  const don = (m: string) => redirect(`${YOL}/takvim?mesaj=${encodeURIComponent(m)}`);
  if (!baslik || !anahtar || !slug) return don("Başlık ve anahtar kelime zorunlu.");
  const yazilar_ = [
    ...mdYazilar(),
    ...(await tumKayitlar()).filter((k) => k.dil === "tr").map(kayittanYazi),
  ].filter((y) => y.slug !== slug);
  const cakisan =
    hepsi.find((k) => k.slug !== eski?.slug && (k.slug === slug || ayniKelime(k.anahtar, anahtar) || konuBenzerligi(k.baslik, baslik) >= 0.6)) ??
    yazilar_.find((y) => (y.anahtar && ayniKelime(y.anahtar, anahtar)) || konuBenzerligi(y.baslik, baslik) >= 0.6);
  if (cakisan) return don(`Bu konu zaten var: ${cakisan.baslik}`);
  const niyetler = ["Bilgi", "Karar öncesi araştırma", "Sorun çözme", "Satın alma"] as const;
  const sira = eski?.sira ?? Math.max(0, ...hepsi.map((k) => k.sira)) + 1;
  const konu: Konu = {
    slug, sira, baslik, anahtar,
    niyet: niyetler.find((n) => n === metin(fd, "niyet")) ?? "Bilgi",
    kategori: metin(fd, "kategori", 40) || "Rehber",
    hizmetler: secili(fd),
    soru: metin(fd, "soru", 400),
    aci: metin(fd, "aci", 1500),
    ...(metin(fd, "gercek") ? { gercek: metin(fd, "gercek", 1500) } : {}),
    ...(eski?.kapak ? { kapak: eski.kapak, kapakAlt: eski.kapakAlt } : {}),
  };
  await sql!`INSERT INTO blog_konulari (slug, sira, veri) VALUES (${slug}, ${sira}, ${JSON.stringify(konu)}::jsonb)
    ON CONFLICT (slug) DO UPDATE SET veri = EXCLUDED.veri`;
  return don("Konu kaydedildi.");
}

export async function konuDurumAction(fd: FormData) {
  await guard();
  const d = metin(fd, "durum", 20);
  if (d === "bekliyor" || d === "atlandi") await konuDurumu(metin(fd, "slug", 90), d, d === "atlandi" ? "Panelden atlandı" : "");
  revalidatePath(`${YOL}/takvim`);
}

export async function konuSiraAction(fd: FormData) {
  await guard();
  const l = (await konular()).filter((k) => k.durum === "bekliyor");
  const i = l.findIndex((k) => k.slug === metin(fd, "slug", 90));
  const j = i + (fd.get("yon") === "yukari" ? -1 : 1);
  if (i < 0 || j < 0 || j >= l.length) return;
  await sql!`UPDATE blog_konulari SET sira = CASE slug WHEN ${l[i].slug} THEN ${l[j].sira}::int ELSE ${l[i].sira}::int END
    WHERE slug IN (${l[i].slug}, ${l[j].slug})`;
  revalidatePath(`${YOL}/takvim`);
}

/* ---------- otomasyon ---------- */
export async function ayarAction(fd: FormData) {
  await guard();
  const anahtar = fd.get("anahtar") === "otoyayin" ? "otoyayin" : "uretim";
  const ac = fd.get("deger") === "ac";
  if (anahtar === "otoyayin" && ac && fd.get("onay") !== "on")
    redirect(`${YOL}/otomasyon?mesaj=${encodeURIComponent("Otomatik yayını açmak için onay kutusunu işaretleyin.")}`);
  await ayarYaz(anahtar, ac);
  revalidatePath(`${YOL}/otomasyon`);
}

/** Panelden tek seferlik deneme. Sonuç her zaman taslaktır. */
export async function simdiUretAction() {
  await guard();
  const s = await gunlukUretim({ elle: true });
  revalidatePath(YOL);
  redirect(s.yaziId ? `${YOL}/${s.yaziId}` : `${YOL}/otomasyon?mesaj=${encodeURIComponent(s.mesaj)}`);
}
