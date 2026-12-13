import { LogoMark } from "./Logo";
import { getBySection } from "@/lib/work";
import { business } from "@/lib/business";

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

// close-type, then footer-columns: the columns follow the nav's order.
export function Footer() {
  const cols = [
    { h: "Products", items: getBySection("product").map((w) => ({ href: `/work/${w.slug}/`, label: w.name })) },
    { h: "Games", items: getBySection("game").map((w) => ({ href: `/work/${w.slug}/`, label: w.name })) },
    {
      h: "Studio",
      items: [
        { href: "/about/", label: "About" },
        { href: "/#clients", label: "Client work" },
        { href: "/#pricing", label: "Pricing" },
        { href: "/labs/", label: "Labs" },
        { href: "/contact/", label: "Contact" },
      ],
    },
    {
      h: "Policies",
      items: [
        { href: "/terms/", label: "Terms" },
        { href: "/privacy/", label: "Privacy" },
        { href: "/refund-policy/", label: "Refunds" },
      ],
    },
  ];
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Start a project with 3logiq</h2>
            <p className="t-small muted">Replies within one working day, Sri Lanka time.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="/#start">Start a project{arrow}</a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/#top">
                <LogoMark />
                3logiq
              </a>
              <p className="footer__lede">Software studio in Colombo</p>
              <address className="footer__contact">
                <a href={`mailto:${business.email}`}>{business.email}</a>
                <br />
                <a href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a>
                <br />
                {business.address}
              </address>
            </div>
            {cols.map((c, i) => (
              <div key={c.h} className={`span-2 footer__col${i === 0 ? " start-5" : ""}`}>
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
            <span>&copy; 2026 {business.legalName}, Colombo, Sri Lanka</span>
            <div className="socials" />
          </div>
        </div>
      </div>
    </footer>
  );
}
