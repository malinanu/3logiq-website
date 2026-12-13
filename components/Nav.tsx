import { LogoMark } from "./Logo";
import { getBySection } from "@/lib/work";
import { shot } from "@/lib/img";

const chev = (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Nav() {
  const products = getBySection("product");
  const games = getBySection("game");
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
                <div className="menu-col span-3">
                  <p className="t-label">Products</p>
                  {products.map((p) => (
                    <a key={p.slug} href={`/work/${p.slug}/`}>
                      {p.name}
                      <span>{p.status}</span>
                    </a>
                  ))}
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Games</p>
                  {games.map((g) => (
                    <a key={g.slug} href={`/work/${g.slug}/`}>
                      {g.name}
                      <span>{g.status}</span>
                    </a>
                  ))}
                </div>
                <a className="menu-card span-3 start-10" href="/work/trunc/">
                  <div className="panel">
                    <img className="frame__img" {...shot("/work/trunc.webp", "300px")} loading="lazy" alt="The Trunc home page with its link form and click chart" />
                  </div>
                  <span className="t-card">Trunc is live</span>
                  <span className="t-small muted">Short links, QR codes and click analytics</span>
                </a>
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
