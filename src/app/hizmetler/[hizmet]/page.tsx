import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnaSayfa from "@/components/AnaSayfa";
import HizmetSayfa, { hizmetSayfaMeta } from "@/components/hizmet/HizmetSayfa";
import { HizmetSemasi, hizmetMeta } from "@/components/studyo/HizmetAlani";
import { hizmetSayfalari, sayfaBul } from "@/lib/hizmet-detay";
import { hizmetBul, hizmetler } from "@/lib/hizmetler";

export const revalidate = 3600;
// false olursa blog panelinden gelen tazeleme (revalidatePath) sayfayı 404 yapar.
// Listede olmayan adresi aşağıdaki notFound() karşılar.
export const dynamicParams = true;

type Props = { params: Promise<{ hizmet: string }> };

export function generateStaticParams() {
  return [...hizmetler, ...hizmetSayfalari].map((h) => ({ hizmet: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hizmet } = await params;
  const s = sayfaBul(hizmet);
  if (s) return hizmetSayfaMeta(s);
  const h = hizmetBul(hizmet);
  return h ? hizmetMeta(h, "tr") : {};
}

export default async function Sayfa({ params }: Props) {
  const { hizmet } = await params;
  // Tek ihtiyacı anlatan bağımsız sayfa
  const s = sayfaBul(hizmet);
  if (s) return <HizmetSayfa s={s} />;
  // Ana sayfanın sekmesi olarak da duran beş ana hizmet
  const h = hizmetBul(hizmet);
  if (!h) notFound();
  return (
    <>
      <HizmetSemasi h={h} dil="tr" />
      <AnaSayfa kod={h.kod} />
    </>
  );
}
