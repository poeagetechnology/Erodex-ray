export function Eyebrow({ index, children, tone = 'dark' }) {
  return (
    <p className={`eyebrow eyebrow-${tone}`}>
      {index && <span className="eyebrow-index">{index}</span>}
      <span className="eyebrow-rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Logo({ light = false, ...rest }) {
  return (
    <a className={`logo${light ? ' logo-light' : ''}`} href="#home" aria-label="Erode X-Ray home" {...rest}>
      <svg className="logo-mark" width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="42" height="42" rx="13" fill="currentColor" className="logo-mark-bg" />
        <path d="M12 17v-3a2 2 0 0 1 2-2h3M27 12h3a2 2 0 0 1 2 2v3M32 27v3a2 2 0 0 1-2 2h-3M17 32h-3a2 2 0 0 1-2-2v-3" stroke="#16C5E8" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m16.5 16.5 11 11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="m27.5 16.5-11 11" stroke="#16C5E8" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="logo-text">
        <span className="logo-name">ERODE <b>X-RAY</b></span>
        <span className="logo-tag">Mobile imaging · Est. 20 yrs</span>
      </span>
    </a>
  );
}
