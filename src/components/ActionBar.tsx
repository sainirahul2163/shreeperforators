import Link from "next/link";
import { primaryPhone, waLink } from "@/lib/site";

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}

/** Floating WhatsApp (desktop) and a 3-button lead bar (mobile). */
export function ActionBar() {
  return (
    <>
      <a href={waLink()} target="_blank" rel="noopener" data-lead="whatsapp-float" aria-label="Chat on WhatsApp"
        className="no-print fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lg shadow-ink/20 transition hover:scale-105 md:flex">
        <WaIcon className="h-7 w-7" />
      </a>
      <div className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-paper/95 backdrop-blur md:hidden">
        <a href={`tel:${primaryPhone.tel}`} data-lead="call-bar" className="flex flex-col items-center gap-0.5 py-2.5 text-[12px] font-semibold">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
          Call
        </a>
        <a href={waLink()} target="_blank" rel="noopener" data-lead="whatsapp-bar" className="flex flex-col items-center gap-0.5 py-2.5 text-[12px] font-semibold text-wa">
          <WaIcon /> WhatsApp
        </a>
        <Link href="/get-a-quote" data-lead="quote-bar" className="flex flex-col items-center gap-0.5 bg-cobalt py-2.5 text-[12px] font-semibold text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" /></svg>
          Get quote
        </Link>
      </div>
    </>
  );
}
