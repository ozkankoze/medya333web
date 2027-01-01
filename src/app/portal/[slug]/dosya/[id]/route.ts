import { sql } from "@/lib/db";
import { dosyaYaniti } from "@/lib/portal/depo";
import { oturumVar } from "@/lib/portal/guvenlik";
import { projeBul } from "@/lib/portal/veri";

const YOK = () => new Response("Bulunamadı", { status: 404, headers: { "cache-control": "no-store" } });

/** Adresi bilmek yetmez: her istekte oturum, proje ve yayın durumu yeniden denetlenir. */
export async function GET(istek: Request, { params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params;
  const p = await projeBul(slug);
  if (!p || !/^[0-9a-f-]{36}$/.test(id) || !(await oturumVar(p.id))) return YOK();
  const [d] = await sql!`SELECT d.id, d.ad, d.uzanti, d.mime, d.boyut::int AS boyut, d.indirilebilir
    FROM portal_dosyalari d LEFT JOIN portal_raporlari r ON r.id = d.rapor_id
    WHERE d.id = ${id} AND d.proje_id = ${p.id} AND d.tur = 'dosya' AND d.hazir AND (
      (d.yayinda AND (d.rapor_id IS NULL OR r.yayin IS NOT NULL))
      OR EXISTS (SELECT 1 FROM portal_surum_dosyalari s WHERE s.dosya_id = d.id AND s.proje_id = ${p.id}))`;
  if (!d) return YOK();
  const indir = new URL(istek.url).searchParams.get("indir") === "1";
  const gosterilir = /^(image|video)\/|pdf$/.test(d.mime);
  if ((indir || !gosterilir) && !d.indirilebilir) return new Response("Bu dosya indirmeye kapalı.", { status: 403 });
  return dosyaYaniti(istek, d as { id: string; ad: string; uzanti: string; boyut: number }, indir);
}
