import BlogListe, { blogListeMeta } from "@/components/blog/BlogListe";

export const revalidate = 3600;

export const generateMetadata = () => blogListeMeta("tr");

export default function BlogPage() {
  return <BlogListe dil="tr" />;
}
