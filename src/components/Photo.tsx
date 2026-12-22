import Image from "next/image";
import { photos, type PhotoKey } from "@/content/media";

/** A real photograph, rounded, with optional caption chip. Fills its parent (give the parent a size/aspect). */
export function Photo({ k, sizes = "(min-width: 1024px) 50vw, 100vw", priority = false, className = "", imgClassName = "", caption = false }: {
  k: PhotoKey; sizes?: string; priority?: boolean; className?: string; imgClassName?: string; caption?: boolean;
}) {
  const p = photos[k];
  return (
    <figure className={`photo ${className}`}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      {caption && p.caption && (
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[.08em] text-white/90 backdrop-blur-md">{p.caption}</figcaption>
      )}
    </figure>
  );
}
