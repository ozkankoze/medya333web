import { notFound } from "next/navigation";
import BlogListe, { blogListeMeta } from "@/components/blog/BlogListe";
import { yazilar } from "@/lib/blog";

export const revalidate = 3600;

export const generateMetadata = () => blogListeMeta("en");

/** İlk İngilizce yazı yayınlanana kadar bu adres 404 verir; boş sayfa dizine girmez. */
export default async function EnBlogPage() {
  if (!(await yazilar("en")).length) notFound();
  return <BlogListe dil="en" />;
}
