import { LogoMark } from "./Logo";
import { shot } from "@/lib/img";

// nav-cards: Products opens three picture cards (the real screens); the other words go to their sections.
const cards = [
  { href: "/work/trunc/", img: "/work/trunc.webp", alt: "The Trunc home page", title: "Trunc", line: "Short links, QR codes and click analytics" },
  { href: "/work/frostvale/", img: "/work/frostvale.webp", alt: "Frostvale's snowy village square", title: "Frostvale", line: "A Christmas open world in the browser" },
  { href: "/work/spotto/", img: "/work/spotto-app.webp", alt: "The Spotto app's map of Weligama Bay", title: "Spotto", line: "A travel companion for Sri Lanka" },
];

const chev = (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="/#top">
          <LogoMark />
          3logiq
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/#products">Products {chev}</a>
            <div className="nav__menu">
              <div className="wrap grid">
                {cards.map((c) => (
                  <a key={c.href} className="menu-card span-4" href={c.href}>
                    <div className="panel">
                      <img className="frame__img" {...shot(c.img, "410px")} loading="lazy" alt={c.alt} style={{ objectPosition: "50% 0%" }} />
                    </div>
                    <span className="t-card">{c.title}</span>
                    <span className="t-small muted">{c.line}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="/#games">Games</a></div>
          <div className="nav__item"><a className="nav__link" href="/#clients">Clients</a></div>
          <div className="nav__item"><a className="nav__link" href="/#pricing">Pricing</a></div>
          <div className="nav__item"><a className="nav__link" href="/about/">Studio</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/#start">Start a project</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
