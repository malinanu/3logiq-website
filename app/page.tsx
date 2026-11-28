import {
  carSearch,
  sapmayaNotify,
  stackDiagram,
  truncStat,
  truncWindow,
  weddingChecklist,
  yathraSearch,
} from "@/components/fragments";
import { getBySection } from "@/lib/work";
import { site } from "@/lib/site";
import { shot } from "@/lib/img";

const html = (s: string) => ({ __html: s });

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

function Shot({ src, alt, pos = "50% 0%", vw = 30 }: { src: string; alt: string; pos?: string; vw?: number }) {
  return (
    <div className="pc-shot">
      <span className="pc-shot__bar" aria-hidden="true"><i /><i /><i /></span>
      <img {...shot(src, `(max-width: 639px) 70vw, ${vw}vw`)} alt={alt} style={{ objectPosition: pos }} />
    </div>
  );
}

export default function Home() {
  const games = getBySection("game").filter((g) => g.image);
  const clients = getBySection("client");

  return (
    <>
      {/* HERO: triptych. The headline, a collage of 3logiq's own work in three sets, the one button. */}
      <section className="hero hero--triptych" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="span-3">
              <h1 id="hero-h">Software studio in Colombo</h1>
              <p className="hero__lead">
                We build web apps, mobile apps and browser games for clients, and run our own. Trunc is live at
                trunc.site, with four more products in development.
              </p>
            </div>
            <div
              className="ly-collage span-6 start-4"
              role="img"
              aria-label="Work by 3logiq: the Trunc link platform and its click chart; the games Frostvale, Christmas Endless Runner and AstroSpin; the Spotto travel app, a Yathra video search and a Sapmaya hazard alert"
            >
              <div className="ly-collage__set is-on">
                <div className="ly-piece" style={{ left: "4%", top: "6%", width: "72%", height: "50%" }}>
                  <Shot src="/work/trunc.webp" alt="" pos="0% 0%" />
                </div>
                <div className="ly-piece pc-stat" style={{ left: "8%", top: "60%", width: "40%" }}>
                  <span className="lbl">Clicks this week <em>Sample</em></span>
                  <strong>2,852</strong>
                  <span className="up">Up 18.2% on last week</span>
                </div>
                <div className="ly-piece pc-note" style={{ left: "52%", top: "80%", width: "44%", height: "16%" }}>
                  <b>Trunc</b>
                  <span>Free plan. Paid plans from $9.99 a month.</span>
                </div>
              </div>
              <div className="ly-collage__set" aria-hidden="true">
                <div className="ly-piece" style={{ left: "4%", top: "6%", width: "60%", height: "42%" }}>
                  <Shot src="/work/frostvale.webp" alt="" pos="50% 40%" />
                </div>
                <div className="ly-piece" style={{ left: "44%", top: "40%", width: "52%", height: "56%" }}>
                  <Shot src="/work/runner.webp" alt="" pos="50% 60%" />
                </div>
                <div className="ly-piece" style={{ left: "4%", top: "56%", width: "36%", height: "32%" }}>
                  <Shot src="/work/astrospin.webp" alt="" pos="50% 50%" />
                </div>
              </div>
              <div className="ly-collage__set" aria-hidden="true">
                <div className="ly-piece pc-search" style={{ left: "4%", top: "8%", width: "54%" }}>
                  <span className="lbl">Yathra</span>
                  <div className="q">quiet beaches near Galle at sunset</div>
                  <div className="r">Unawatuna, a quiet cove at sunset</div>
                  <div className="r">Jungle Beach, 6 km from Galle</div>
                </div>
                <div className="ly-piece pc-alert" style={{ left: "4%", top: "56%", width: "50%" }}>
                  <span className="lbl">Sapmaya · now</span>
                  <b>Heavy rain warning</b>
                  <span>Sent by SMS and browser push</span>
                </div>
                <div className="ly-piece pc-phone" style={{ left: "62%", top: "6%", width: "34%", height: "90%" }}>
                  <div>
                    <img {...shot("/work/spotto-app.webp", "200px")} alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="span-3 start-10 hero__cta">
              <a className="btn btn--primary" href="#start">Start a project{arrow}</a>
            </div>
          </div>
        </div>
      </section>

      {/* APP-FRAME: Trunc, the product big. */}
      <section className="section" id="trunc" aria-labelledby="trunc-h">
        <div className="wrap">
          <div className="grid grid--top">
            <h2 id="trunc-h" className="span-5">Trunc, our link platform, runs in production</h2>
            <p className="span-6 start-7">
              Shorten a link, print its QR code, then watch every click by country, device and referrer. Free to
              start; paid plans from $9.99 a month.{" "}
              <a className="link" href="https://trunc.site" rel="noopener">Open trunc.site</a>
            </p>
          </div>
          <div className="ui app fill" role="img" aria-label="The Trunc dashboard: a list of short links, each screened before it goes live, beside the click chart for one link, with sample data" data-ui-pause-host="">
            <div className="app__pane app__pane--list" dangerouslySetInnerHTML={html(truncWindow)} />
            <div className="app__pane app__pane--open" data-ui-loop="" dangerouslySetInnerHTML={html(truncStat)} />
          </div>
        </div>
      </section>

      {/* FEATURES-2X2: the four products in development. */}
      <section className="section g2" id="products" aria-labelledby="products-h">
        <div className="wrap">
          <div className="group">
            <div className="section-head">
              <h2 id="products-h">
                Four more products in development. <span className="muted">Three are made for Sri Lanka.</span>
              </h2>
            </div>
            <div className="grid">
              <a className="card card--row card--open span-6" href="/work/yathra/">
                <h3>Yathra finds places by what you mean</h3>
                <p>Ask for quiet beaches near Galle at sunset and it finds the short videos that show them, on a map.</p>
                <div className="panel">
                  <div className="stage stage--fade-b">
                    <div className="at-rise fit to-edge" style={{ ["--fit-max" as string]: "380px", ["--ax" as string]: "max(24px, 50% - 190px)", ["--ay" as string]: "56px", ["--ay-sm" as string]: "56px" }} data-ui-loop="" dangerouslySetInnerHTML={html(yathraSearch)} />
                  </div>
                </div>
              </a>
              <a className="card card--row card--open span-6" href="/work/sapmaya/">
                <h3>Sapmaya warns people near a hazard</h3>
                <p>It matches hazard zones to where people are, then sends the alert by SMS and browser push.</p>
                <div className="panel">
                  <div className="stage stage--fade-b">
                    <div className="at-rise fit" style={{ ["--fit-max" as string]: "380px", ["--ax" as string]: "32px", ["--ay" as string]: "calc(100% - 180px)", ["--ay-sm" as string]: "calc(100% - 180px)" }} dangerouslySetInnerHTML={html(sapmayaNotify)} />
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="grid">
            <a className="card card--row card--open span-6" href="/work/spotto/">
              <h3>Spotto guides travellers around the island</h3>
              <p>A Flutter app for travellers, a portal for local businesses and an admin console, on one Go API.</p>
              <div className="panel panel--phone">
                <img className="frame__img" {...shot("/work/spotto-app.webp", "260px")} alt="The Spotto app: a map of Weligama Bay with a surf school offer and a daily quest" />
              </div>
            </a>
            <a className="card card--row card--open span-6" href="/work/happywedding/">
              <h3>HappyWedding gives each wedding a photo site</h3>
              <p>A couple picks a theme, edits the page and shares it with guests. Priced per wedding, not by subscription.</p>
              <div className="panel">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={{ ["--fit-max" as string]: "340px", ["--ax" as string]: "max(24px, 50% - 170px)", ["--ay" as string]: "40px", ["--ay-sm" as string]: "40px" }} dangerouslySetInnerHTML={html(weddingChecklist)} />
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* GAMES: on the surface ground; the iris opens as it arrives. */}
      <section className="section ground-surface" id="games" aria-labelledby="games-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
        <div className="wrap">
          <div className="grid grid--top">
            <h2 id="games-h" className="span-5">Frostvale and our other browser games</h2>
            <p className="span-6 start-7">
              Built with three.js for phones first, played in the browser with nothing to install.{" "}
              <a className="link" href="https://openworldchrismasgame.3logiq.com/" rel="noopener">Play Frostvale</a>
            </p>
          </div>
          <div className="grid games-row">
            {games.map((g) => (
              <a key={g.slug} className="card card--open span-4" href={`/work/${g.slug}/`}>
                <div className="panel panel--shot">
                  <img className="frame__img" {...shot(g.image!, "(max-width: 1023px) 100vw, 410px")} alt={`${g.name}, in play`} loading="lazy" />
                </div>
                <h3>{g.slug === "frostvale" ? "Frostvale, a Christmas open world" : g.slug === "astrospin" ? "AstroSpin, an orbital arcade game" : g.name}</h3>
                <p>
                  {g.slug === "frostvale"
                    ? "Explore a snowy village and win six mini-games to light the Great Tree. Live now."
                    : g.slug === "astrospin"
                      ? "Run around a planet and smash what flies in, made for YouTube Playables."
                      : "Swipe, jump and slide down a snowy course that speeds up with every run."}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS: rows beside one working search, on the same surface band. */}
      <section className="section ground-surface" id="clients" aria-labelledby="clients-h">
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
                    {
                      {
                        "nz-christmas-games": "Two mobile three.js games for a seasonal campaign; one teaches as you play.",
                        gemstockkeep: "GemStockKeep records which stones are in stock, who holds them and when they changed hands.",
                        "car-marketplace": "Full-text, fuzzy and vector search in PostgreSQL, so a misspelled model still finds the car.",
                        "film-invitation": "A mobile-first invitation site with a personal link for each guest, deployed by CI.",
                      }[c.slug]
                    }
                  </p>
                  <span className="rows__value">{c.status}</span>
                </li>
              ))}
            </ul>
            </div>
            <div className="span-6 start-7 panel panel--clients">
              <div className="stage">
                <div className="at-rise fit" style={{ ["--fit-max" as string]: "400px", ["--ax" as string]: "max(24px, 50% - 200px)", ["--ay" as string]: "48px", ["--ay-sm" as string]: "24px" }} dangerouslySetInnerHTML={html(carSearch)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO: who builds it and on what; the diagram is its picture, the counters roll once. */}
      <section className="section" id="studio" aria-labelledby="studio-h">
        <div className="wrap">
          <div className="grid grid--top fill">
            <div className="span-6 stack-4">
              <h2 id="studio-h">Malin Jayaweera writes the code</h2>
              <p className="t-lead">
                3logiq is one founder and one stack: Go and PostgreSQL behind Next.js and Flutter. Malin has shipped
                software for more than eight years, including AR campaigns at an advertising agency before 3logiq.
              </p>
              <div className="stats stats--cols" data-moment="counter-rolls">
                <div className="stat"><p className="t-stat">5</p><p className="t-small muted">products of our own</p></div>
                <div className="stat"><p className="t-stat">4</p><p className="t-small muted">browser games</p></div>
                <div className="stat"><p className="t-stat">4</p><p className="t-small muted">client builds on this page</p></div>
                <div className="stat"><p className="t-stat">8</p><p className="t-small muted">years shipping software</p></div>
              </div>
              <p><a className="link" href="/about/">Read about 3logiq</a></p>
            </div>
            <div className="span-6 start-7 panel panel--diagram">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={html(JSON.stringify(stackDiagram))} />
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
              <p className="t-lead">
                A few lines are enough to start. We work from Colombo (GMT+5:30) with clients in Sri Lanka, Australia
                and the UAE.
              </p>
              <ul className="rows">
                <li><span className="rows__name">What it should do</span><p>The job it does and who uses it.</p></li>
                <li><span className="rows__name">Where it runs</span><p>Web, phone, a browser game, or all three.</p></li>
                <li><span className="rows__name">When you need it</span><p>A date, a launch or an event, if there is one.</p></li>
                <li><span className="rows__name">Your budget</span><p>A range is enough, in LKR, AUD, AED or USD.</p></li>
              </ul>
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
                <textarea id="f-brief" name="brief" rows={15} required aria-describedby="f-brief-err" />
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
