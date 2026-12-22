"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Conn = { saveData?: boolean; effectiveType?: string };

/**
 * Full-bleed hero background. The photo is the LCP image; the muted factory film
 * fades in over it only on larger screens with a decent connection, after the page
 * has loaded, and loops one short segment. Respects reduced motion and Save-Data.
 */
export function HeroVideo({ poster, posterAlt, src, start, end }: { poster: string; posterAlt: string; src: string; start: number; end: number }) {
  const [allowed, setAllowed] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = (navigator as Navigator & { connection?: Conn }).connection;
    if (c?.saveData || (c?.effectiveType && /(^|-)2g|3g/.test(c.effectiveType))) return;
    if (window.innerWidth < 768) return;
    const go = () => ("requestIdleCallback" in window ? (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(() => setAllowed(true)) : setTimeout(() => setAllowed(true), 600));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
  }, []);

  function onTime() {
    const v = ref.current;
    if (v && v.currentTime >= end) v.currentTime = start;
  }
  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); }
  }

  return (
    <>
      <Image src={poster} alt={posterAlt} fill priority sizes="100vw" className="ken object-cover" />
      {allowed && (
        <video
          ref={ref}
          src={`${src}#t=${start}`}
          muted
          playsInline
          autoPlay
          preload="auto"
          onTimeUpdate={onTime}
          onPlaying={() => setReady(true)}
          onEnded={() => { const v = ref.current; if (v) { v.currentTime = start; v.play(); } }}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {ready && (
        <button type="button" onClick={toggle} className="absolute right-6 top-[calc(var(--hh)+1rem)] z-20 hidden items-center gap-2 rounded-lg border border-white/20 bg-black/30 px-3 py-2 text-[12px] font-medium text-white/85 backdrop-blur-md hover:bg-black/50 md:flex" aria-label={paused ? "Play background video" : "Pause background video"}>
          {paused ? (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="M7 5v14l12-7z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          )}
          {paused ? "Play" : "Pause"}
        </button>
      )}
    </>
  );
}
