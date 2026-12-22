import Link from "next/link";
import { PerfArt } from "@/components/PerfArt";

export default function NotFound() {
  return (
    <div className="wrap grid items-center gap-10 py-20 md:grid-cols-2">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl font-extrabold md:text-6xl">This page has a hole in it.</h1>
        <p className="mt-4 text-ink-2">The page you were looking for has moved or never existed.</p>
        <div className="mt-8 flex gap-3"><Link href="/" className="btn btn-primary">Home</Link><Link href="/products" className="btn btn-ghost">Products</Link></div>
      </div>
      <div className="plate h-64 overflow-hidden"><PerfArt art="round" className="h-full w-full" /></div>
    </div>
  );
}
