import { ListeSayfasi, listeMeta } from "@/components/atolye/sayfalar";

export const revalidate = 3600;
export const metadata = listeMeta("tr");

export default function Sayfa() {
  return <ListeSayfasi dil="tr" />;
}
