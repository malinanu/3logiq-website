// Vector redraw of the 3logiq mark (public/logo.png): orange on slate.
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 1302 1302" width={size} height={size} aria-hidden="true" className="logo-mark">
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
