// Vector redraw of the 3logiq mark (from public/logo.png).
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1302 1302" className={className} aria-hidden="true">
      <rect width="1302" height="1302" rx="300" fill="#31383f" />
      <g fill="#ff5a1e">
        <polygon points="430,323 778,323 837,428 489,428" />
        <polygon points="406,469 755,469 696,574 347,574" />
        <polygon points="347,574 524,875 465,978 287,677" />
        <polygon points="429,619 549,619 721,921 602,921" />
        <polygon points="837,428 897,531 721,832 661,728" />
        <polygon points="894,619 1015,619 842,921 721,921" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="text-lg font-semibold tracking-tight">3logiq</span>
    </span>
  );
}
