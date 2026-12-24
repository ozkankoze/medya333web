import { HizmetlerSayfasi, studyoMeta } from "@/components/studyo/sayfalar";

export const revalidate = 60;
export const metadata = studyoMeta("hizmet", "tr");

export default function Sayfa() {
  return <HizmetlerSayfasi dil="tr" />;
}
