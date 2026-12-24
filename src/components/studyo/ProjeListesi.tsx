import { mockupSrc } from "@/lib/mockup";
import { prettyHost, type Project } from "@/lib/projects";
import "./studyo.css";

/** Yayındaki siteler: ad, açıklama, tür, adres ve gerçek ekran görüntüsü. */
export default function ProjeListesi({
  projeler,
  duzey: B = "h2",
}: {
  projeler: Project[];
  duzey?: "h2" | "h3";
}) {
  return (
    <ul className="gutter pr-liste">
      {projeler.map((p) => (
        <li key={p.id ?? p.url}>
          <a href={p.url} target="_blank" rel="noopener noreferrer">
            <B className="display pr-ad">{p.title}</B>
            <p className="pr-aciklama">{p.description}</p>
            <span className="pr-bilgi">
              <span>{p.category}</span>
              <span>{prettyHost(p.url)} ↗</span>
            </span>
            <span className="pr-gorsel">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mockupSrc(p.image_url).masa}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
