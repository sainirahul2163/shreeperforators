"use client";
export function BackToTop() {
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-white/70 hover:border-white/40 hover:text-white">
      Back to top <span aria-hidden>↑</span>
    </button>
  );
}
