import Link from "next/link";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="3logiq home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-md px-2.5 py-2 text-mute hover:text-fg sm:px-3 ${
                n.label === "About" || n.label === "Labs" ? "hidden sm:inline-block" : ""
              } ${n.label === "Work with us" ? "hidden md:inline-block" : ""}`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/work-with-us/#contact"
            className="ml-1 rounded-md bg-brand px-3 py-2 font-medium text-white hover:bg-brand-600"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
