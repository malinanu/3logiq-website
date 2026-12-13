// Kit UI fragments (design-taste-frontend assets/ui/*/fragment.html), rewritten to 3logiq's own products.
// Kept as HTML strings: system.js and ui.js drive them after hydration, and they must match the kit's markup exactly.

const icon = {
  link: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M6.5 9.5 9.5 6.5"/><path d="M7 4.5 8.2 3.3a2.6 2.6 0 0 1 3.7 3.7L10.7 8.2"/><path d="M9 11.5 7.8 12.7a2.6 2.6 0 0 1-3.7-3.7L5.3 7.8"/></svg>',
  qr: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 2.5h4v4h-4zM9.5 2.5h4v4h-4zM2.5 9.5h4v4h-4z"/><path d="M9.5 9.5h1.5v1.5M13.5 9.5v4h-4"/></svg>',
  page: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h8v11H4z"/><path d="M6 5.5h4M6 8h4M6 10.5h2.5"/></svg>',
  globe: '<svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M2.5 8h11M8 2.5c1.6 1.6 2.3 3.4 2.3 5.5S9.6 11.9 8 13.5C6.4 11.9 5.7 10.1 5.7 8S6.4 4.1 8 2.5z"/></svg>',
  play: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 3.5h10v9H3z"/><path d="m7 6 3 2-3 2z"/></svg>',
  search: '<svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>',
  car: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 10.5V8l1.6-3.2h7.8L13.5 8v2.5z"/><circle cx="5" cy="11" r="1.3"/><circle cx="11" cy="11" r="1.3"/></svg>',
};

const truncMark =
  '<svg class="ui-brand" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6.5 9.5 9.5 6.5"/><path d="M7 4.5 8.2 3.3a2.6 2.6 0 0 1 3.7 3.7L10.7 8.2"/><path d="M9 11.5 7.8 12.7a2.6 2.6 0 0 1-3.7-3.7L5.3 7.8"/></svg>';

const links: [string, string, string, string, string][] = [
  // [tone, short link, destination, status class, age]
  ["1", "trunc.site/menu", "Lunch menu PDF · 412 clicks", "", "2m"],
  ["3", "trunc.site/card", "Business card · 188 clicks", "", "9m"],
  ["4", "trunc.site/sale", "Shop sale page · 1,204 clicks", "", "14m"],
  ["2", "trunc.site/event", "Event sign-up · 96 clicks", "", "31m"],
  ["5", "trunc.site/app", "App store link · 640 clicks", "is-done", "1h"],
  ["3", "trunc.site/promo", "Campaign landing · 302 clicks", "is-done", "2h"],
  ["1", "trunc.site/wifi", "Guest Wi-Fi page · 57 clicks", "is-done", "3h"],
  ["4", "trunc.site/blog", "Latest article · 133 clicks", "is-done", "5h"],
  ["2", "trunc.site/rsvp", "Wedding RSVP · 71 clicks", "is-done", "1d"],
  ["5", "trunc.site/jobs", "Careers page · 49 clicks", "is-done", "2d"],
];

export const truncWindow = `<div class="ui ui-panel ui-win" data-ui="window" data-open="Scanning" data-work="Checking" data-done="Safe">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">${truncMark}Trunc <i>/</i> <b>Links</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true">${icon.search}<span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__nav is-on">${icon.link}Links<em>128</em></span>
      <span class="ui-win__nav">${icon.qr}QR codes<em>24</em></span>
      <span class="ui-win__nav">${icon.page}Pages<em>6</em></span>
      <span class="ui-win__nav">${icon.globe}Domains</span>
      <span class="ui-win__label">Campaigns</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Launch</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Events</span>
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Link</span><span>Goes to</span><span>Check</span><span>Age</span></div>
      <ul class="ui-win__rows">
        ${links
          .map(
            ([tone, who, sub, st, age]) =>
              `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${who.split("/")[1].slice(0, 2).toUpperCase()}</span><span class="ui-win__who">${who}</span><span class="ui-win__sub">${sub}</span><span class="ui-win__st ${st}" data-st>${st ? "Safe" : "Scanning"}</span><span class="ui-win__age">${age}</span></li>`,
          )
          .join("\n        ")}
      </ul>
    </div>
  </div>
</div>`;

// 14 daily bars, the last the highest: the same "2,852 clicks this week, up 18.2%" sample Trunc shows on its own home page.
const bars = [58, 62, 55, 66, 61, 70, 64, 72, 68, 76, 71, 80, 77, 92];
export const truncStat = `<div class="ui ui-panel ui-stat" data-ui="stat" data-from="2412" data-to="2852" data-suffix="">
  <div class="ui-stat__head">
    <div class="ui-stat__top">
      <span class="ui-stat__label">trunc.site/sale · clicks <span class="ui-chip ui-chip--plain">Sample</span></span>
      <span class="ui-stat__range">Last 14 days<svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5"/></svg></span>
    </div>
    <div class="ui-stat__line">
      <span class="ui-stat__num" data-stat-num>2,852</span>
      <span class="ui-chip ui-chip--plain ui-stat__delta"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>18.2%</span>
      <span class="ui-stat__sub">vs. the 14 days before</span>
    </div>
  </div>
  <div class="ui-stat__chart">
    <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
      <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
      <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
      <g class="ui-stat__bars">${bars
        .map((h, i) => `<rect rx="3" x="${(i * 29.14).toFixed(2)}" y="${(120 - h * 1.12).toFixed(2)}" width="21.14" height="${(h * 1.12).toFixed(2)}"/>`)
        .join("")}</g>
    </svg>
    <div class="ui-stat__axis" aria-hidden="true"><span>Nov 14</span><span>Nov 21</span><span>Today</span></div>
  </div>
</div>`;

export const yathraSearch = `<div class="ui ui-panel ui-search" data-ui="search">
  <div class="ui-search__field">
    ${icon.search}
    <span class="ui-search__q"><span data-search-q>quiet beaches near Galle at sunset</span><i class="ui-search__caret"></i></span>
    <kbd class="ui-search__kbd">Ctrl K</kbd>
  </div>
  <div class="ui-search__group">Videos on the map</div>
  <ul class="ui-search__list" data-search-list>
    <li class="ui-search__row is-sel"><span class="ui-search__ico">${icon.play}</span><span class="ui-search__t">Unawatuna, a <b>quiet</b> cove at <b>sunset</b></span><span class="ui-search__m">0:42</span></li>
    <li class="ui-search__row"><span class="ui-search__ico">${icon.play}</span><span class="ui-search__t">Jungle <b>Beach</b>, 6 km from <b>Galle</b></span><span class="ui-search__m">0:31</span></li>
    <li class="ui-search__row"><span class="ui-search__ico">${icon.play}</span><span class="ui-search__t">Dalawella <b>beach</b> swing at dusk</span><span class="ui-search__m">0:18</span></li>
  </ul>
  <div class="ui-search__foot"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> to move</span><span><kbd>Enter</kbd> to watch</span></div>
</div>`;

export const carSearch = `<div class="ui ui-panel ui-search" data-ui="search">
  <div class="ui-search__field">
    ${icon.search}
    <span class="ui-search__q"><span data-search-q>white hybird, under 8M</span><i class="ui-search__caret"></i></span>
    <kbd class="ui-search__kbd">Ctrl K</kbd>
  </div>
  <div class="ui-search__group">Cars for sale</div>
  <ul class="ui-search__list" data-search-list>
    <li class="ui-search__row is-sel"><span class="ui-search__ico">${icon.car}</span><span class="ui-search__t">Toyota Aqua, <b>white</b>, <b>hybrid</b></span><span class="ui-search__m">Rs 7.4M</span></li>
    <li class="ui-search__row"><span class="ui-search__ico">${icon.car}</span><span class="ui-search__t">Honda Vezel <b>hybrid</b>, pearl <b>white</b></span><span class="ui-search__m">Rs 7.9M</span></li>
    <li class="ui-search__row"><span class="ui-search__ico">${icon.car}</span><span class="ui-search__t">Toyota Prius, <b>white</b></span><span class="ui-search__m">Rs 6.8M</span></li>
  </ul>
  <div class="ui-search__foot"><span>Typo fixed: hybird &rarr; hybrid</span><span><kbd>Enter</kbd> to open</span></div>
</div>`;

const bell = '<span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 2.5 14 13H2z"/><path d="M8 6.5v3M8 11.2v.1"/></svg></span>';
const sms = '<span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/></svg></span>';
const push = '<span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span>';
export const sapmayaNotify = `<div class="ui ui-notify" data-ui="notify">
  <ul class="ui-notify__list" data-notify-list>
    <li class="ui-note">${bell}<span class="ui-note__text"><span class="ui-note__title">Heavy rain warning<time>now</time></span><span class="ui-note__body">Your saved area is inside the warning zone</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Map</span></li>
    <li class="ui-note">${sms}<span class="ui-note__text"><span class="ui-note__title">Alert sent by SMS<time>now</time></span><span class="ui-note__body">Reaches phones without mobile data</span></span></li>
    <li class="ui-note">${push}<span class="ui-note__text"><span class="ui-note__title">Browser push delivered<time>1m</time></span><span class="ui-note__body">Same alert, on the web app</span></span></li>
  </ul>
</div>`;

const tick = '<span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span>';
export const weddingChecklist = `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head">
    <div class="ui-title">Your wedding site</div>
    <span class="ui-spacer"></span>
    <div class="ui-meta" data-checks-count>2 of 5</div>
  </div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.4"></i></div>
  <ul class="ui-checks__list">
    <li class="ui-check is-done">${tick}<span class="ui-check__label">Pick a theme</span></li>
    <li class="ui-check is-done">${tick}<span class="ui-check__label">Upload the photos</span></li>
    <li class="ui-check">${tick}<span class="ui-check__label">Edit the welcome page</span></li>
    <li class="ui-check">${tick}<span class="ui-check__label">Pay once for this wedding</span></li>
    <li class="ui-check">${tick}<span class="ui-check__label">Share the link with guests</span></li>
  </ul>
</div>`;

export const stackDiagram = {
  layout: "hub",
  alt: "One Go API reads and writes PostgreSQL and Redis, serves Next.js web apps and Flutter mobile apps, and runs in Docker behind Cloudflare.",
  center: { label: "Go API", icon: "go" },
  spokes: [
    { label: "PostgreSQL", icon: "postgresql" },
    { label: "Redis", icon: "redis" },
    { label: "Next.js", icon: "nextdotjs" },
    { label: "Flutter", icon: "flutter" },
    { label: "Docker", icon: "docker" },
    { label: "Cloudflare", icon: "cloudflare" },
  ],
};

export const scopeChecklist = `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head">
    <div class="ui-title">Project scope</div>
    <span class="ui-spacer"></span>
    <div class="ui-meta" data-checks-count>3 of 5</div>
  </div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.6"></i></div>
  <ul class="ui-checks__list">
    <li class="ui-check is-done">${tick}<span class="ui-check__label">Screens and features listed</span></li>
    <li class="ui-check is-done">${tick}<span class="ui-check__label">Fixed price agreed</span></li>
    <li class="ui-check is-done">${tick}<span class="ui-check__label">Weekly demo day set</span></li>
    <li class="ui-check">${tick}<span class="ui-check__label">Launch date in writing</span></li>
    <li class="ui-check">${tick}<span class="ui-check__label">Scope signed by you</span></li>
  </ul>
</div>`;

export const accountsDiagram = {
  layout: "hub",
  alt: "At handover the project sits in your own accounts: your GitHub repository, your AWS or Google Cloud account, your Apple and Google Play developer accounts, and the documentation.",
  center: { label: "Your accounts", icon: "ui:user" },
  spokes: [
    { label: "GitHub repo", icon: "github" },
    { label: "AWS", icon: "aws" },
    { label: "Google Cloud", icon: "google-cloud" },
    { label: "App Store", icon: "apple" },
    { label: "Google Play", icon: "google-play" },
    { label: "Docs", icon: "markdown" },
  ],
};
