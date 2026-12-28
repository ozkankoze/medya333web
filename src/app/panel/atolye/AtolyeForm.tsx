import type { AtolyeProje, Medya, Metin } from "@/lib/atolye";
import { BOS_GUNLUK, BOS_METIN, BOS_PROJE } from "@/lib/atolye";
import { kaydetAction } from "./actions";
import { tumHizmetler } from "@/lib/hizmet-rehberi";

const alan =
  "w-full rounded-lg border border-line bg-paper-2/60 px-3 py-2.5 text-[14px] outline-none focus:border-ink";
const etiket = "mb-1.5 block text-[12px] text-muted";
const not = "mt-1.5 text-[11.5px] leading-[1.5] text-muted-2";

const DILLER = [
  ["tr", "Türkçe"],
  ["en", "İngilizce"],
  ["bs", "Boşnakça"],
] as const;

function Diller({
  ad,
  baslik,
  m,
  satir,
}: {
  ad: string;
  baslik: string;
  m: Metin;
  satir?: number;
}) {
  return (
    <div className="grid gap-3 sm:col-span-2 sm:grid-cols-3">
      {DILLER.map(([k, dil]) => (
        <label key={k}>
          <span className={etiket}>
            {baslik} ({dil})
          </span>
          {satir ? (
            <textarea
              name={`${ad}_${k}`}
              rows={satir}
              defaultValue={m[k]}
              className={`${alan} resize-y`}
            />
          ) : (
            <input name={`${ad}_${k}`} defaultValue={m[k]} className={alan} />
          )}
        </label>
      ))}
    </div>
  );
}

function Yol({
  ad,
  baslik,
  d,
  ornek,
}: {
  ad: string;
  baslik: string;
  d: string;
  ornek: string;
}) {
  return (
    <label>
      <span className={etiket}>{baslik}</span>
      <input name={ad} defaultValue={d} className={alan} placeholder={ornek} />
    </label>
  );
}

const medyaYaz = (l: Medya[]) =>
  l
    .map((m) =>
      [m.tur, m.src, m.poster ?? "", m.aciklama.tr, m.aciklama.en, m.aciklama.bs].join(" | ")
    )
    .join("\n");

export default function AtolyeForm({ p = BOS_PROJE }: { p?: AtolyeProje }) {
  const yeni = !p.slug;
  const g = p.gunluk ?? BOS_GUNLUK;
  return (
    <form action={kaydetAction} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="slug" value={p.slug} />

      <label>
        <span className={etiket}>Proje adı *</span>
        <input name="ad" required defaultValue={p.ad} className={alan} />
      </label>
      <div className="grid grid-cols-3 gap-3">
        <label>
          <span className={etiket}>Durum</span>
          <select name="durum" defaultValue={p.durum} className={alan}>
            <option value="devam">Devam ediyor</option>
            <option value="tamam">Tamamlandı</option>
          </select>
        </label>
        <label>
          <span className={etiket}>İlerleme (%)</span>
          <input
            name="ilerleme"
            type="number"
            min={0}
            max={100}
            defaultValue={p.ilerleme}
            className={alan}
          />
        </label>
        <label>
          <span className={etiket}>Sıra</span>
          <input name="sira" type="number" defaultValue={p.sira} className={alan} />
        </label>
      </div>

      <Diller ad="hizmet" baslik="Hizmet" m={p.hizmet} />
      <Diller ad="ozet" baslik="Tek cümle özet" m={p.ozet} satir={3} />
      <Diller ad="metin" baslik="Detay metni" m={p.metin} satir={8} />
      <p className={`${not} sm:col-span-2`}>
        Boş bırakılan dilde Türkçesi görünür. Detay metninde paragrafları boş satırla
        ayırın. Doğrulanmamış tarih, sonuç ve rakam yazmayın.
      </p>

      <Diller ad="ihtiyac" baslik="Müşterinin ihtiyacı" m={p.ihtiyac ?? BOS_METIN} satir={3} />
      <Diller ad="cozum" baslik="Uyguladığımız çözüm" m={p.cozum ?? BOS_METIN} satir={3} />
      <Diller ad="teslim" baslik="Teslim edilenler (satır satır)" m={p.teslim ?? BOS_METIN} satir={4} />
      <fieldset className="sm:col-span-2">
        <legend className={etiket}>İlgili hizmet sayfaları</legend>
        <div className="grid gap-x-5 gap-y-2 text-[13.5px] text-muted sm:grid-cols-3">
          {tumHizmetler.map((h) => (
            <label key={h.slug} className="flex items-center gap-2">
              <input
                type="checkbox"
                name="hizmetler"
                value={h.slug}
                defaultChecked={p.hizmetler?.includes(h.slug)}
                className="h-4 w-4 accent-[#6b5cf0]"
              />
              {h.ad}
            </label>
          ))}
        </div>
      </fieldset>

      <Diller ad="gorselNotu" baslik="Görsel kaynağı notu" m={p.gorselNotu ?? BOS_METIN} />

      <Diller ad="kapakEtiketi" baslik="Kapak etiketi (örnek veri, lisanslı görsel…)" m={p.kapakEtiketi ?? BOS_METIN} />

      <fieldset className="grid gap-4 border-y border-line py-5 sm:col-span-2 sm:grid-cols-2">
        <legend className="pr-3 text-[14px] font-semibold">Gelişim günlüğü</legend>
        <Diller ad="gunluk_son" baslik="Son tamamlanan" m={g.son} />
        <Diller ad="gunluk_asama" baslik="Güncel aşama" m={g.asama} />
        <Diller ad="gunluk_hedef" baslik="Sıradaki hedef" m={g.hedef} />
        <label className="sm:col-span-2">
          <span className={etiket}>
            Tarihli notlar (satır satır: YYYY-AA-GG | TR | EN | BS | görsel | görsel yazısı TR |
            EN | BS)
          </span>
          <textarea
            name="gunluk_notlar"
            rows={5}
            wrap="off"
            defaultValue={g.notlar
              .map((n) =>
                [
                  n.tarih,
                  n.metin.tr,
                  n.metin.en,
                  n.metin.bs,
                  n.gorsel ?? "",
                  n.gorselAciklama?.tr ?? "",
                  n.gorselAciklama?.en ?? "",
                  n.gorselAciklama?.bs ?? "",
                ].join(" | ")
              )
              .join("\n")}
            className={`${alan} resize-y font-mono text-[12.5px]`}
          />
          <span className={`${not} block`}>
            Boş bırakılan alan sitede görünmez. Yalnızca gerçekten yapılmış işi ve müşterinin
            paylaşılmasına izin verdiği ekranı yazın.
          </span>
        </label>
      </fieldset>

      <Yol ad="kapak" baslik="Kapak görseli" d={p.kapak} ornek="/atolye/proje.webp" />
      <Yol
        ad="taslak"
        baslik="Kapağın taslak hali (boşsa kapak karartılır)"
        d={p.taslak}
        ornek="/atolye/proje-taslak.webp"
      />
      <Yol
        ad="sahne"
        baslik="Detay sayfasının geniş görseli (boşsa kapak)"
        d={p.sahne}
        ornek="/atolye/proje-genis.webp"
      />
      <Yol ad="sahneTaslak" baslik="Geniş görselin taslak hali" d={p.sahneTaslak} ornek="" />
      <Yol
        ad="onizleme"
        baslik="Kartta sessiz dönen video (isteğe bağlı)"
        d={p.onizleme}
        ornek="/atolye/proje.mp4"
      />
      <div className="grid grid-cols-3 gap-3">
        <label>
          <span className={etiket}>Tür</span>
          <select name="tur" defaultValue={p.tur} className={alan}>
            <option value="web">Web sitesi</option>
            <option value="yazilim">Yazılım</option>
            <option value="mobil">Mobil uygulama</option>
            <option value="oyun">Oyun</option>
            <option value="film">Reklam filmi</option>
            <option value="grafik">Grafik tasarım</option>
          </select>
        </label>
        <label>
          <span className={etiket}>Kart boyu</span>
          <select name="boy" defaultValue={p.boy} className={alan}>
            <option value="tam">Tam genişlik</option>
            <option value="yatay">Yatay</option>
            <option value="dikey">Dikey</option>
            <option value="film">Üç perde (film)</option>
            <option value="butun">Kırpılmayan 4:3 kapak</option>
          </select>
        </label>
        <label>
          <span className={etiket}>Işık rengi</span>
          <input
            name="renk"
            type="color"
            defaultValue={p.renk}
            className="h-[42px] w-full rounded-lg border border-line bg-paper-2"
          />
        </label>
      </div>
      <label>
        <span className={etiket}>Kategori</span>
        <select name="kategori" defaultValue={p.kategori} className={alan}>
          <option value="musteri">Müşteri projesi</option>
          <option value="original">Medya333 Originals (kendi ürünümüz)</option>
        </select>
      </label>
      <label>
        <span className={etiket}>Görselin odağı (soldan% üstten%)</span>
        <input name="odak" defaultValue={p.odak} className={alan} placeholder="50% 50%" />
      </label>
      <label>
        <span className={etiket}>Bağlantılar (satır satır: ad | https://…)</span>
        <textarea
          name="baglantilar"
          rows={2}
          defaultValue={p.baglantilar.map((b) => `${b.ad} | ${b.url}`).join("\n")}
          className={`${alan} resize-y`}
        />
      </label>

      <label className="sm:col-span-2">
        <span className={etiket}>
          Detay görselleri ve videoları (satır satır: tür | dosya | video kapağı | TR | EN |
          BS)
        </span>
        <textarea
          name="medya"
          rows={6}
          wrap="off"
          defaultValue={medyaYaz(p.medya)}
          className={`${alan} resize-y font-mono text-[12.5px]`}
        />
        <span className={`${not} block`}>
          Türler: <b>ekran</b> site görüntüsü, <b>genis</b> geniş kare, <b>telefon</b>{" "}
          uygulama ekranı, <b>dongu</b> sessiz kısa video, <b>film</b> sesli film,{" "}
          <b>galeri</b> tıklanınca büyüyen görsel. Dosyayı
          public/atolye klasörüne koyup yolunu yazın ya da https adresi verin. Müşteri
          bilgisi, fiyat ve yönetim ekranı içeren görüntü eklemeyin.
        </span>
      </label>

      <div className="flex flex-wrap gap-x-7 gap-y-3 text-[13.5px] text-muted sm:col-span-2">
        {(
          [
            ["yayinda", "Sitede yayında", p.yayinda],
            ["vitrin", "Ana sayfada görselli dursun", p.vitrin],
            ["kapakSahne", "Kapak ürün ekranı değil, hazırlanmış sahne", p.kapakSahne],
          ] as const
        ).map(([ad, y, d]) => (
          <label key={ad} className="flex items-center gap-2">
            <input
              name={ad}
              type="checkbox"
              defaultChecked={d}
              className="h-4 w-4 accent-[#6b5cf0]"
            />
            {y}
          </label>
        ))}
      </div>

      <div className="sm:col-span-2">
        <button className="rounded-lg bg-gradient-to-r from-ink to-ink-2 px-5 py-2.5 text-[14px] font-semibold text-paper">
          {yeni ? "Projeyi ekle" : "Kaydet"}
        </button>
      </div>
    </form>
  );
}
