import { notFound } from "next/navigation";
import { mdYazilar } from "@/lib/blog";
import { kategoriler, kayitBul } from "@/lib/blog-db";
import { kayitDenetle } from "@/lib/blog-denetim";
import { tumHizmetler } from "@/lib/hizmet-rehberi";
import Kabuk from "../Kabuk";
import SilDugmesi from "../SilDugmesi";
import YaziForm from "../YaziForm";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: "Yazıyı düzenle" };

const ILK: Record<string, { tur: "tamam" | "hata"; mesaj: string }> = {
  kaydet: { tur: "tamam", mesaj: "Kaydedildi." },
  yayinla: { tur: "tamam", mesaj: "Yayınlandı." },
  zamanla: { tur: "tamam", mesaj: "Zamanlandı." },
  eksik: { tur: "hata", mesaj: "Taslak olarak kaydedildi. Yayınlamak için hataları giderin." },
};

/** ISO zamanı, datetime-local alanının istediği İstanbul saatine çevirir. */
const yerel = (iso: string | null) =>
  iso
    ? new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" })
        .format(new Date(iso))
        .replace(" ", "T")
    : "";

export default async function YaziDuzenle({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ilk?: string }>;
}) {
  const { id } = await params;
  const { ilk = "" } = await searchParams;
  return Kabuk({
    yol: "",
    baslik: "Yazıyı düzenle",
    ic: async () => {
      const k = await kayitBul(Number(id));
      if (!k) notFound();
      const bulgular = await kayitDenetle(k);
      return (
        <>
          <YaziForm key={k.id} id={k.id} dil={k.dil} slug={k.slug} durum={k.durum} yayin={yerel(k.yayin)} veri={k}
            bulgular={bulgular} ilk={ILK[ilk] ? { ...ILK[ilk], bulgular } : null} gitte={k.dil === "tr" && mdYazilar().some((m) => m.slug === k.slug)}
            hizmetler={tumHizmetler.map(({ slug, ad, grup }) => ({ slug, ad, grup }))} kategoriler={await kategoriler()} />
          {k.durum === "taslak" && <SilDugmesi id={k.id} />}
        </>
      );
    },
  });
}
