/**
 * TÜM SİTE AYARLARI BURADA.
 * İletişim bilgilerini, metinleri değiştirmek için sadece bu dosyayı düzenle.
 */

export const site = {
  name: "Medya 333 Web",
  shortName: "333",
  domain: "www.medya333.com",
  // Sitenin gerçekte açıldığı adres. Vercel'de birincil (primary) domain bu;
  // medya333.com ve medya333web.com buraya yönlenir.
  // Sitemap, canonical ve JSON-LD hep bunu kullanır — sonundaki / olmayacak.
  url: "https://www.medya333.com",
  tagline: "Hayal ederiz. Tasarlarız. Hayata geçiririz.",
  description:
    "İstanbul'da web tasarım ve e-ticaret, özel yazılım ve ERP, mobil uygulama, oyun ve AI reklam filmi üreten stüdyo. Hazır tema yok, her iş size özel.",

  // ---- İLETİŞİM ----
  phoneDisplay: "0537 010 86 11",
  phoneRaw: "+905370108611", // tel: linki için, boşluksuz
  whatsapp: "905370108611", // wa.me linki için, + ve boşluk olmadan
  whatsappMessage:
    "Merhaba Medya 333, aklımda bir proje var (web sitesi, yazılım, mobil uygulama, oyun ya da reklam filmi). Konuşabilir miyiz?",
  email: "info@medya333.com",
  // Google İşletme Profili'ndekiyle birebir aynı olmalı; biri değişince diğeri de.
  adres: {
    sokak: "Altınşehir Mahallesi, Ermiş Sokak No:12",
    ilce: "Ümraniye",
    il: "İstanbul",
    postaKodu: "34775",
    ulke: "TR",
  },

  // Instagram kullanıcı adı tek yerde: metinlerde @ ile yazdığımız her
  // yer buradan okuyor, hesap değişince tek satır yetiyor.
  instagramKullanici: "medya333_studio",

  social: {
    instagram: "https://www.instagram.com/medya333_studio/",
    facebook: "",
    linkedin: "https://www.linkedin.com/company/medya333/",
    youtube: "",
  },

  // Alt bilgideki marka satırı. url boşsa link değil, düz yazı olarak çıkar.
  parentBrand: {
    name: "Medya 333",
    url: "",
  },
} as const;

export const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappMessage
)}`;

/** Ana sayfanın arama sonucundaki başlığı; sekmeden dönünce de bu yazılır. */
export const ANA_BASLIK =
  "Web Tasarım Ajansı | Kurumsal ve E-Ticaret Siteleri — Medya 333";
