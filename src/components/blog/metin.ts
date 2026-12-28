import type { BlogDil } from "@/lib/blog-tur";

export const BLOG_METIN: Record<BlogDil, Record<string, string>> = {
  tr: {
    ana: "Ana sayfa", blog: "Blog", baslik: "Ne yaptığımızı yazıyoruz.",
    giris: "Fiyatlar, süreçler, kendi projelerimizde karşılaştığımız sorunlar ve çözümleri. Genel geçer tavsiye değil, yayındaki işlerden çıkan notlar.",
    meta: "Web sitesi, e-ticaret, grafik tasarım ve SEO üzerine yazdıklarımız. Fiyatlar, süreçler ve kendi projelerimizden çıkardığımız dersler.",
    dk: "dk okuma", oku: "Yazıyı oku", guncel: "Güncelleme", kisa: "Kısa cevap", kaynak: "Kaynaklar",
    cta: "Kendi işiniz için konuşmak isterseniz ne yaptırmak istediğinizi yazın, kapsamı netleştirip teklif verelim.",
    teklif: "Teklif iste", wa: "WhatsApp'tan yaz", hizmet: "İlgili hizmetler", diger: "Diğer yazılar", bos: "İlk yazı yolda.",
  },
  en: {
    ana: "Home", blog: "Blog", baslik: "Notes from our work.",
    giris: "Costs, process, and the problems we ran into on our own projects, with how we solved them.",
    meta: "Notes on websites, e-commerce, graphic design and SEO from Medya 333, a design and software studio in Istanbul, with examples from our own projects.",
    dk: "min read", oku: "Read the post", guncel: "Updated", kisa: "Short answer", kaynak: "Sources",
    cta: "If you want to talk about your own project, tell us what you need. We will define the scope and send a quote.",
    teklif: "Request a quote", wa: "Message us on WhatsApp", hizmet: "Related services", diger: "More posts", bos: "The first post is on its way.",
  },
};
