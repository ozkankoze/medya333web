/**
 * Yapılandırılmış veri etiketi.
 *
 * ⚠️ `<` işareti kaçırılır: panelden ya da otomasyondan gelen bir başlıkta
 * `</script>` geçerse sayfadan dışarı kod sızmasın.
 */
export default function JsonLd({ veri }: { veri: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(veri).replace(/</g, "\\u003c") }}
    />
  );
}
