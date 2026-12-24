import type { DilKodu } from "@/lib/diller";
import type { Project } from "@/lib/projects";

/**
 * Referans açıklamaları veritabanında Türkçe durur; /en ve /bs sayfaları
 * çevirisini buradan alır. Anahtar, sitenin www'siz adresidir. Panelden yeni
 * eklenen ve burada karşılığı olmayan referans Türkçe açıklamasıyla görünür.
 */
const ACIKLAMA: Record<string, { en: string; bs: string }> = {
  "locksansafety.com": {
    en: "E-commerce platform with 400+ products for a maker of LOTO workplace safety equipment. Filters, catalogue download and a fast quote flow.",
    bs: "Web trgovina s više od 400 proizvoda za proizvođača LOTO opreme za zaštitu na radu. Filteri, preuzimanje kataloga i brz put do ponude.",
  },
  "salonkolay.com": {
    en: "Appointment platform for hair and beauty salons. A page for each salon, online booking for customers and a panel for the salon, with calendar, cash, notifications and an iOS app.",
    bs: "Platforma za termine u frizerskim i kozmetičkim salonima. Stranica za svaki salon, online rezervacije i panel za salon: kalendar, blagajna, obavještenja i iOS aplikacija.",
  },
  "maisonazelia.com": {
    en: "Online showcase for a French fashion boutique: clothes, accessories, shoes and jewellery. A cream and black interface, seasonal collections and orders by pre-filled email.",
    bs: "Online izlog za francuski modni butik: odjeća, dodaci, obuća i nakit. Krem-crno sučelje, sezonske kolekcije i narudžba e-mailom s već upisanim podacima.",
  },
  "stoicum.net": {
    en: "An iPhone app and website that turn Stoic philosophy into a daily habit. 90-day programme, AI mentors, audio lessons and an encrypted journal. Live on the App Store.",
    bs: "Aplikacija za iPhone i stranica koje stoičku filozofiju pretvaraju u dnevnu naviku. Program od 90 dana, AI mentori, audio lekcije i šifrirani dnevnik. Dostupno na App Storeu.",
  },
  "sunpide.com": {
    en: "Website of a Black Sea pide restaurant in Ankara. A guide to the pides of Samsun, Trabzon and Görele, plus a digital menu with open prices.",
    bs: "Stranica restorana crnomorske pide u Ankari. Vodič kroz pide iz Samsuna, Trabzona i Görelea i digitalni meni s istaknutim cijenama.",
  },
  "beyperde.com": {
    en: "Curtains, sheers, wallpaper and decorative rugs. One catalogue for windows, walls and floors, with quotes based on measuring and fitting.",
    bs: "Zavjese, til, tapete i dekorativni tepisi. Jedan katalog za prozore, zidove i podove, s ponudom na osnovu mjerenja i montaže.",
  },
  "lockoutturkey.com": {
    en: "Lockout catalogue with 184 products. A guide that lets you pick the point to lock from a picture, a set builder and a quote basket.",
    bs: "Katalog od 184 proizvoda za zaključavanje. Vodič u kojem se mjesto zaključavanja bira na slici, sastavljanje seta i korpa za upit.",
  },
  "ismailin.com": {
    en: "Personal website for a dry bulk chartering broker: overview, résumé, market notes and contact. A dark, five-tab design that looks like a panel.",
    bs: "Lična stranica brokera za iznajmljivanje brodova za rasuti teret: pregled, biografija, tržišni tekstovi i kontakt. Taman dizajn s pet kartica.",
  },
  "otocentermarket.com": {
    en: "Parts finder by OEM and engine code for 2,600+ products and 54 vehicle makes, with compatibility checks at vehicle level.",
    bs: "Tražilica dijelova po OEM i kodu motora za više od 2.600 proizvoda i 54 marke vozila, s provjerom kompatibilnosti za svako vozilo.",
  },
  "nextopluluk.com": {
    en: "A question-and-answer and discussion community built from scratch: topics, up and down votes, comments and accounts, with trending, popular and unanswered lists.",
    bs: "Zajednica za pitanja, odgovore i diskusije napravljena od nule: teme, glasanje, komentari i članstvo, uz liste aktuelnih, popularnih i neodgovorenih tema.",
  },
  "koseisguvenligi.com": {
    en: "Catalogue of 185 lockout and tagout products. Search by product code, categories by energy source, a quote basket with quantities and one-tap WhatsApp quotes.",
    bs: "Katalog od 185 proizvoda za zaključavanje i označavanje. Pretraga po šifri, kategorije po izvoru energije, korpa s količinama i upit na WhatsApp jednim dodirom.",
  },
  "derengigi.com": {
    en: "Experimental identity site for a DJ and producer. Fluid WebGL visuals, an interface that reacts to sound and full-screen typography.",
    bs: "Eksperimentalna stranica DJ-a i producenta. Fluidna WebGL grafika, sučelje koje reaguje na zvuk i tipografija preko cijelog ekrana.",
  },
  "sofilx.com": {
    en: "Compressor and vacuum pump filters. Original and equivalent parts for 40+ brands, cross-reference search and a quote list.",
    bs: "Filteri za kompresore i vakuum pumpe. Originalni i zamjenski dijelovi za više od 40 marki, pretraga po unakrsnim referencama i lista za upit.",
  },
  "gaziefendibaklava.com": {
    en: "Website of a baklava shop in Çekmeköy, Istanbul. Five handmade products and an animation that builds a slice layer by layer as you scroll, ending with directions and one-tap calling.",
    bs: "Stranica prodavnice baklava u Çekmeköyu, Istanbul. Pet ručno rađenih proizvoda i animacija koja pri skrolanju slaže komad sloj po sloj, uz upute do radnje i poziv jednim dodirom.",
  },
  "sofilxloto.com": {
    en: "Lockout and tagout equipment since 2010. Campaign area and quotes through WhatsApp.",
    bs: "Oprema za zaključavanje i označavanje od 2010. Prostor za kampanje i upiti putem WhatsAppa.",
  },
  "nextstopbackpackers.com": {
    en: "Multilingual booking platform for a hostel network. Destination search, date filters and a membership-based pass system.",
    bs: "Višejezična platforma za rezervacije u mreži hostela. Pretraga destinacija, filteri datuma i sistem propusnica za članove.",
  },
  "kkdmarkt.com": {
    en: "A wide catalogue of personal protective equipment, with brand and category filters and fast quotes.",
    bs: "Širok katalog lične zaštitne opreme, s filterima po marki i kategoriji i brzom ponudom.",
  },
  "erenmobilyatasarimatasehir.com": {
    en: "Room-based catalogue and project gallery for a custom furniture workshop in Ataşehir, Istanbul.",
    bs: "Katalog po prostorijama i galerija projekata za radionicu namještaja po mjeri u Ataşehiru, Istanbul.",
  },
  "nexdoviz.com/sigorta": {
    en: "The insurance section of NexDöviz. An information platform on motor, home, earthquake and health insurance, with guides, agency partnerships and information requests.",
    bs: "Odjel osiguranja platforme NexDöviz. Informacije o osiguranju vozila, od zemljotresa i zdravstvenom osiguranju, s vodičima, saradnjom s agencijama i upitima.",
  },
};

const KATEGORI: Record<string, { en: string; bs: string }> = {
  "E-Ticaret": { en: "E-commerce", bs: "Web trgovina" },
  Platform: { en: "Platform", bs: "Platforma" },
  Kurumsal: { en: "Website", bs: "Web stranica" },
  "Kurumsal Web Sitesi": { en: "Website", bs: "Web stranica" },
  "Özel Tasarım": { en: "Custom design", bs: "Dizajn po mjeri" },
};

const anahtar = (url: string) =>
  url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/+$/, "");

export function projeleriCevir(liste: Project[], dil: DilKodu): Project[] {
  if (dil === "tr") return liste;
  return liste.map((p) => ({
    ...p,
    description: ACIKLAMA[anahtar(p.url)]?.[dil] ?? p.description,
    category: KATEGORI[p.category]?.[dil] ?? p.category,
  }));
}
