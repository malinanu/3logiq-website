import Link from "next/link";
import { type Product, statusLabel } from "@/lib/products";

const statusStyle = {
  live: "bg-emerald-500/15 text-emerald-300",
  beta: "bg-sky-500/15 text-sky-300",
  coming: "bg-white/10 text-mute",
} as const;

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link
      href={`/products/${p.slug}/`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-brand/60"
    >
      <div className="relative aspect-[16/10] border-b border-line bg-gradient-to-br from-slate to-ink">
        {p.screenshot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.screenshot} alt={`${p.name} screenshot`} className="h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <div className="grid h-full place-items-center text-3xl font-semibold text-white/15">{p.name}</div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-mute">{p.category}</span>
          <span className={`rounded-full px-2 py-0.5 font-medium ${statusStyle[p.status]}`}>{statusLabel[p.status]}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold group-hover:text-brand">{p.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-mute">{p.tagline}</p>
        {p.pricing && <p className="mt-auto pt-4 text-xs text-fg/80">{p.pricing}</p>}
      </div>
    </Link>
  );
}
