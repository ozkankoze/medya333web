import type { Metadata } from "next";
import { ANA_BASLIK, site } from "@/lib/site";
import { gtagId } from "@/lib/gtag";
import { yaziSiniflari } from "@/lib/yazitipi";
import { kurumSemasi, siteSemasi } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { ga4Id } from "@/lib/olcum";
import Analytics from "@/components/Analytics";
import { metaPixelId } from "@/lib/meta";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    // ⚠️ ARAMA SONUCUNDA GÖRÜNEN BAŞLIK. Marka sloganı değil, insanların
    // Google'a yazdığı ifade başta durmalı — "web tasarım ajansı".
    default: ANA_BASLIK,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "web tasarım",
    "web sitesi yaptırma",
    "kurumsal web sitesi",
    "e-ticaret sitesi",
    "landing page",
    "SEO",
    "web tasarım ajansı",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site.url,
    siteName: site.name,
    title: ANA_BASLIK,
    description: site.description,
    // ⚠️ PAYLAŞIM GÖRSELİ OLMADAN link önizlemesi boş çıkıyordu; WhatsApp ve
    // LinkedIn'de tıklanma oranını doğrudan düşüren bir eksikti.
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: ANA_BASLIK,
    description: site.description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
    languages: { tr: "/", en: "/en", bs: "/bs" },
  },
  // Google Search Console doğrulaması.
  // Search Console "HTML etiketi" yöntemindeki content="..." değerini
  // Vercel'de GOOGLE_SITE_VERIFICATION değişkenine yapıştırman yeterli.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // ⚠️ Kurum şeması TEK YERDE (src/lib/seo.ts). Telefon ve adres `site`
  //    nesnesinden gelir; iki yerde ayrı yazılsaydı biri değiştiğinde
  //    diğeri sessizce eski kalırdı.
  const jsonLd = [kurumSemasi(), siteSemasi()];

  return (
    <html lang="tr" className={yaziSiniflari} suppressHydrationWarning>
      <head>
        {/* Yabancı dil sayfalarında belge dili de doğru olsun. Kök düzen
            statik üretildiği için adresi yalnızca tarayıcı biliyor. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(m){if(m)document.documentElement.lang=m[1]})(/^\\/(en|bs)(\\/|$)/.exec(location.pathname))`,
          }}
        />
        <meta name="theme-color" content="#050508" />

        {/* Google etiketi (gtag.js) — Medya 333 Google Ads */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gtagId}');${ga4Id ? `\ngtag('config', '${ga4Id}');` : ""}`,
          }}
        />
        {/* Meta Pixel — Facebook / Instagram reklamları.
            Dönüşüm olayı (Contact) Analytics.tsx'ten gönderiliyor. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            alt=""
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
          />
        </noscript>
        <JsonLd veri={jsonLd} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
