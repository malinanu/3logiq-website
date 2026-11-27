import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-mute">{site.tagline}.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-mute hover:text-fg">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-mute">
          <p>{site.location}</p>
          <a href={`mailto:${site.email}`} className="mt-2 inline-block hover:text-fg">
            {site.email}
          </a>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-mute">
        © {new Date().getFullYear()} 3logiq. All rights reserved.
      </div>
    </footer>
  );
}
