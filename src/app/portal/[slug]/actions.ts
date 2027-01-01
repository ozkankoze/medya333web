"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { denemeAc, denetle, KILIT_MESAJI, oturumAc, oturumKapat, oturumVar, sifreDogru } from "@/lib/portal/guvenlik";
import { musteriDegisti, projeBul } from "@/lib/portal/veri";

/*
 * Müşterinin yapabildiği her şey bu dosyadadır: giriş, çıkış, yorum ve karar.
 * Görev, rapor, tarih ya da dosya değiştiren bir işlem bilerek yoktur.
 * Proje her işlemde adresten bulunur ve oturum o projeyle eşleştirilir.
 */
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export async function girisAction(_: string | null, fd: FormData): Promise<string | null> {
  const p = await projeBul(String(fd.get("slug") ?? ""));
  if (!p?.acik) return "Bu portal şu an kapalı.";
  const sifre = String(fd.get("sifre") ?? "").trim();
  if (!sifre || sifre.length > 200) return "Proje şifresini yazın.";
  const d = await denemeAc(p.id);
  if (!d.izin) {
    await denetle(p.id, "sistem", "giris_kilitlendi");
    return KILIT_MESAJI;
  }
  const [k] = await sql!`SELECT sifre_ozet FROM portal_projeleri WHERE id = ${p.id}`;
  if (!(await sifreDogru(sifre, k.sifre_ozet))) {
    await denetle(p.id, "musteri", "hatali_giris");
    return "Şifre hatalı. Büyük-küçük harfe dikkat ederek yeniden deneyin.";
  }
  await d.temizle();
  await oturumAc(p.id, p.slug);
  await denetle(p.id, "musteri", "giris");
  redirect(`/${p.slug}`);
}

export async function cikisAction(fd: FormData) {
  const p = await projeBul(String(fd.get("slug") ?? ""));
  if (!p) redirect("/");
  if (await oturumVar(p.id)) await denetle(p.id, "musteri", "cikis");
  await oturumKapat(p.id, p.slug);
  redirect(`/${p.slug}`);
}

export type YanitSonucu = { hata?: string; tamam?: string } | null;

export async function yanitAction(_: YanitSonucu, fd: FormData): Promise<YanitSonucu> {
  const p = await projeBul(String(fd.get("slug") ?? ""));
  if (!p || !(await oturumVar(p.id))) return { hata: "Oturumunuz sona erdi. Sayfayı yenileyip yeniden giriş yapın." };
  const surum = String(fd.get("surum") ?? "");
  const niyet = String(fd.get("niyet") ?? "");
  const metin = String(fd.get("metin") ?? "").replace(/\r\n/g, "\n").trim();
  if (!UUID.test(surum) || !["onay", "revize", "yorum"].includes(niyet)) return { hata: "İşlem anlaşılamadı. Sayfayı yenileyin." };
  if (metin.length > 4000) return { hata: "Metin en fazla 4.000 karakter olabilir." };
  if (niyet !== "onay" && !metin) return { hata: niyet === "revize" ? "Neyin değişmesini istediğinizi yazın." : "Yorumunuzu yazın." };

  if (niyet === "yorum") {
    const [s] = await sql!`INSERT INTO portal_yanitlari (proje_id, surum_id, kimden, tur, metin)
      SELECT s.proje_id, s.id, 'musteri', 'yorum', ${metin} FROM portal_surumleri s JOIN portal_onaylari o ON o.id = s.onay_id
      WHERE s.id = ${surum} AND s.proje_id = ${p.id} AND o.durum <> 'kapali'
        AND (SELECT COUNT(*) FROM portal_yanitlari WHERE proje_id = ${p.id} AND kimden = 'musteri' AND olustu > NOW() - INTERVAL '1 hour') < 60
      RETURNING id`;
    if (!s) return { hata: "Yorum eklenemedi. Sayfayı yenileyip yeniden deneyin." };
  } else {
    // Tek sorgu: karar yalnızca bekleyen işin SON sürümüne ve bir kez verilebilir.
    const [s] = await sql!`WITH is_ AS (
        UPDATE portal_onaylari o SET durum = ${niyet === "onay" ? "onaylandi" : "revize"}
        WHERE o.proje_id = ${p.id} AND o.durum = 'bekliyor'
          AND ${surum}::uuid = (SELECT id FROM portal_surumleri WHERE onay_id = o.id ORDER BY no DESC LIMIT 1)
        RETURNING o.id
      ), kr AS (
        UPDATE portal_surumleri s SET karar = ${niyet}, karar_zamani = NOW() FROM is_
        WHERE s.id = ${surum} AND s.onay_id = is_.id AND s.karar IS NULL RETURNING s.id, s.proje_id
      ) INSERT INTO portal_yanitlari (proje_id, surum_id, kimden, tur, metin)
        SELECT proje_id, id, 'musteri', ${niyet}, ${metin} FROM kr RETURNING id`;
    if (!s) return { hata: "Bu sürüm için artık karar verilemiyor. Sayfayı yenileyip güncel durumu görün." };
    await musteriDegisti(p.id);
  }
  await denetle(p.id, "musteri", `yanit_${niyet}`, surum);
  revalidatePath("/portal/[slug]", "layout");
  return { tamam: niyet === "onay" ? "Onayınız kaydedildi." : niyet === "revize" ? "Revize isteğiniz kaydedildi." : "Yorumunuz eklendi." };
}
