import {
  accountsDiagram,
  carSearch,
  sapmayaNotify,
  scopeChecklist,
  stackDiagram,
  truncWindow,
  weddingChecklist,
  yathraSearch,
} from "@/components/fragments";
import { getBySection, getOne } from "@/lib/work";
import { site } from "@/lib/site";
import { business } from "@/lib/business";
import { shot } from "@/lib/img";

const html = (s: string) => ({ __html: s });
const json = (o: unknown) => html(JSON.stringify(o));
const v = (o: Record<string, string>) => o as React.CSSProperties;

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);
const check = (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Typical ranges Malin chose for the site (13 Dec 2026). Change them here only.
const prices = [
  { kind: "Website", detail: "A company or campaign site, built and hosted", range: "LKR 75,000 to 250,000" },
  { kind: "Web app or SaaS", detail: "Accounts, payments, an admin and an API", range: "LKR 400,000 to 1,500,000" },
  { kind: "Mobile app", detail: "Flutter for iOS and Android on one backend", range: "LKR 600,000 to 2,000,000" },
  { kind: "Browser game", detail: "three.js, made for phones, played from a link", range: "LKR 300,000 to 1,200,000" },
];

const terms = [
  "The code is yours on final payment.",
  "Your repository and accounts from day one.",
  "Docs and a handover session.",
  "An optional monthly support plan after launch.",
];

export default function Home() {
  const trunc = getOne("trunc")!;
  const games = getBySection("game").filter((g) => g.image);
  const clients = getBySection("client");

  return (
    <>
      {/* HERO: split. The words left; the Trunc window on the silk-folds ground right, one float card. */}
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero__kicker"><span className="dot" aria-hidden="true" />Replies {business.replyTime}, Sri Lanka time</p>
              <h1 id="hero-h">Software studio in Colombo, Sri Lanka</h1>
              <p className="hero__lead">
                We build web apps, mobile apps and browser games for clients in Sri Lanka, Australia and the UAE, on the
                same stack that runs our own products.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#start">Start a project{arrow}</a>
                <a className="btn btn--secondary" href="#products">See the work</a>
              </div>
            </div>
            <div
              className="hero__media span-6 start-7 frame frame--hero"
              data-visual=""
              data-fx="silk-folds"
              data-fx-seed="7"
              role="img"
              aria-label="The Trunc dashboard: short links, each screened before it goes live"
            >
              <div className="stage stage--fade-b">
                <div className="at-corner to-edge" style={v({ "--ax": "56px", "--ay": "56px", "--ax-sm": "16px", "--ay-sm": "16px" })} data-ui-loop="" dangerouslySetInnerHTML={html(truncWindow)} />
              </div>
              <div className="ly-float">
                <div className="ly-float__row"><span className="ly-live">Live</span><span>trunc.site</span></div>
                <div className="ly-float__title">Free plan, paid plans from $9.99 a month</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS: two screens. Trunc big, then the four products in development. */}
      <section className="section g2" id="products" aria-labelledby="products-h">
        <div className="wrap">
          <div className="group">
            <div className="section-head">
              <h2 id="products-h">
                Products we build and run. <span className="muted">Trunc is live; four more are in development.</span>
              </h2>
            </div>
            <div className="grid grid--top feature">
              <div className="span-6 stack-4">
                <h3>Trunc for short links, QR codes and click analytics</h3>
                <p>
                  Shorten a link, print its QR code and watch every click by country, device and referrer. Destinations
                  are screened for malware before a link goes live.
                </p>
                <ul className="rows rows--spec">
                  <li><span className="rows__name">Status</span><span className="rows__value">Live</span></li>
                  <li><span className="rows__name">Stack</span><span className="rows__value">{trunc.stack.slice(0, 4).join(", ")}</span></li>
                  <li><span className="rows__name">Price</span><span className="rows__value">Free; paid from $9.99 a month</span></li>
                </ul>
                <p><a className="link" href="https://trunc.site" rel="noopener">Open trunc.site</a></p>
              </div>
              <a className="span-6 start-7 feature__shot" href="/work/trunc/">
                <img {...shot("/work/trunc.webp", "(max-width: 1023px) 100vw, 628px")} alt="The Trunc home page: a long-link form beside a click chart" />
              </a>
            </div>
          </div>
          <div className="grid">
            <a className="card card--open span-6" href="/work/yathra/">
              <div className="panel">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={v({ "--fit-max": "380px", "--ax": "16px", "--ay": "32px", "--ay-sm": "24px" })} dangerouslySetInnerHTML={html(yathraSearch)} />
                </div>
              </div>
              <h3>Yathra finds places by what you mean</h3>
              <p>Short travel videos of Sri Lanka, searched by meaning and placed on a map.</p>
              <p className="card__facts">In development · Go, pgvector</p>
            </a>
            <a className="card card--open span-6" href="/work/sapmaya/">
              <div className="panel">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={v({ "--fit-max": "380px", "--ax": "16px", "--ay": "calc(100% - 180px)", "--ay-sm": "calc(100% - 180px)" })} dangerouslySetInnerHTML={html(sapmayaNotify)} />
                </div>
              </div>
              <h3>Sapmaya warns people near a hazard</h3>
              <p>Hazard zones matched to where people are, with alerts by SMS and browser push.</p>
              <p className="card__facts">In development · Go, PostGIS</p>
            </a>
            <a className="card card--open span-6" href="/work/spotto/">
              <div className="panel panel--phone">
                <img className="frame__img" {...shot("/work/spotto-app.webp", "220px")} alt="The Spotto app: a map of Weligama Bay with a surf school offer" />
              </div>
              <h3>Spotto guides travellers around the island</h3>
              <p>A Flutter app, a portal for local businesses and an admin console on one Go API.</p>
              <p className="card__facts">In development · Flutter, Go</p>
            </a>
            <a className="card card--open span-6" href="/work/happywedding/">
              <div className="panel">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={v({ "--fit-max": "340px", "--ax": "16px", "--ay": "32px", "--ay-sm": "24px" })} dangerouslySetInnerHTML={html(weddingChecklist)} />
                </div>
              </div>
              <h3>HappyWedding gives each wedding a photo site</h3>
              <p>A themed site per wedding, edited visually and priced per event.</p>
              <p className="card__facts">In development · Next.js, Cloudflare R2</p>
            </a>
          </div>
        </div>
      </section>

      {/* GAMES: the dark band, the strongest pictures on the page. */}
      <section className="section ground-inverse" id="games" aria-labelledby="games-h">
        <div className="wrap">
          <div className="grid grid--top">
            <h2 id="games-h" className="span-5">Frostvale and our other browser games</h2>
            <p className="span-6 start-7">
              Built with three.js for phones first and played from a link, with nothing to install.{" "}
              <a className="link" href="https://openworldchrismasgame.3logiq.com/" rel="noopener">Play Frostvale</a>
            </p>
          </div>
          <div className="grid games-row">
            {games.map((g) => (
              <a key={g.slug} className="card card--open span-4" href={`/work/${g.slug}/`}>
                <div className="panel">
                  <img className="frame__img" {...shot(g.image!, "(max-width: 1023px) 100vw, 640px")} alt={`${g.name}, in play`} loading="lazy" />
                </div>
                <h3>
                  {{ frostvale: "Frostvale, a Christmas open world", astrospin: "AstroSpin, an orbital arcade game" }[g.slug] ?? g.name}
                </h3>
                <p>
                  {{
                    frostvale: "Explore a snowy village and win six mini-games to light the Great Tree.",
                    astrospin: "Run around a planet and smash what flies in, made for YouTube Playables.",
                  }[g.slug] ?? "Swipe, jump and slide down a snowy course that speeds up every run."}
                </p>
                <p className="card__facts">{g.status} · {g.stack.slice(0, 2).join(", ")}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS: rows left, the car search right. */}
      <section className="section" id="clients" aria-labelledby="clients-h">
        <div className="wrap">
          <div className="grid grid--top fill">
            <div className="span-6">
              <div className="section-head">
                <h2 id="clients-h">Software we built for clients</h2>
                <p>Four recent builds. We name a client only with their permission.</p>
              </div>
              <ul className="rows">
                {clients.map((c) => (
                  <li key={c.slug}>
                    <a className="rows__name" href={`/work/${c.slug}/`}>{c.slug === "gemstockkeep" ? "Gem custody tracking" : c.name}</a>
                    <p>
                      {{
                        "nz-christmas-games": "Two mobile three.js games for a seasonal campaign; one teaches as you play.",
                        gemstockkeep: "GemStockKeep records which stones are in stock, who holds them and when they changed hands.",
                        "car-marketplace": "Full-text, fuzzy and vector search in PostgreSQL, so a misspelled model still finds the car.",
                        "film-invitation": "A mobile-first invitation site with a personal link for each guest, deployed by CI.",
                      }[c.slug]}
                    </p>
                    <span className="rows__value">{c.status}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-6 start-7 panel panel--clients">
              <div className="stage">
                <div className="at-rise fit" style={v({ "--fit-max": "400px", "--ax": "max(24px, 50% - 200px)", "--ay": "48px", "--ay-sm": "24px" })} dangerouslySetInnerHTML={html(carSearch)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT: the liquid-type moment, the page's one claim set large. */}
      <section className="section" id="run" aria-labelledby="run-h">
        <div className="wrap">
          <div className="section-head" data-moment="liquid-type" style={{ maxWidth: "none" }}>
            <h2 id="run-h" className="mo-lt__type">We run what we build</h2>
            <p className="t-lead">
              Trunc and Frostvale run on our servers today. Your project gets the same stack and the same hands that keep
              them running.
            </p>
          </div>
          <div className="grid run-shots">
            <a className="span-6 frame" href="/work/trunc/">
              <img {...shot("/work/trunc.webp", "(max-width: 639px) 100vw, 628px")} alt="Trunc, live at trunc.site" loading="lazy" />
            </a>
            <a className="span-6 frame" href="/work/frostvale/">
              <img {...shot("/work/frostvale.webp", "(max-width: 639px) 100vw, 628px")} alt="Frostvale, live in the browser" loading="lazy" />
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS: pinned chapters, three steps and one changing frame. */}
      <section className="section" id="process" style={{ ["--h" as string]: 2 }} data-moment="pinned-chapters" aria-labelledby="process-h">
        <div className="wrap mo-pc__grid">
          <div className="mo-pc__text">
            <h2 id="process-h">How a 3logiq project runs</h2>
            <ol className="mo-pc__steps">
              <li className="mo-pc__step">
                <h3>1. A written scope and a fixed quote</h3>
                <p>One call, then a document with what gets built, the price and the dates. Work starts when you sign it.</p>
                <figure className="mo-pc__visual" role="img" aria-label="A project scope checklist with the price and demo day agreed">
                  <div className="step-ui" dangerouslySetInnerHTML={html(scopeChecklist)} />
                </figure>
              </li>
              <li className="mo-pc__step">
                <h3>2. Weekly demos on a staging link</h3>
                <p>You see working software every week and can change course between demos.</p>
                <figure className="mo-pc__visual">
                  <img className="step-shot" {...shot("/work/frostvale.webp", "(max-width: 1023px) 100vw, 640px")} alt="Frostvale running in a browser, as a client sees a weekly build" loading="lazy" />
                </figure>
              </li>
              <li className="mo-pc__step">
                <h3>3. Handover: the code and accounts are yours</h3>
                <p>The code sits in your GitHub, the servers and app-store accounts are in your name, and you get the docs and a handover session.</p>
                <figure className="mo-pc__visual">
                  <div className="dg" data-diagram="">
                    <script type="application/json" dangerouslySetInnerHTML={json(accountsDiagram)} />
                  </div>
                </figure>
              </li>
            </ol>
          </div>
          <div className="mo-pc__visuals frame" />
        </div>
      </section>

      {/* PRICING: the calm section. Ranges left, what every client gets right. */}
      <section className="section" id="pricing" aria-labelledby="pricing-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="pricing-h">Typical prices for client work</h2>
            <p>A guide to what projects cost. Your quote is fixed in writing before work starts.</p>
          </div>
          <div className="grid grid--top">
            <ul className="rows span-6">
              {prices.map((p) => (
                <li key={p.kind}>
                  <span className="rows__name">{p.kind}</span>
                  <p>{p.detail}</p>
                  <span className="rows__value">{p.range}</span>
                </li>
              ))}
            </ul>
            <div className="span-6 start-7 stack-4">
              <h3>What every 3logiq client gets</h3>
              <ul className="terms">
                {terms.map((t) => (
                  <li key={t}>{check}<span>{t}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO: who writes the code, with the stack as the picture. */}
      <section className="section" id="studio" aria-labelledby="studio-h">
        <div className="wrap">
          <div className="grid grid--top fill">
            <div className="span-5 stack-4">
              <h2 id="studio-h">Malin Jayaweera writes the code</h2>
              <p className="t-lead">
                3logiq is one founder and one stack: Go and PostgreSQL behind Next.js and Flutter. Malin has shipped
                software for more than eight years, including AR campaigns at an advertising agency before 3logiq.
              </p>
              <p><a className="link" href="/about/">Read about 3logiq</a></p>
            </div>
            <div className="span-6 start-7 panel panel--diagram">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={json(stackDiagram)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* START: the enquiry form, where the main action is done. */}
      <section className="section" id="start" aria-labelledby="start-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="start-h">Tell 3logiq what you need built</h2>
              <p className="t-lead">A few lines are enough. We reply {business.replyTime}, from Colombo (GMT+5:30).</p>
              <p><a className="btn btn--secondary" href={business.whatsapp} rel="noopener">Message us on WhatsApp</a></p>
              <address className="contact-lines">
                <a href={`mailto:${business.email}`}>{business.email}</a>
                <a href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a>
                <span>{business.address}</span>
              </address>
            </div>
            <form
              className="form span-6 start-7"
              action={site.formEndpoint ? site.formEndpoint : `mailto:${site.email}`}
              method="post"
              encType={site.formEndpoint ? "multipart/form-data" : "text/plain"}
              data-endpoint={site.formEndpoint}
              data-sent="Your project request is in."
              noValidate
            >
              <div className="field">
                <label htmlFor="f-name">Name</label>
                <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                <p className="field__error" id="f-name-err" hidden>Write your name.</p>
              </div>
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p>
              </div>
              <div className="field">
                <label htmlFor="f-company">Company</label>
                <input id="f-company" name="company" type="text" autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="f-country">Country</label>
                <select id="f-country" name="country" defaultValue="Sri Lanka">
                  <option>Sri Lanka</option>
                  <option>Australia</option>
                  <option>United Arab Emirates</option>
                  <option>Somewhere else</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="f-brief">What you need built</label>
                <textarea id="f-brief" name="brief" rows={8} required aria-describedby="f-brief-err" />
                <p className="field__error" id="f-brief-err" hidden>Write a line or two about the project.</p>
              </div>
              <input className="hp" type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {site.turnstileKey && <div className="cf-turnstile field--full" data-sitekey={site.turnstileKey} data-theme="light" />}
              <div className="btn-row">
                <button className="btn btn--primary" type="submit">Start a project</button>
              </div>
              <p className="form__status" role="status" data-form-status="" />
            </form>
          </div>
          {site.turnstileKey && <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
        </div>
      </section>
    </>
  );
}
