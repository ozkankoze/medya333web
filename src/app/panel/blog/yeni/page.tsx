import { kategoriler } from "@/lib/blog-db";
import { BOS_YAZI } from "@/lib/blog-tur";
import { tumHizmetler } from "@/lib/hizmet-rehberi";
import Kabuk from "../Kabuk";
import YaziForm from "../YaziForm";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: "Yeni yazı" };

export default function YeniYazi() {
  return Kabuk({
    yol: "/panel/blog/yeni",
    baslik: "Yeni yazı",
    ic: async () => (
      <YaziForm dil="tr" slug="" durum="taslak" yayin="" veri={BOS_YAZI} bulgular={null} gitte={false}
        hizmetler={tumHizmetler.map(({ slug, ad, grup }) => ({ slug, ad, grup }))} kategoriler={await kategoriler()} />
    ),
  });
}
