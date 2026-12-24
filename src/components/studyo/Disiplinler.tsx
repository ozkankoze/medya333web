import type { DilKodu } from "@/lib/diller";
import { hizmetler } from "@/lib/hizmetler";
import { STUDYO, yol } from "@/lib/studyo-dil";

/** İlk ekranın alt kenarı: beş disiplin tek bakışta, her biri kendi sahnesine gider. */
export default function Disiplinler({ dil }: { dil: DilKodu }) {
  return (
    <nav className="gutter ds" aria-label={STUDYO[dil].menu.hizmetler} lang={dil}>
      <ul>
        {hizmetler.map((h) => (
          <li key={h.kod}>
            <a href={`${yol(dil, "/hizmetler")}#${h.kod}`} className="display">
              {h.kisa[dil]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
