import { LogoMark } from "./Logo";
import { getBySection } from "@/lib/work";
import { business } from "@/lib/business";

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

export function Footer() {
  const cols = [
    { h: "Products", items: getBySection("product").map((w) => ({ href: `/work/${w.slug}/`, label: w.name })) },
    { h: "Games", items: getBySection("game").map((w) => ({ href: `/work/${w.slug}/`, label: w.name })) },
    {
      h: "Studio",
      items: [
        { href: "/about/", label: "About" },
        { href: "/#clients", label: "Client work" },
        { href: "/labs/", label: "Labs" },
        { href: "/#start", label: "Contact" },
      ],
    },
  ];
  return (
    <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Start a project with 3logiq</h2>
              <p className="t-lead">Web apps, mobile apps and browser games, built and run from Colombo.</p>
            </div>
            <a className="btn btn--primary" href="/#start">Start a project{arrow}</a>
          </div>
          <p className="close__word" aria-hidden="true">3logiq</p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/#top">
                <LogoMark />
                3logiq
              </a>
              <p className="footer__lede">A software studio in Colombo, Sri Lanka.</p>
              <address className="footer__contact">
                <a href={`mailto:${business.email}`}>{business.email}</a>
                <br />
                <a href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a>
                <br />
                {business.address}
              </address>
            </div>
            {cols.map((c, i) => (
              <div key={c.h} className={`span-2 footer__col${i === 0 ? " start-7" : ""}`}>
                <h3>{c.h}</h3>
                <ul>
                  {c.items.map((it) => (
                    <li key={it.href}><a href={it.href}>{it.label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>
              &copy; 2026 3logiq &nbsp; <a href="/privacy/">Privacy</a> &nbsp; <a href="/terms/">Terms</a> &nbsp;{" "}
              <a href="/refund-policy/">Refunds</a>
            </span>
            <div className="socials" />
          </div>
        </div>
      </div>
    </footer>
  );
}
