import { OriginalsSayfasi, studyoMeta } from "@/components/studyo/sayfalar";

export const revalidate = 60;
export const metadata = studyoMeta("originals", "tr");

export default function Sayfa() {
  return <OriginalsSayfasi dil="tr" />;
}
