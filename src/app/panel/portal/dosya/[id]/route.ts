import { isLoggedIn } from "@/lib/auth";
import { sql } from "@/lib/db";
import { dosyaYaniti } from "@/lib/portal/depo";

/** Yönetici önizlemesi: taslak dosyaları da gösterir, yalnızca panel oturumuyla. */
export async function GET(istek: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(await isLoggedIn()) || !sql || !/^[0-9a-f-]{36}$/.test(id)) return new Response("Bulunamadı", { status: 404 });
  const [d] = await sql`SELECT id, ad, uzanti, boyut::int AS boyut FROM portal_dosyalari WHERE id = ${id} AND hazir AND tur = 'dosya'`;
  return d ? dosyaYaniti(istek, d as { id: string; ad: string; uzanti: string; boyut: number }, false) : new Response("Bulunamadı", { status: 404 });
}
