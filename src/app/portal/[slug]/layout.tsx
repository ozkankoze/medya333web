import type { Metadata, Viewport } from "next";
import "../portal.css";

export const dynamic = "force-dynamic";
// Başlık her proje için aynı: proje adı tarayıcı dışına (paylaşım, önizleme) taşınmaz.
export const metadata: Metadata = {
  title: { absolute: "Proje portalı | Medya333" },
  description: null,
  keywords: null,
  openGraph: null,
  twitter: null,
  alternates: { canonical: null, languages: {} },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};
export const viewport: Viewport = { colorScheme: "light" };

export default function Duzen({ children }: { children: React.ReactNode }) {
  return children;
}
