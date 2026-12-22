"use client";
import Image from "next/image";
import { useRef, useState } from "react";

/** Poster first; the video only loads when someone presses play. */
export function VideoPlayer({ src, poster, label }: { src: string; poster: string; label: string }) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div className="photo relative aspect-[16/9] w-full">
      {on ? (
        <video ref={ref} src={src} controls autoPlay playsInline className="absolute inset-0 h-full w-full bg-black object-cover" />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 h-full w-full text-left" aria-label={`Play video: ${label}`}>
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 80vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
          <span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur-md transition-transform duration-500 group-hover:scale-110 md:h-32 md:w-32">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/10 [animation-duration:2.4s]" />
            <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 text-white" fill="currentColor" aria-hidden><path d="M7 4.5v15l13-7.5z" /></svg>
          </span>
          <span className="absolute bottom-5 left-5 font-mono text-[11px] uppercase tracking-[.1em] text-white/80">{label}</span>
        </button>
      )}
    </div>
  );
}
