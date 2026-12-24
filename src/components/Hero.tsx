import { getProjects } from "@/lib/projects";
import { waLink } from "@/lib/site";
import { STUDYO } from "@/lib/studyo-dil";
import { mockupSrc } from "@/lib/mockup";
import Form3D from "./Form3D";
import Showcase from "./Showcase";
import Menu from "./studyo/Menu";

/** `hizmette`: sayfa bir hizmetin kendi adresiyle açıldı, ana başlık orada. */
export default async function Hero({ hizmette = false }: { hizmette?: boolean }) {
  const projects = await getProjects();
  // Vitrinde ilk akacak referans — görselleri daha ilk boyamada istensin.
  const ilk = projects[0] ? mockupSrc(projects[0].image_url) : null;

  return (
    <section className="relative isolate flex min-h-[620px] flex-col overflow-hidden pb-[var(--serit)] lg:min-h-[min(840px,94svh)]">
      {ilk && !hizmette && (
        <>
          <link rel="preload" as="image" href={ilk.masa} fetchPriority="high" />
          <link rel="preload" as="image" href={ilk.mobil} fetchPriority="high" />
        </>
      )}
      <Form3D />

      {/* üstten ve alttan hafif karartma — yazılar her zaman okunsun */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(5,5,8,.6)_0%,transparent_24%,transparent_50%,rgba(5,5,8,.74)_100%)]"
      />

      <div className="gutter relative z-[4]">
        <div className="gir">
          <Menu dil="tr" waHref={waLink} />
        </div>
      </div>

      <div className="gutter relative z-[2] flex flex-1">
        <Showcase
          projects={projects}
          duzey={hizmette ? "p" : "h1"}
          ilkMetin={STUDYO.tr.heroMetin}
          ilkBaslik={STUDYO.tr.slogan}
        />
      </div>
    </section>
  );
}
