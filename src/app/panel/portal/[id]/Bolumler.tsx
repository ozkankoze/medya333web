/* eslint-disable @next/next/no-img-element -- özel dosyalar görsel sunucusundan geçmez */
import "server-only";
import { sql } from "@/lib/db";
import { aralikYaz, boyutYaz, gunYaz, zamanYaz } from "@/lib/portal/tarih";
import { DURUM_ADI, GOREV_DURUMLARI, ilerleme, KATEGORILER, ONAY_DURUMU, temaTemizle, type GorevDurumu, type Kategori, type OnayDurumu } from "@/lib/portal/tur";
import {
  ajansYaniti, arsivle, asamaKaydet, asamaSil, baglantiEkle, dosyaKaydet, dosyaSil, duyuruKaydet, erisimDegistir, gorevKaydet, gorevSil, gorevTikle,
  kapakKaldir, kapakSec, onayDurumu, onayIste, projeKaydet, raporKaydet, raporYayin, yeniSurum,
} from "../actions";
import { Ac, Alan, Gizli, Kart, Kutu, Not, ProjeAlanlari, Sec } from "../Parcalar";
import Sifre from "../Sifre";
import Yukleyici from "../Yukleyici";

/* Bu bileşenler yalnızca page.tsx'teki yönetici denetiminden sonra çizilir. */
/* eslint-disable-next-line @typescript-eslint/no-explicit-any -- veritabanı satırı */
type Satir = Record<string, any>;
type B = { p: Satir };
const DURUMLAR = GOREV_DURUMLARI.map((d) => [d, DURUM_ADI[d]] as const);
const KATEGORI = Object.entries(KATEGORILER) as [string, string][];

export async function Plan({ p }: B) {
  const [a, g] = await Promise.all([
    sql!`SELECT id, ad, tur, baslangic::text AS baslangic, bitis::text AS bitis FROM portal_asamalari WHERE proje_id = ${p.id} ORDER BY sira`,
    sql!`SELECT id, asama_id, ad, aciklama, ic_not, durum, tamamlandi::text AS tamamlandi FROM portal_gorevleri WHERE proje_id = ${p.id} ORDER BY sira`,
  ]);
  const i = ilerleme(g.map((x) => x.durum));
  const haftalar = a.map((x) => [x.id, x.ad] as const);
  return (
    <>
      <Not><strong className="text-ink">İlerleme %{i.yuzde}</strong>, {i.toplam} görevden {i.biten} tanesi tamam. Oran bu listedeki tiklerden hesaplanır, elle yazılmaz. Değişiklikler müşterinin portalında hemen görünür.</Not>
      {a.map((x) => (
        <Kart key={x.id} baslik={`${x.ad} (${aralikYaz(x.baslangic, x.bitis)})`}>
          <ul className="border-t border-line">{g.filter((y) => y.asama_id === x.id).map((y) => (
            <li key={y.id} className="border-b border-line py-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <form action={gorevTikle}><Gizli proje={p.id} gorev={y.id} />
                  <button aria-pressed={y.durum === "tamamlandi"} aria-label={`${y.ad}: ${y.durum === "tamamlandi" ? "tiki geri al" : "tamamlandı yap"}`} className={`grid h-9 w-9 place-items-center rounded-full border text-[17px] ${y.durum === "tamamlandi" ? "border-emerald-500 bg-emerald-600 text-white" : "border-white/40 text-transparent hover:text-ink"}`}>✓</button></form>
                <span className="text-[15.5px]">{y.ad}</span>
                <span className="text-[14px] text-muted sm:ml-auto">{DURUM_ADI[y.durum as GorevDurumu]}{y.tamamlandi && `, ${gunYaz(y.tamamlandi)}`}</span>
              </div>
              <div className="sm:pl-[52px]"><Ac et="Düzenle">
                <form action={gorevKaydet} className="grid gap-4 sm:grid-cols-2"><Gizli proje={p.id} gorev={y.id} />
                  <Alan ad="ad" et="Görev" deger={y.ad} zorunlu max={160} /><Sec ad="durum" et="Durum" deger={y.durum} secenekler={DURUMLAR} />
                  <Sec ad="asama" et="Hafta" deger={x.id} secenekler={haftalar} /><Alan ad="tamamlandi" et="Tamamlanma tarihi" tip="date" deger={y.tamamlandi ?? ""} ipucu="Yalnızca Tamamlandı durumunda kaydedilir." />
                  <Alan ad="aciklama" et="Açıklama (müşteri görür)" deger={y.aciklama} satir={3} max={2000} /><Alan ad="ic_not" et="Kurum içi not (müşteri görmez)" deger={y.ic_not} satir={3} max={2000} />
                  <button className="pn-tus ana w-fit">Görevi kaydet</button>
                </form>
                <form action={gorevSil} className="mt-4"><Gizli proje={p.id} gorev={y.id} /><button className="pn-tus sil">Görevi sil</button></form>
              </Ac></div>
            </li>
          ))}</ul>
          <form action={gorevKaydet} className="mt-4 flex flex-wrap items-end gap-3"><Gizli proje={p.id} asama={x.id} /><div className="min-w-[220px] flex-1"><Alan ad="ad" et="Yeni görev" zorunlu max={160} /></div><button className="pn-tus">Görev ekle</button></form>
          <div className="mt-3"><Ac et="Haftayı düzenle">
            <form action={asamaKaydet} className="grid gap-4 sm:grid-cols-4"><Gizli proje={p.id} asama={x.id} tur={x.tur} /><Alan ad="ad" et="Ad" deger={x.ad} zorunlu /><Alan ad="baslangic" et="Başlangıç" tip="date" deger={x.baslangic} zorunlu /><Alan ad="bitis" et="Bitiş" tip="date" deger={x.bitis} zorunlu /><button className="pn-tus self-end">Haftayı kaydet</button></form>
            <form action={asamaSil} className="mt-4"><Gizli proje={p.id} asama={x.id} /><button className="pn-tus sil">Haftayı sil</button></form>
          </Ac></div>
        </Kart>
      ))}
      <Kart baslik="Yeni hafta ekle">
        <form action={asamaKaydet} className="grid gap-4 sm:grid-cols-5"><Gizli proje={p.id} /><Alan ad="ad" et="Ad" zorunlu /><Alan ad="baslangic" et="Başlangıç" tip="date" zorunlu /><Alan ad="bitis" et="Bitiş" tip="date" zorunlu /><Sec ad="tur" et="Tür" secenekler={[["hafta", "Hafta"], ["teslim", "Teslim"]]} /><button className="pn-tus self-end">Hafta ekle</button></form>
      </Kart>
    </>
  );
}

const RaporAlanlari = ({ r = {} }: { r?: Satir }) => (
  <div className="grid gap-4 sm:grid-cols-2">
    <Alan ad="baslik" et="Başlık" deger={r.baslik} zorunlu max={120} /><Alan ad="tarih" et="Rapor tarihi" tip="date" deger={r.tarih} zorunlu />
    <Alan ad="yapilan" et="Tamamlanan çalışmalar" deger={r.yapilan} satir={5} max={8000} /><Alan ad="devam" et="Devam eden çalışmalar" deger={r.devam} satir={5} max={8000} />
    <Alan ad="hedef" et="Gelecek haftanın hedefleri" deger={r.hedef} satir={4} max={8000} /><Alan ad="onay_notu" et="Müşteri onayına ihtiyaç duyulan konular" deger={r.onay_notu} satir={4} max={4000} />
    <div className="sm:col-span-2"><Alan ad="ic_not" et="Kurum içi not (müşteri görmez)" deger={r.ic_not} satir={2} max={4000} /></div>
  </div>
);
export async function Raporlar({ p }: B) {
  const l = await sql!`SELECT r.id, r.tarih::text AS tarih, r.baslik, r.yapilan, r.devam, r.hedef, r.onay_notu, r.ic_not, r.ilerleme, r.yayin,
    (SELECT COUNT(*)::int FROM portal_dosyalari WHERE rapor_id = r.id) AS dosya FROM portal_raporlari r WHERE r.proje_id = ${p.id} ORDER BY r.tarih`;
  return (
    <>
      <Not>Taslakta müşteri yalnızca başlığı, tarihi ve “Rapor henüz yayınlanmadı” yazısını görür. Görsel ve video eklemek için Dosyalar bölümünde raporu seçin; dosya da “yayında” olmalı.</Not>
      {l.map((r) => (
        <Kart key={r.id} baslik={`${r.baslik}, ${gunYaz(r.tarih)}`}>
          <p className={`mb-3 text-[14.5px] ${r.yayin ? "text-emerald-300" : "text-muted"}`}>{r.yayin ? `Yayında, ${zamanYaz(r.yayin)}. Yayın anındaki ilerleme %${r.ilerleme}.` : "Taslak"}{r.dosya > 0 && ` ${r.dosya} dosya bağlı.`}</p>
          <Ac et="Raporu düzenle"><form action={raporKaydet}><Gizli proje={p.id} rapor={r.id} /><RaporAlanlari r={r} /><button className="pn-tus ana mt-4">Raporu kaydet</button></form></Ac>
          <form action={raporYayin} className="mt-4"><Gizli proje={p.id} rapor={r.id} deger={r.yayin ? "taslak" : "yayinla"} /><button className="pn-tus">{r.yayin ? "Taslağa al" : "Raporu yayınla"}</button></form>
        </Kart>
      ))}
      <Kart baslik="Yeni rapor"><form action={raporKaydet}><Gizli proje={p.id} /><RaporAlanlari /><button className="pn-tus ana mt-4">Taslak oluştur</button></form></Kart>
    </>
  );
}

export async function Dosyalar({ p }: B) {
  const [l, r] = await Promise.all([
    sql!`SELECT id, rapor_id, ad, aciklama, kategori, tur, mime, boyut::int AS boyut, url, konsept, indirilebilir, yayinda FROM portal_dosyalari WHERE proje_id = ${p.id} AND hazir ORDER BY olustu DESC`,
    sql!`SELECT id, baslik FROM portal_raporlari WHERE proje_id = ${p.id} ORDER BY tarih`,
  ]);
  const raporlar = r.map((x) => [x.id, x.baslik] as [string, string]);
  return (
    <>
      <Kart baslik="Dosya yükle"><Yukleyici proje={p.id} kategoriler={KATEGORI} raporlar={raporlar} /></Kart>
      <Kart baslik="Bağlantı ekle (test sürümü, büyük video)">
        <form action={baglantiEkle} className="grid gap-4 sm:grid-cols-2"><Gizli proje={p.id} /><Alan ad="ad" et="Görünen ad" zorunlu max={120} /><Alan ad="url" et="Bağlantı (https://)" tip="url" zorunlu max={1000} /><Sec ad="kategori" et="Kategori" deger="test" secenekler={KATEGORI} /><Alan ad="aciklama" et="Açıklama" max={1000} /><button className="pn-tus ana w-fit">Bağlantı ekle</button></form>
      </Kart>
      {!l.length && <Not>Henüz dosya yok.</Not>}
      {l.map((d) => (
        <Kart key={d.id} baslik={d.ad}>
          <div className="flex flex-wrap gap-5">
            {d.mime.startsWith("image/") && <img src={`/panel/portal/dosya/${d.id}`} alt="" loading="lazy" className="h-28 w-44 rounded-lg object-cover" />}
            <div className="text-[14.5px] leading-relaxed text-muted">
              <p className={d.yayinda ? "text-emerald-300" : ""}>{d.yayinda ? "Yayında, müşteri görüyor" : "Gizli, müşteri görmüyor"}</p>
              <p>{KATEGORILER[d.kategori as Kategori]}{d.tur === "dosya" && `, ${boyutYaz(d.boyut)}`}{d.id === p.kapak_id && ", proje kapağı"}</p>
              {d.tur === "baglanti" ? <p className="break-all">{d.url}</p> : !d.mime.startsWith("image/") && <a className="underline underline-offset-4" href={`/panel/portal/dosya/${d.id}`} target="_blank" rel="noopener">Dosyayı aç</a>}
            </div>
          </div>
          <div className="mt-3"><Ac et="Düzenle ve yayınla">
            <form action={dosyaKaydet} className="grid gap-4 sm:grid-cols-2"><Gizli proje={p.id} dosya={d.id} />
              <Alan ad="ad" et="Görünen ad" deger={d.ad} zorunlu max={120} /><Sec ad="kategori" et="Kategori" deger={d.kategori} secenekler={KATEGORI} />
              <Sec ad="rapor" et="Haftalık rapor" deger={d.rapor_id ?? ""} secenekler={[["", "Rapora bağlı değil"], ...raporlar]} /><Alan ad="aciklama" et="Açıklama (müşteri görür)" deger={d.aciklama} max={1000} />
              <div><Kutu ad="yayinda" et="Müşteriye yayınla" secili={d.yayinda} /><Kutu ad="indirilebilir" et="İndirmeye izin ver" secili={d.indirilebilir} /><Kutu ad="konsept" et="Konsept etiketi" secili={d.konsept} /></div>
              <button className="pn-tus ana w-fit self-end">Dosyayı kaydet</button>
            </form>
            <div className="mt-4 flex flex-wrap gap-3">
              {d.mime.startsWith("image/") && d.id !== p.kapak_id && <form action={kapakSec}><Gizli proje={p.id} dosya={d.id} /><button className="pn-tus">Proje kapağı yap</button></form>}
              {d.id === p.kapak_id && <form action={kapakKaldir}><Gizli proje={p.id} /><button className="pn-tus">Kapaktan kaldır</button></form>}
              <form action={dosyaSil}><Gizli proje={p.id} dosya={d.id} /><button className="pn-tus sil">Dosyayı sil</button></form>
            </div>
          </Ac></div>
        </Kart>
      ))}
    </>
  );
}

export async function Onaylar({ p }: B) {
  const [o, s, y, d] = await Promise.all([
    sql!`SELECT id, baslik, aciklama, durum FROM portal_onaylari WHERE proje_id = ${p.id} ORDER BY (durum = 'revize') DESC, olustu DESC`,
    sql!`SELECT s.id, s.onay_id, s.no, s.notu, s.karar, s.karar_zamani, s.olustu, (SELECT string_agg(d.ad, ', ') FROM portal_surum_dosyalari x JOIN portal_dosyalari d ON d.id = x.dosya_id WHERE x.surum_id = s.id) AS dosyalar
      FROM portal_surumleri s WHERE s.proje_id = ${p.id} ORDER BY s.no DESC`,
    sql!`SELECT id, surum_id, kimden, tur, metin, olustu FROM portal_yanitlari WHERE proje_id = ${p.id} ORDER BY olustu`,
    sql!`SELECT id, ad FROM portal_dosyalari WHERE proje_id = ${p.id} AND hazir ORDER BY olustu DESC`,
  ]);
  const dosyaSec = (
    <fieldset><legend className="mb-1.5 text-[13.5px] text-ink-2">Sunulacak dosyalar (sunulan dosya müşteriye açılır)</legend>
      {d.length ? <div className="grid max-h-56 gap-1 overflow-y-auto sm:grid-cols-2">{d.map((x) => <label key={x.id} className="flex min-h-9 items-center gap-2.5 text-[14.5px]"><input type="checkbox" name="dosyalar" value={x.id} className="h-5 w-5" />{x.ad}</label>)}</div> : <p className="text-[14.5px] text-muted">Önce Dosyalar bölümünden yükleyin.</p>}
    </fieldset>
  );
  return (
    <>
      <Kart baslik="Onay iste">
        <form action={onayIste} className="grid gap-4"><Gizli proje={p.id} /><Alan ad="baslik" et="Ne onaylanacak?" zorunlu max={120} /><Alan ad="aciklama" et="Açıklama" satir={2} max={2000} />{dosyaSec}<Alan ad="notu" et="Sürüm notu" satir={2} max={4000} /><button className="pn-tus ana w-fit">Müşterinin onayına sun</button></form>
      </Kart>
      {!o.length && <Not>Onaya sunulan çalışma yok.</Not>}
      {o.map((x) => {
        const sl = s.filter((z) => z.onay_id === x.id);
        return (
          <Kart key={x.id} baslik={x.baslik}>
            <p className={`mb-4 text-[14.5px] ${x.durum === "revize" ? "text-amber-300" : x.durum === "onaylandi" ? "text-emerald-300" : "text-muted"}`}>{x.durum === "bekliyor" ? "Müşterinin kararı bekleniyor" : ONAY_DURUMU[x.durum as OnayDurumu]}</p>
            {sl.map((z) => (
              <div key={z.id} className="border-t border-line py-4 text-[14.5px] leading-relaxed">
                <p className="font-medium">Sürüm {z.no} <span className="font-normal text-muted">{zamanYaz(z.olustu)}{z.karar && `, ${z.karar === "onay" ? "onaylandı" : "revize istendi"} (${zamanYaz(z.karar_zamani)})`}</span></p>
                {z.dosyalar && <p className="text-muted">Dosyalar: {z.dosyalar}</p>}{z.notu && <p className="whitespace-pre-line">{z.notu}</p>}
                {y.filter((t) => t.surum_id === z.id).map((t) => <div key={t.id} className="mt-3 border-l-2 border-line pl-4"><p className="text-muted">{t.kimden === "musteri" ? "Müşteri" : "Medya333"}, {{ onay: "onay", revize: "revize isteği", yorum: "yorum" }[t.tur as string]}, {zamanYaz(t.olustu)}</p><p className="whitespace-pre-line break-words">{t.metin || "Not eklenmedi."}</p></div>)}
              </div>
            ))}
            {sl[0] && <form action={ajansYaniti} className="mt-2 grid gap-3"><Gizli proje={p.id} surum={sl[0].id} /><Alan ad="metin" et="Müşteriye yanıt" satir={2} max={4000} zorunlu /><button className="pn-tus w-fit">Yanıtı gönder</button></form>}
            <div className="mt-5 grid gap-4">
              {x.durum !== "bekliyor" && <Ac et="Yeni sürüm sun"><form action={yeniSurum} className="grid gap-4"><Gizli proje={p.id} onay={x.id} />{dosyaSec}<Alan ad="notu" et="Bu sürümde ne değişti?" satir={2} max={4000} /><button className="pn-tus ana w-fit">Yeni sürümü sun</button></form></Ac>}
              <div className="flex flex-wrap gap-3">
                {x.durum === "revize" && <form action={onayDurumu}><Gizli proje={p.id} onay={x.id} deger="calisiliyor" /><button className="pn-tus">Revizeyi işleme al</button></form>}
                {x.durum !== "kapali" && <form action={onayDurumu}><Gizli proje={p.id} onay={x.id} deger="kapali" /><button className="pn-tus">Çalışmayı kapat</button></form>}
              </div>
            </div>
          </Kart>
        );
      })}
    </>
  );
}

const DuyuruFormu = ({ p, g }: { p: Satir; g?: Satir }) => (
  <form action={duyuruKaydet} className="grid gap-4">{g ? <Gizli proje={p.id} duyuru={g.id} /> : <Gizli proje={p.id} />}<Alan ad="baslik" et="Başlık" deger={g?.baslik} zorunlu max={160} /><Alan ad="metin" et="Metin" deger={g?.metin} satir={4} max={6000} />
    <div className="flex flex-wrap gap-3"><button name="niyet" value="yayinla" className="pn-tus ana">Yayınla</button><button name="niyet" value="taslak" className="pn-tus">{g?.yayin ? "Yayından kaldır, taslak yap" : "Taslak kaydet"}</button></div></form>
);
export async function Guncellemeler({ p }: B) {
  const l = await sql!`SELECT id, baslik, metin, yayin FROM portal_duyurulari WHERE proje_id = ${p.id} ORDER BY olustu DESC`;
  return (
    <>
      <Kart baslik="Yeni güncelleme"><DuyuruFormu p={p} /></Kart>
      {l.map((g) => <Kart key={g.id} baslik={g.baslik}><p className={`mb-2 text-[14.5px] ${g.yayin ? "text-emerald-300" : "text-muted"}`}>{g.yayin ? `Yayında, ${zamanYaz(g.yayin)}` : "Taslak, müşteri görmüyor"}</p><Ac et="Düzenle"><DuyuruFormu p={p} g={g} /></Ac></Kart>)}
    </>
  );
}

export async function Proje({ p }: B) {
  return (
    <>
      <Kart baslik="Proje bilgileri"><form action={projeKaydet} className="grid gap-5"><Gizli proje={p.id} /><ProjeAlanlari p={p} tema={temaTemizle(p.tema)} /><div className="max-w-[300px]"><Sec ad="durum" et="Projenin genel durumu" deger={p.durum} secenekler={DURUMLAR} /></div><Gizli ajans={p.ajans} /><button className="pn-tus ana w-fit">Bilgileri kaydet</button></form></Kart>
      <Kart baslik="Proje şifresi"><p className="mb-4 text-[14.5px] text-muted">{p.sifreli ? "Şifre tanımlı. Güvenlik için burada gösterilemez, yalnızca değiştirilebilir." : "Henüz şifre yok; müşteri erişimi açılamaz."}</p><Sifre proje={p.id} var={p.sifreli} /></Kart>
      <Kart baslik="Müşteri erişimi">
        <form action={erisimDegistir} className="grid gap-3"><Gizli proje={p.id} deger={p.erisim_acik ? "kapat" : "ac"} />
          {p.erisim_acik ? <Not>Açık: şifreyi bilen müşteri girebilir.</Not> : <Kutu ad="onay" et="Şifreyi bilen müşterinin bu projeyi görmesini onaylıyorum" />}
          <button className={`pn-tus w-fit ${p.erisim_acik ? "sil" : "ana"}`}>{p.erisim_acik ? "Erişimi kapat" : "Erişimi aç"}</button></form>
      </Kart>
      <Kart baslik="Arşiv"><form action={arsivle} className="grid gap-3"><Gizli proje={p.id} deger={p.arsiv ? "geri" : "arsivle"} /><Not>{p.arsiv ? "Proje arşivde. Kayıtlar duruyor." : "Arşivleyince kayıtlar silinmez, müşteri erişimi kapanır."}</Not><button className="pn-tus w-fit">{p.arsiv ? "Arşivden çıkar" : "Projeyi arşivle"}</button></form></Kart>
    </>
  );
}

export async function Kayitlar({ p }: B) {
  const l = await sql!`SELECT id, kim, islem, ayrinti, zaman FROM portal_denetim WHERE proje_id = ${p.id} ORDER BY id DESC LIMIT 200`;
  return (
    <div className="overflow-x-auto"><table className="w-full text-left text-[14px]"><thead className="text-muted"><tr>{["Zaman", "Kim", "İşlem", "Ayrıntı"].map((b) => <th key={b} className="py-2 pr-6 font-normal">{b}</th>)}</tr></thead>
      <tbody>{l.map((k) => <tr key={k.id} className="border-t border-line align-top"><td className="whitespace-nowrap py-2.5 pr-6">{zamanYaz(k.zaman)}</td><td className="py-2.5 pr-6">{{ yonetici: "Yönetici", musteri: "Müşteri", sistem: "Sistem" }[k.kim as string]}</td><td className="py-2.5 pr-6">{String(k.islem).replaceAll("_", " ")}</td><td className="py-2.5 text-muted">{k.ayrinti}</td></tr>)}</tbody></table></div>
  );
}
