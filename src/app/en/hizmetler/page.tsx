import { HizmetlerSayfasi, studyoMeta } from "@/components/studyo/sayfalar";

export const revalidate = 3600;
export const metadata = studyoMeta("hizmet", "en");

export default function Sayfa() {
  return <HizmetlerSayfasi dil="en" />;
}
