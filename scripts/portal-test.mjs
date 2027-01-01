/**
 * MÜŞTERİ PORTALI TESTLERİ
 *
 *   npm run build && node scripts/portal-test.mjs
 *
 * Kendi boş, bellekte duran veritabanını ve üretim derlemesini açar; her şey
 * uydurma iki deneme projesiyle yapılır. Gerçek proje verisine ve canlı
 * veritabanına dokunmaz. Bilgisayardaki Chrome'u kullanır.
 */
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import { chromium } from "playwright-core";

process.chdir(new URL("..", import.meta.url).pathname);
const PORT = 3044, DBP = 54444, KOK = `http://localhost:${PORT}`;
const YONETICI = randomBytes(12).toString("hex");
const env = { ...process.env, DATABASE_URL: `postgresql://t:t@localhost:${DBP}/t`, YEREL_DB_PORT: String(DBP), ADMIN_PASSWORD: YONETICI, ADMIN_SECRET: randomBytes(24).toString("hex") };
const surecler = [
  spawn(process.execPath, ["scripts/yerel-db.mjs", "--bellek"], { env, stdio: "ignore" }),
  spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { env, stdio: ["ignore", "pipe", "pipe"] }),
];
let gunluk = "";
surecler[1].stdout.on("data", (d) => (gunluk += d));
surecler[1].stderr.on("data", (d) => (gunluk += d));
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
async function kadar(f, ms = 20000) { const t = Date.now(); for (;;) { if (await f().catch(() => false)) return; if (Date.now() - t > ms) throw new Error("zaman aşımı"); await bekle(150); } }

const sonuc = [];
function dogrula(ad, kosul, ek = "") { sonuc.push([ad, Boolean(kosul), ek]); console.log(`${kosul ? "GEÇTİ " : "KALDI "} ${ad}${!kosul && ek ? `  → ${ek}` : ""}`); }

// Veritabanına doğrudan bakış: saklanan verinin doğruluğunu denetlemek için.
const db = async (query, params = []) => { const y = await (await fetch(`http://127.0.0.1:${DBP}/sql`, { method: "POST", body: JSON.stringify({ query, params }) })).json(); if (!y.rows) throw new Error(y.message); return y.rows.map((r) => Object.fromEntries(y.fields.map((f, i) => [f.name, r[i]]))); };

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const plan = (on) => JSON.stringify({ asamalar: [
  { ad: "Hafta 1", baslangic: "2027-01-04", bitis: "2027-01-10", gorevler: [`${on} görev 1`, `${on} görev 2`, `${on} görev 3`], durum: "tamamlandi" },
  { ad: "Teslim", tur: "teslim", baslangic: "2027-01-11", bitis: "2027-01-14", gorevler: [`${on} görev 4`] } ], raporlar: [{ tarih: "2027-01-08", baslik: "1. hafta raporu" }] });

// EKRAN=klasör verilirse dolu ekranların görüntüsü alınır (deneme projesiyle).
const cek = async (s, ad) => { if (!process.env.EKRAN) return; await s.waitForTimeout(900); await s.screenshot({ path: `${process.env.EKRAN}/deneme-${ad}.png`, fullPage: true }); };

let tarayici;
try {
  await kadar(async () => (await fetch(`http://127.0.0.1:${DBP}`)).ok);
  await kadar(async () => (await fetch(`${KOK}/robots.txt`)).ok);
  tarayici = await chromium.launch({ channel: "chrome", headless: true });
  const yc = await tarayici.newContext({ viewport: { width: 1300, height: 900 } });
  const y = await yc.newPage();
  const cspHata = [], disIstek = [], jsHata = [];

  /* ------------------------------------------------ yönetici ve proje */
  await y.goto(`${KOK}/panel/portal`);
  dogrula("Yönetim paneli giriş ister", await y.getByText("Giriş yap").isVisible());
  await y.fill("#password", YONETICI); await y.click("button:has-text('Giriş yap')");
  await y.waitForURL(`${KOK}/panel`);

  async function projeAc(ad, slug) {
    await y.goto(`${KOK}/panel/portal`);
    const f = y.locator("form").filter({ has: y.locator("[name=plan]") });
    if (!(await f.isVisible())) await y.click("summary:has-text('Yeni proje')");
    await f.locator("[name=ad]").fill(ad); await f.locator("[name=slug]").fill(slug);
    await f.locator("[name=baslangic]").fill("2027-01-04"); await f.locator("[name=teslim]").fill("2027-01-14"); await f.locator("[name=plan]").fill(plan(ad));
    await f.locator("button").click();
    await y.waitForURL(/\/panel\/portal\/[0-9a-f-]{36}/);
    const id = y.url().match(/[0-9a-f-]{36}/)[0];
    await y.click("button:has-text('Şifre oluştur')");
    const sifre = await y.locator("[data-yeni-sifre]").textContent();
    return { id, slug, ad, sifre };
  }
  const A = await projeAc("Deneme A", "deneme-a"), B = await projeAc("Deneme B", "deneme-b");
  const git = (p, b) => y.goto(`${KOK}/panel/portal/${p.id}?b=${b}`);
  const basari = () => y.locator("[role=status]").waitFor();
  dogrula("Plan içe aktarıldı, hiçbir görev tamamlanmış gelmedi", (await db("SELECT COUNT(*) n FROM portal_gorevleri WHERE durum <> 'planlandi'"))[0].n === "0");
  const [oz] = await db("SELECT sifre_ozet FROM portal_projeleri WHERE slug='deneme-a'");
  dogrula("Şifre veritabanında yalnızca scrypt özeti", oz.sifre_ozet.startsWith("scrypt$") && !oz.sifre_ozet.includes(A.sifre));
  await y.goto(`${KOK}/panel/portal`); const f2 = y.locator("form").filter({ has: y.locator("[name=plan]") });
  await y.click("summary:has-text('Yeni proje')"); await f2.locator("[name=ad]").fill("X"); await f2.locator("[name=slug]").fill("hizmetler"); await f2.locator("[name=baslangic]").fill("2027-01-04"); await f2.locator("[name=teslim]").fill("2027-01-14"); await f2.locator("button").click();
  dogrula("Sitenin kendi adresi projeye verilemez", await y.getByText("sitenin kendi sayfasına ait").waitFor().then(() => true, () => false));

  /* -------------------------------------------------- erişim ve giriş */
  await bekle(0);
  await kadar(async () => (await fetch(`${KOK}/deneme-a`)).status === 200, 45000);
  dogrula("Erişim açılmadan portal kapalı", (await (await fetch(`${KOK}/deneme-a`)).text()).includes("Bu portal şu an kapalı"));
  for (const p of [A, B]) { await git(p, "proje"); await y.check("[name=onay]"); await y.click("button:has-text('Erişimi aç')"); await basari(); }

  const mc = await tarayici.newContext({ viewport: { width: 1300, height: 900 } });
  const m = await mc.newPage();
  m.on("console", (k) => k.type() === "error" && cspHata.push(k.text())); m.on("pageerror", (e) => jsHata.push(e.message));
  m.on("requestfinished", (r) => !r.url().startsWith(KOK) && !/^(data|blob):/.test(r.url()) && disIstek.push(r.url()));
  const alt = ["", "/takvim", "/gorevler", "/raporlar", "/galeri", "/dosyalar", "/onaylar", "/gecmis"];
  let sizinti = 0;
  for (const s of alt) { const t = await (await fetch(`${KOK}/deneme-a${s}`)).text(); if (/görev 1|hafta raporu/.test(t) || !t.includes("Proje şifresi")) sizinti++; }
  dogrula("Oturumsuz 8 adresin hepsi yalnızca giriş ekranı döner, veri sızmaz", sizinti === 0, String(sizinti));
  const rsc = await (await fetch(`${KOK}/deneme-a/gorevler`, { headers: { rsc: "1" } })).text();
  dogrula("Oturumsuz RSC (veri) isteğinde görev yok", !/görev 1/.test(rsc));
  dogrula("İç adres /portal/… dışarıdan 404", (await fetch(`${KOK}/portal/deneme-a`)).status === 404);

  async function gir(s, p, sifre) { await s.goto(`${KOK}/${p.slug}`); await s.fill("#sifre", sifre); await s.click("button:has-text('Projeye giriş')"); }
  await gir(m, A, "yanlis-sifre-123");
  dogrula("Yanlış şifre uyarısı", await m.getByText("Şifre hatalı").waitFor().then(() => true, () => false));
  await m.fill("#sifre", "gorunsun"); await m.click("button:has-text('Göster')");
  dogrula("Şifre göster/gizle", (await m.getAttribute("#sifre", "type")) === "text");
  await gir(m, A, B.sifre); await m.getByText("Şifre hatalı").waitFor();
  dogrula("B projesinin şifresi A'yı açmaz", await m.locator("#sifre").isVisible());
  await gir(m, A, A.sifre); await m.locator(".prt-ilerleme").waitFor();
  dogrula("Doğru şifre genel bakışı açar", (await m.locator(".sayi").textContent()) === "%0");
  // Projeye özel alanlar: boşken görünmez, doldurulunca müşteri ekranına çıkar.
  dogrula("Boş ekran yönü satırı gösterilmez", !(await m.content()).includes("Ekran yönü"));
  await git(A, "proje"); for (const [k, v] of [["ekranYonu", "Yatay deneme"], ["kapsam", "KAPSAM-METNI <b>x</b>"], ["konseptEtiketi", "ETIKET-METNI"]]) await y.locator(`[name=${k}]`).fill(v);
  await y.click("button:has-text('Bilgileri kaydet')"); await basari(); await m.reload();
  dogrula("Ekran yönü ve kapsam açıklaması genel bakışta, düz yazı olarak", await m.getByText("Yatay deneme").isVisible() && await m.getByText("KAPSAM-METNI <b>x</b>").isVisible());
  dogrula("Yeni alanlar B projesine karışmaz", (await db("SELECT ekran_yonu || kapsam || konsept_etiketi AS n FROM portal_projeleri WHERE slug='deneme-b'"))[0].n === "");
  const [ck] = (await mc.cookies(`${KOK}/deneme-a`)).filter((c) => c.name.startsWith("m333_portal"));
  dogrula("Çerez HttpOnly, Secure, SameSite=Lax ve yalnızca kendi yolunda", ck.httpOnly && ck.secure && ck.sameSite === "Lax" && ck.path === "/deneme-a");
  dogrula("Oturum jetonu veritabanında yalnızca özet", !(await db("SELECT ozet FROM portal_oturumlari")).some((o) => o.ozet === ck.value));
  const bas = (await m.reload()).headers();
  dogrula("noindex, no-store ve nonce'lu CSP başlıkları", /noindex/.test(bas["x-robots-tag"]) && /no-store/.test(bas["cache-control"]) && /nonce-/.test(bas["content-security-policy"]));
  const musteriCerez = { cookie: `${ck.name}=${ck.value}` };

  /* -------------------------------------------------- yetki sınırları */
  await m.goto(`${KOK}/panel/portal/${A.id}`);
  dogrula("Müşteri oturumu yönetim panelini açmaz", await m.getByText("Yönetim Paneli").isVisible() && !(await m.content()).includes("görev 1"));
  dogrula("Müşteri çerezi yol dışında gönderilse de panel kapalı", !(await (await fetch(`${KOK}/panel/portal/${A.id}`, { headers: musteriCerez })).text()).includes("görev 1"));
  dogrula("A oturumu B projesini açmaz", (await (await fetch(`${KOK}/deneme-b/gorevler`, { headers: musteriCerez })).text()).includes("Proje şifresi"));
  const [bOt] = await db("SELECT id FROM portal_projeleri WHERE slug='deneme-b'");
  dogrula("A jetonu B çerezinin adıyla da geçmez", (await (await fetch(`${KOK}/deneme-b`, { headers: { cookie: `m333_portal_${bOt.id.slice(0, 8)}=${ck.value}` } })).text()).includes("Proje şifresi"));

  /* ------------------------------------------- görevler ve ilerleme */
  await git(A, "plan"); await y.click("button[aria-label='Deneme A görev 1: tamamlandı yap']"); await basari();
  await m.goto(`${KOK}/deneme-a`);
  dogrula("1/4 görev tamamlanınca portal %25 gösterir", (await m.locator(".sayi").textContent()) === "%25");
  await m.goto(`${KOK}/deneme-a/gorevler`);
  dogrula("Tamamlanan görev yeşil tikli", await m.locator(".isaret[data-d=tamamlandi] svg").count() === 1);
  const satir = y.locator("li").filter({ hasText: "Deneme A görev 2" });
  await satir.locator("summary").click(); await satir.locator("[name=durum]").selectOption("test"); await satir.locator("[name=ic_not]").fill("GIZLI-IC-NOT maliyet 500"); await satir.locator("[name=aciklama]").fill("<img src=x onerror=alert(1)>Açıklama"); await satir.getByRole("button", { name: "Görevi kaydet" }).click(); await basari();
  await m.reload(); const gh = await m.content();
  dogrula("Durum değişikliği portala yansır, test aşaması ilerlemeyi artırmaz", gh.includes("Test ediliyor") && (await (await m.goto(`${KOK}/deneme-a`)).text()).includes("%<!-- -->25"));
  dogrula("Kurum içi not müşteriye gitmez", !gh.includes("GIZLI-IC-NOT"));
  dogrula("Görev metnindeki HTML çalışmaz, düz yazı görünür", !gh.includes("<img src=\"x\"") && gh.includes("&lt;img src=x"));
  dogrula("Müşteri sayfasında görev değiştiren form yok", (await (await fetch(`${KOK}/deneme-a/gorevler`, { headers: musteriCerez })).text()).match(/<form/g)?.length <= 2);

  /* ---------------------------------------------------------- rapor */
  await git(A, "rapor"); await y.locator("button:has-text('Raporu yayınla')").click();
  dogrula("Boş rapor yayınlanamaz", await y.getByText("Boş rapor yayınlanmaz").waitFor().then(() => true, () => false));
  await y.locator("summary:has-text('Raporu düzenle')").first().click(); const rf = y.locator("form").filter({ has: y.locator("[name=rapor]") }).first();
  await rf.locator("[name=yapilan]").fill("TASLAK-METNI yapıldı"); await rf.locator("[name=ic_not]").fill("RAPOR-IC-NOT"); await rf.locator("button").click(); await basari();
  await m.goto(`${KOK}/deneme-a/raporlar`); let rh = await m.content();
  dogrula("Taslak rapor müşteriye gitmez, 'henüz yayınlanmadı' yazar", !rh.includes("TASLAK-METNI") && rh.includes("Rapor henüz yayınlanmadı"));
  await y.locator("button:has-text('Raporu yayınla')").click(); await basari(); await m.reload(); rh = await m.content();
  dogrula("Yayınlanan rapor görünür, iç not görünmez", rh.includes("TASLAK-METNI") && !rh.includes("RAPOR-IC-NOT") && /Genel ilerleme: %(<!-- -->)?25/.test(rh));

  await cek(m, "rapor");

  /* --------------------------------------------------------- dosyalar */
  async function yukle(p, ad, icerik, gorunen) { await git(p, "dosya"); await y.setInputFiles("[name=dosya]", { name: ad, mimeType: "application/octet-stream", buffer: icerik }); await y.locator("form").filter({ has: y.locator("[name=dosya][type=file]") }).locator("[name=ad]").fill(gorunen); await y.click("button:has-text('Yükle')"); const d = y.locator("p[aria-live]"); await kadar(async () => /Yüklendi|yüklen(e)?me(di|z)|uyuşmuyor/.test(await d.textContent())); return d.textContent(); }
  dogrula("Görsel yüklenir", /Yüklendi/.test(await yukle(A, "a.png", PNG, "A görseli")));
  dogrula("PNG uzantılı sahte dosya reddedilir", /uyuşmuyor/.test(await yukle(A, "sahte.png", Buffer.from("<html><script>alert(1)</script></html>"), "Sahte")));
  dogrula("HTML ve SVG yüklenemez", /yüklenemez/.test(await yukle(A, "x.svg", Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'/>"), "SVG")));
  const buyuk = Buffer.concat([Buffer.from("%PDF-1.4\n"), randomBytes(7 * 1024 * 1024)]);
  dogrula("7 MB dosya parça parça yüklenir", /Yüklendi/.test(await yukle(A, "b.pdf", buyuk, "Büyük sunum")));
  await yukle(B, "b.png", PNG, "B görseli");
  const d = Object.fromEntries((await db("SELECT ad, id FROM portal_dosyalari")).map((x) => [x.ad, x.id]));
  const dosya = (slug, id, h = {}, ek = "") => fetch(`${KOK}/${slug}/dosya/${id}${ek}`, { headers: h });
  dogrula("Yayınlanmamış dosya, adresi bilinse de 404", (await dosya("deneme-a", d["A görseli"], musteriCerez)).status === 404);
  async function yayinla(ad, indir) { await git(A, "dosya"); const k = y.locator("section").filter({ has: y.locator(`h2:text-is("${ad}")`) }); await k.locator("summary").click(); await k.locator("[name=yayinda]").check(); if (indir) await k.locator("[name=indirilebilir]").check(); await k.locator("button:has-text('Dosyayı kaydet')").click(); await basari(); }
  await yayinla("A görseli", false); await yayinla("Büyük sunum", true);
  dogrula("Yayınlanan görsel oturumla açılır", (await dosya("deneme-a", d["A görseli"], musteriCerez)).headers.get("content-type") === "image/png");
  dogrula("Aynı dosya oturumsuz 404", (await dosya("deneme-a", d["A görseli"])).status === 404);
  dogrula("İndirmeye kapalı dosya indirilemez (403)", (await dosya("deneme-a", d["A görseli"], musteriCerez, "?indir=1")).status === 403);
  const inen = Buffer.from(await (await dosya("deneme-a", d["Büyük sunum"], musteriCerez, "?indir=1")).arrayBuffer());
  dogrula("İndirilen dosya yüklenenle bayt bayt aynı", inen.equals(buyuk));
  const ar = await dosya("deneme-a", d["Büyük sunum"], { ...musteriCerez, range: "bytes=3145700-3145799" });
  dogrula("Aralık (Range) isteği parça sınırında doğru", ar.status === 206 && Buffer.from(await ar.arrayBuffer()).equals(buyuk.subarray(3145700, 3145800)));
  dogrula("B'nin dosyası A üzerinden açılmaz", (await dosya("deneme-a", d["B görseli"], musteriCerez)).status === 404);
  dogrula("Yönetici dosya adresi müşteriye kapalı", (await fetch(`${KOK}/panel/portal/dosya/${d["A görseli"]}`, { headers: musteriCerez })).status === 404);
  dogrula("Yükleme adresi oturumsuz ve başka siteden reddedilir", (await fetch(`${KOK}/panel/portal/yukle?dosya=${d["A görseli"]}&sira=0`, { method: "POST", body: "x", headers: { origin: KOK } })).status === 401 && (await fetch(`${KOK}/panel/portal/yukle`, { method: "POST", body: "x", headers: { origin: "https://kotu.example" } })).status === 403);
  await db("UPDATE portal_dosyalari SET konsept = TRUE WHERE ad = 'A görseli' RETURNING id");
  const kapak = () => fetch(`${KOK}/deneme-a/kapak`).then((r) => r.status);
  await git(A, "dosya"); const kg = y.locator("section").filter({ has: y.locator('h2:text-is("A görseli")') });
  await kg.locator("summary").click(); await kg.locator("button:has-text('Proje kapağı yap')").click(); await basari(); const kapakVar = await kapak();
  await git(A, "dosya"); await kg.locator("summary").click(); await kg.locator("button:has-text('Kapaktan kaldır')").click(); await basari();
  dogrula("Kapak seçilir, kaldırılınca giriş ekranından düşer ve dosya silinmez", kapakVar === 200 && await kapak() === 404 && (await db("SELECT 1 FROM portal_dosyalari WHERE ad = 'A görseli'")).length === 1);
  await m.goto(`${KOK}/deneme-a/galeri`); const etiketli = await m.locator("button.cer .konsept").textContent(); await m.locator("button.cer").click();
  dogrula("Galeride görsel büyür", await m.locator("dialog[open] img").isVisible());
  dogrula("Projenin konsept etiketi küçük ve büyük görselde yazar", etiketli === "ETIKET-METNI" && await m.locator("dialog[open]").getByText("ETIKET-METNI").isVisible());

  await m.keyboard.press("Escape");
  const bos = await tarayici.newPage();
  const film = Buffer.from(await bos.evaluate(async () => {
    const t = document.createElement("canvas"); t.width = 160; t.height = 90; const c = t.getContext("2d"), k = new MediaRecorder(t.captureStream(20), { mimeType: "video/webm" }), p = [];
    k.ondataavailable = (e) => p.push(e.data); const bitti = new Promise((r) => (k.onstop = r)); k.start();
    for (let i = 0; i < 24; i++) { c.fillStyle = `hsl(${i * 15} 70% 60%)`; c.fillRect(0, 0, 160, 90); await new Promise((r) => setTimeout(r, 50)); }
    k.stop(); await bitti; return [...new Uint8Array(await new Blob(p).arrayBuffer())];
  }));
  await bos.close(); await yukle(A, "v.webm", film, "A videosu"); await yayinla("A videosu", false);
  await m.goto(`${KOK}/deneme-a/galeri`);
  dogrula("Galeride video oynar", await m.locator("video").first().evaluate(async (v) => { v.muted = true; await v.play(); await new Promise((r) => setTimeout(r, 500)); return v.currentTime > 0; }).catch(() => false));

  /* ------------------------------------------------- onay ve revize */
  await git(A, "onay"); const of = y.locator("form").filter({ has: y.locator("[name=baslik]") });
  await of.locator("[name=baslik]").fill("Logo"); await of.locator(`[value="${d["A görseli"]}"]`).check(); await of.locator("button").click(); await basari();
  await m.goto(`${KOK}/deneme-a/onaylar`);
  await m.click("button:has-text('Revize istiyorum')"); await m.fill("textarea", "Kulaklar büyüsün <b>x</b>"); await m.click("button:has-text('Revize isteğini gönder')");
  await m.getByText("Revize istendi").first().waitFor();
  const [k1] = await db("SELECT karar, karar_zamani FROM portal_surumleri WHERE no=1");
  dogrula("Revize tarih ve saatiyle kaydedildi", k1.karar === "revize" && k1.karar_zamani);
  dogrula("Karar sonrası aynı sürüme yeni karar verilemez", (await m.locator("button:has-text('Onaylıyorum')").count()) === 0);
  await git(A, "onay"); dogrula("Yönetici revize metnini görür", await y.getByText("Kulaklar büyüsün <b>x</b>").isVisible());
  await y.click("button:has-text('Revizeyi işleme al')"); await basari();
  await y.click("summary:has-text('Yeni sürüm sun')"); const vf = y.locator("form").filter({ has: y.locator("[name=onay]") }).first(); await vf.locator("[name=notu]").fill("Kulaklar büyütüldü"); await vf.locator("button").click(); await basari();
  await m.goto(`${KOK}/deneme-a/onaylar`); const eski = await mc.newPage(); await eski.goto(`${KOK}/deneme-a/onaylar`);
  await m.click("button:has-text('Onaylıyorum')"); await m.click("button:has-text('Onayı gönder')"); await m.locator(".durum:has-text('Onaylandı')").waitFor();
  await eski.click("button:has-text('Revize istiyorum')"); await eski.fill("textarea", "geç kaldım"); await eski.click("button:has-text('Revize isteğini gönder')");
  dogrula("Eski sekmeden ikinci karar reddedilir", await eski.getByText("artık karar verilemiyor").waitFor().then(() => true, () => false)); await eski.close();
  await m.reload(); await m.click("summary:has-text('Önceki sürümler')");
  dogrula("Önceki sürüm ve revize isteği korunuyor", await m.getByText("Kulaklar büyüsün").isVisible());
  await m.click("button:has-text('Yorum ekle')"); await m.fill("textarea", "Teşekkürler"); await m.click("button:has-text('Yorumu gönder')");
  dogrula("Yorum eklenir", await m.getByText("Yorumunuz eklendi").waitFor().then(() => true, () => false));
  await m.reload(); await m.click("summary:has-text('Önceki sürümler')"); await cek(m, "onay"); await git(A, "onay"); await cek(y, "panel-onay");
  await git(A, "dosya"); const gk = y.locator("section").filter({ has: y.locator('h2:text-is("A görseli")') }); await gk.locator("summary").click(); await gk.locator("button:has-text('Dosyayı sil')").click();
  dogrula("Onaya sunulmuş dosya silinemez", await y.getByText("Onaya sunulmuş dosya silinmez").waitFor().then(() => true, () => false));
  let bag = false; try { await db("INSERT INTO portal_gorevleri (proje_id, asama_id, sira, ad) SELECT $1, id, 9, 'x' FROM portal_asamalari WHERE proje_id = $2 LIMIT 1", [B.id, A.id]); } catch { bag = true; }
  dogrula("Veritabanı projeler arası bağı reddeder", bag);

  /* ------------------------------------------------------ güncelleme */
  await git(A, "guncelleme"); await y.fill("[name=baslik]", "TASLAK-DUYURU"); await y.click("button:has-text('Taslak kaydet')"); await basari();
  await m.goto(`${KOK}/deneme-a/gecmis`); const g1 = await m.content();
  await y.locator("summary:has-text('Düzenle')").click(); await y.locator("form").filter({ has: y.locator("[name=duyuru]") }).locator("button:has-text('Yayınla')").click(); await basari(); await m.reload();
  dogrula("Taslak güncelleme gizli, yayınlanınca görünür", !g1.includes("TASLAK-DUYURU") && (await m.content()).includes("TASLAK-DUYURU"));

  /* --------------------------------------------- başka site (CSRF) */
  const sayi = async () => (await db("SELECT COUNT(*) n FROM portal_yanitlari"))[0].n, once = await sayi();
  const sayfa = await (await fetch(`${KOK}/deneme-a`)).text(); const gizli = [...sayfa.matchAll(/<input type="hidden" name="(\$ACTION[^"]*)"(?: value="([^"]*)")?/g)];
  const cf = new FormData(); gizli.forEach(([, a, v]) => cf.append(a, (v ?? "").replaceAll("&quot;", '"'))); cf.append("slug", "deneme-a"); cf.append("sifre", A.sifre);
  const cs = await fetch(`${KOK}/deneme-a`, { method: "POST", body: cf, redirect: "manual", headers: { origin: "https://kotu.example", ...musteriCerez } });
  dogrula("Başka siteden gönderilen form işlenmez", gizli.length > 0 && !cs.headers.get("set-cookie") && cs.status >= 400 && (await sayi()) === once, `durum ${cs.status}`);

  /* ------------------------------------------ oturum sonu ve çıkış */
  await db("UPDATE portal_oturumlari SET bitis = NOW() - INTERVAL '1 minute'"); await m.goto(`${KOK}/deneme-a/gorevler`);
  dogrula("Süresi dolan oturum giriş ekranına döner", await m.locator("#sifre").isVisible());
  await gir(m, A, A.sifre); await m.locator(".prt-ilerleme").waitFor(); await db("UPDATE portal_oturumlari SET son_kullanim = NOW() - INTERVAL '25 hours'"); await m.reload();
  dogrula("24 saat kullanılmayan oturum kapanır", await m.locator("#sifre").isVisible());
  await gir(m, A, A.sifre); await m.locator(".prt-ilerleme").waitFor(); const [c2] = (await mc.cookies(`${KOK}/deneme-a`)).filter((c) => c.name.startsWith("m333_portal"));
  await m.click("button:has-text('Güvenli çıkış')"); await m.locator("#sifre").waitFor();
  dogrula("Çıkıştan sonra eski çerez sunucuda da geçersiz", (await (await fetch(`${KOK}/deneme-a`, { headers: { cookie: `${c2.name}=${c2.value}` } })).text()).includes("Proje şifresi"));
  await m.goBack().catch(() => {}); await bekle(300); dogrula("Geri tuşu özel veriyi göstermez", !(await m.content()).includes("prt-ilerleme"));
  await gir(m, A, A.sifre); await m.locator(".prt-ilerleme").waitFor(); await git(A, "proje"); await y.click("button:has-text('Şifreyi değiştir')"); const yeni = await y.locator("[data-yeni-sifre]").textContent(); await m.reload();
  dogrula("Şifre değişince açık oturum kapanır", await m.locator("#sifre").isVisible());
  await gir(m, A, A.sifre); await m.getByText("Şifre hatalı").waitFor(); await gir(m, A, yeni); await m.locator(".prt-ilerleme").waitFor();
  dogrula("Eski şifre geçmez, yenisi geçer", true);
  await git(A, "proje"); await y.click("button:has-text('Erişimi kapat')"); await basari(); await m.reload();
  dogrula("Erişim kapanınca müşteri anında dışarıda", await m.getByText("Bu portal şu an kapalı").isVisible());
  await git(B, "proje"); await y.click("button:has-text('Projeyi arşivle')"); await basari();
  dogrula("Arşivlenen proje müşteriye kapanır, kayıtları durur", (await (await fetch(`${KOK}/deneme-b`)).text()).includes("şu an kapalı") && (await db("SELECT COUNT(*) n FROM portal_gorevleri WHERE proje_id=$1", [B.id]))[0].n === "4");

  /* -------------------------------------------------- deneme sınırı */
  await git(A, "proje"); await y.check("[name=onay]"); await y.click("button:has-text('Erişimi aç')"); await basari(); await db("DELETE FROM portal_denemeleri");
  for (let i = 0; i < 5; i++) { await gir(m, A, `yanlis-${i}`); await m.getByText("Şifre hatalı").waitFor(); }
  await gir(m, A, yeni);
  dogrula("5 hatalı denemeden sonra doğru şifre de bekletilir", await m.getByText("Çok fazla hatalı deneme").waitFor().then(() => true, () => false));
  const pm = await (await tarayici.newContext()).newPage(); await pm.goto(`${KOK}/panel`);
  for (let i = 0; i < 5; i++) { await pm.fill("#password", `yanlis-${i}`); await pm.click("button:has-text('Giriş yap')"); await pm.getByText("Şifre hatalı").waitFor(); await bekle(150); }
  await pm.fill("#password", YONETICI); await pm.click("button:has-text('Giriş yap')");
  dogrula("Yönetim panelinde de deneme sınırı var", await pm.getByText("Çok fazla hatalı deneme").waitFor().then(() => true, () => false));
  const den = await db("SELECT islem, ayrinti, ip_ozet FROM portal_denetim");
  dogrula("Yönetici işlemleri kayıtta, şifre kayıtta yok", ["proje_olusturuldu", "sifre_degisti", "erisim_acildi", "rapor_yayinlandi", "onaya_sunuldu", "arsivlendi"].every((i) => den.some((x) => x.islem === i)) && !JSON.stringify(den).includes(yeni));

  /* ------------------------------------- mevcut site ve dış izleyici */
  dogrula("Portalda dış siteye hiç istek gitmedi (Google, Meta yok)", disIstek.length === 0, disIstek.slice(0, 3).join(" "));
  dogrula("Portalda JavaScript hatası yok", jsHata.length === 0, jsHata.slice(0, 2).join(" | "));
  const beklenmeyen = cspHata.filter((h) => !/Content Security Policy|googletagmanager|404|status of 4/.test(h));
  dogrula("Konsolda beklenmeyen hata yok", beklenmeyen.length === 0, beklenmeyen.slice(0, 2).join(" | "));
  const harita = await (await fetch(`${KOK}/sitemap.xml`)).text(), llms = await (await fetch(`${KOK}/llms.txt`)).text();
  dogrula("Portal sitemap ve llms.txt içinde yok", !/deneme-a|deneme-b|\/portal/.test(harita + llms));
  const kotu = []; const adresler = [...harita.matchAll(/<loc>https:\/\/www\.medya333\.com([^<]*)<\/loc>/g)].map((x) => x[1] || "/");
  for (let i = 0; i < adresler.length; i += 6) await Promise.all(adresler.slice(i, i + 6).map(async (a) => { const r = await fetch(KOK + a); const t = await r.text(); if (r.status !== 200 || r.headers.get("content-security-policy") || !t.includes("googletagmanager")) kotu.push(`${a} ${r.status}`); }));
  dogrula(`Sitedeki ${adresler.length} sayfanın hepsi açılıyor, başlıkları ve ölçümü değişmedi`, adresler.length > 20 && kotu.length === 0, kotu.slice(0, 4).join(", "));
  const yok = await fetch(`${KOK}/boyle-bir-sayfa-yok`); dogrula("Olmayan adres eski 404 sayfasını döner", yok.status === 404 && (await yok.text()).includes("Bu sayfa yok"));
  const ad = fs.readFileSync("src/lib/portal/adres.ts", "utf8").match(/SITE_ADRESLERI = \[([\s\S]*?)\]/)[1].match(/[a-z0-9-]+/g), vekil = fs.readFileSync("src/proxy.ts", "utf8");
  const desenler = [...vekil.matchAll(/\(\?:(admin[^)]*)\)/g)].map((x) => x[1].split("|"));
  const klasor = [...fs.readdirSync("src/app", { withFileTypes: true }), ...fs.readdirSync("public", { withFileTypes: true })].filter((x) => x.isDirectory() && /^[a-z0-9-]+$/.test(x.name)).map((x) => x.name);
  dogrula("Ayrılmış adres listesi site klasörleri ve proxy deseniyle aynı", klasor.every((k) => ad.includes(k)) && desenler.length === 2 && desenler.every((l) => ad.every((k) => l.includes(k))), klasor.filter((k) => !ad.includes(k)).join());
  // İstemci paketinde özel veri ya da sunucu kodu var mı?
  const paket = fs.readdirSync(".next/static", { recursive: true }).filter((x) => x.endsWith(".js")).map((x) => fs.readFileSync(`.next/static/${x}`, "utf8")).join("\n");
  dogrula("İstemci paketinde SQL, proje verisi ya da şifre özeti yok", !/portal_projeleri|sifre_ozet|Deneme A görev|scrypt\$/.test(paket));
} catch (e) {
  dogrula("Test sonuna kadar çalıştı", false, e.stack?.slice(0, 600));
} finally {
  await tarayici?.close();
  surecler.forEach((s) => s.kill());
  const k = sonuc.filter((s) => !s[1]);
  console.log(`\n${sonuc.length - k.length} geçti, ${k.length} kaldı`);
  fs.mkdirSync("ozel", { recursive: true });
  fs.writeFileSync("ozel/test-sonucu.json", JSON.stringify(sonuc, null, 1));
  if (k.length) console.log(gunluk.slice(-1500));
  process.exit(k.length ? 1 : 0);
}
