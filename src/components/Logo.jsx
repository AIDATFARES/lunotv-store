'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Crescent-moon mark with a play triangle (same drawing as public/brand/lunotv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <defs>
        <mask id="lu-moon-mask">
          <rect width="64" height="64" fill="#fff" />
          <circle cx="41" cy="26" r="17" fill="#000" />
        </mask>
      </defs>
      <rect width="64" height="64" rx="14" fill="#1b2a3d" />
      <circle cx="30" cy="32" r="19" fill="#f2b632" mask="url(#lu-moon-mask)" />
      <path d="M38 36l11 6.5-11 6.5z" fill="#7fb2ff" />
    </svg>
  );
}

/** LunoTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="LunoTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Luno</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
