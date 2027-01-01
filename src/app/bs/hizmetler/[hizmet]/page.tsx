import type { Metadata } from "next";
import { notFound } from "next/navigation";
import YabanciSayfa from "@/components/YabanciSayfa";
import { HizmetSemasi, hizmetMeta } from "@/components/studyo/HizmetAlani";
import { SOZLUK } from "@/lib/diller";
import { hizmetBul, hizmetler } from "@/lib/hizmetler";

export const revalidate = 3600;
export const dynamicParams = false;

type Props = { params: Promise<{ hizmet: string }> };

export function generateStaticParams() {
  return hizmetler.map((h) => ({ hizmet: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = hizmetBul((await params).hizmet);
  return h ? hizmetMeta(h, "bs") : {};
}

export default async function Sayfa({ params }: Props) {
  const h = hizmetBul((await params).hizmet);
  if (!h) notFound();
  return (
    <>
      <HizmetSemasi h={h} dil="bs" />
      <YabanciSayfa kod="bs" s={SOZLUK.bs} hizmet={h.kod} />
    </>
  );
}
