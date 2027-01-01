import { sql } from "@/lib/db";
import { dosyaYaniti } from "@/lib/portal/depo";
import { projeBul } from "@/lib/portal/veri";

/** Giriş ekranındaki kapak: oturumsuz görünen tek dosya. Yalnızca projenin kapağı seçilmiş görsel döner. */
export async function GET(istek: Request, { params }: { params: Promise<{ slug: string }> }) {
  const p = await projeBul((await params).slug);
  if (!p?.acik || !p.kapakId) return new Response("Bulunamadı", { status: 404 });
  const [d] = await sql!`SELECT id, ad, uzanti, boyut::int AS boyut FROM portal_dosyalari
    WHERE id = ${p.kapakId} AND proje_id = ${p.id} AND hazir AND mime LIKE 'image/%'`;
  return d ? dosyaYaniti(istek, d as { id: string; ad: string; uzanti: string; boyut: number }, false, "private, max-age=300") : new Response("Bulunamadı", { status: 404 });
}
