import { NextResponse } from "next/server";
import { sql, ensureSchema } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * FUAR ÇÖZÜMLERİ — ücretsiz ön analiz / teklif talebi.
 *
 * /api/contact ile aynı altyapıyı (Neon `leads` + Resend) kullanır ama:
 *   • talepler satış ekibine (satis@medya333.com) düşer,
 *   • fuar formunun ek alanları (fuar adı, seçilen hizmetler, UTM) tek bir
 *     okunur mesaj bloğuna toplanır,
 *   • telefon zorunlu değil — e-posta ya da telefondan biri yeterli.
 *
 * ⚠️ SMTP / API anahtarları yalnızca sunucuda (process.env). Frontend'e
 *    hiçbir sır konmaz.
 */

const s = (v: unknown, max = 500) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const kacar = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function bildir(konu: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM; // örn: "Site Formu <bildirim@medya333.com>"
  const to = process.env.FUAR_NOTIFY_EMAIL || "satis@medya333.com";
  if (!key || !from || !to) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject: konu, html }),
    });
  } catch (e) {
    console.error("Fuar e-posta bildirimi gönderilemedi:", e);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Bal küpü (honeypot): botlar bu gizli alanı doldurur.
    if (s(body.sirket_ek)) {
      return NextResponse.json({ ok: true });
    }

    const hizmetler: string[] = Array.isArray(body.hizmetler)
      ? body.hizmetler
          .map((h: unknown) => s(h, 60))
          .filter(Boolean)
          .slice(0, 12)
      : [];

    const alan = {
      firma: s(body.firma, 120),
      ad: s(body.ad, 80),
      email: s(body.email, 120),
      telefon: s(body.telefon, 30),
      website: s(body.website, 160),
      fuar: s(body.fuar, 120),
      aciklama: s(body.aciklama, 2000),
      utm_source: s(body.utm_source, 80),
      utm_medium: s(body.utm_medium, 80),
      utm_campaign: s(body.utm_campaign, 120),
    };

    // Ad + (e-posta ya da telefon) zorunlu.
    if (!alan.ad || (!alan.email && !alan.telefon)) {
      return NextResponse.json(
        { error: "Ad ve e-posta (ya da telefon) zorunludur." },
        { status: 400 }
      );
    }

    const kampanya = [alan.utm_source, alan.utm_medium, alan.utm_campaign]
      .filter(Boolean)
      .join(" / ");

    // Fuar formunun ek alanlarını okunur tek bir mesaja topla — mevcut
    // `leads` şemasını değiştirmeden admin panelinde görünür kalsın.
    const mesaj = [
      alan.website ? `Web sitesi: ${alan.website}` : "",
      alan.fuar ? `Katılacağı fuar: ${alan.fuar}` : "",
      hizmetler.length ? `İhtiyaç duyulan hizmetler: ${hizmetler.join(", ")}` : "",
      alan.aciklama ? `\nAçıklama:\n${alan.aciklama}` : "",
      kampanya ? `\nKampanya: ${kampanya}` : "",
    ]
      .filter(Boolean)
      .join("\n")
      .slice(0, 2000);

    if (!sql) {
      return NextResponse.json(
        {
          error:
            "Form altyapısı henüz kurulmadı. Lütfen WhatsApp veya telefon ile ulaşın.",
        },
        { status: 503 }
      );
    }

    await ensureSchema();
    await sql`
      INSERT INTO leads (name, email, phone, company, service, budget, message)
      VALUES (${alan.ad}, ${alan.email}, ${alan.telefon}, ${alan.firma},
              ${"Fuar Çözümleri"}, ${""}, ${mesaj})
    `;

    const html = `
      <h2>Yeni fuar ön analiz talebi</h2>
      <ul>
        <li><b>Firma:</b> ${kacar(alan.firma) || "-"}</li>
        <li><b>Ad Soyad:</b> ${kacar(alan.ad)}</li>
        <li><b>E-posta:</b> ${kacar(alan.email) || "-"}</li>
        <li><b>Telefon:</b> ${kacar(alan.telefon) || "-"}</li>
        <li><b>Web sitesi:</b> ${kacar(alan.website) || "-"}</li>
        <li><b>Fuar:</b> ${kacar(alan.fuar) || "-"}</li>
        <li><b>Hizmetler:</b> ${kacar(hizmetler.join(", ")) || "-"}</li>
        <li><b>Kampanya:</b> ${kacar(kampanya) || "-"}</li>
      </ul>
      <p><b>Açıklama:</b><br>${kacar(alan.aciklama || "-").replace(/\n/g, "<br>")}</p>
    `;
    await bildir(`Fuar ön analiz talebi — ${alan.ad}`, html);

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("fuar POST error:", e);
    return NextResponse.json(
      { error: "Gönderilemedi. Lütfen WhatsApp'tan ulaşın." },
      { status: 500 }
    );
  }
}
