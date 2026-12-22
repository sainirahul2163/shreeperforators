import Link from "next/link";
import { PatternSpecimen } from "@/components/PatternSpecimen";

export default function NotFound() {
  return (
    <div className="wrap grid items-center gap-12 py-24 md:grid-cols-2">
      <div>
        <p className="label"><span className="n">404</span></p>
        <h1 className="display-lg mt-5">This page has <span className="serif font-normal">a hole in it.</span></h1>
        <p className="mt-5 text-ink-2">The page you were looking for has moved or never existed.</p>
        <div className="mt-8 flex gap-3"><Link href="/" className="btn btn-primary">Home</Link><Link href="/products" className="btn btn-ghost">Products</Link></div>
      </div>
      <div className="aspect-square overflow-hidden rounded-[22px]"><PatternSpecimen id="nf" spec={{ shape: "round", layout: "60", d: 14, p: 18, slotL: 0, pl: 0, t: 1, mat: "ms", sw: 1, sl: 1 }} className="h-full w-full" /></div>
    </div>
  );
}
