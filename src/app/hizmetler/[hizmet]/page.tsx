import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnaSayfa from "@/components/AnaSayfa";
import { HizmetSemasi, hizmetMeta } from "@/components/studyo/HizmetAlani";
import { hizmetBul, hizmetler } from "@/lib/hizmetler";

export const revalidate = 60;
export const dynamicParams = false;

type Props = { params: Promise<{ hizmet: string }> };

export function generateStaticParams() {
  return hizmetler.map((h) => ({ hizmet: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = hizmetBul((await params).hizmet);
  return h ? hizmetMeta(h, "tr") : {};
}

export default async function Sayfa({ params }: Props) {
  const h = hizmetBul((await params).hizmet);
  if (!h) notFound();
  return (
    <>
      <HizmetSemasi h={h} dil="tr" />
      <AnaSayfa kod={h.kod} />
    </>
  );
}
