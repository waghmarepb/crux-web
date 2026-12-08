'use client';

import { forwardRef, useCallback, useState } from 'react';

type NavLink = { readonly href: string; readonly label: string };

type SiteNavProps = {
  links: readonly NavLink[];
  onNavigate?: () => void;
};

const SiteNav = forwardRef<HTMLElement, SiteNavProps>(function SiteNav({ links, onNavigate }, ref) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = useCallback(() => {
    setMenuOpen(false);
    onNavigate?.();
  }, [onNavigate]);

  return (
    <div className="nav-shell">
      <header className={`nav${menuOpen ? ' menu-open' : ''}`} id="nav" ref={ref}>
        <a className="brand" href="#hero" onClick={handleNavClick} aria-label="CRUX home">
          <span className="lockup" aria-label="CRUX Invoice">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-icon.png" alt="" width={36} height={36} className="lockup-icon" />
            <span className="lockup-crux">Crux</span>
            <span className="lockup-pill">Invoice</span>
          </span>
        </a>

        <nav
          className={`links${menuOpen ? ' is-open' : ''}`}
          id="site-nav-links"
          aria-label="Primary"
        >
          {links.map((item) => (
            <a key={item.href} href={item.href} onClick={handleNavClick}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="right">
          <a className="nav-signin" href="#download" onClick={handleNavClick}>
            Get the app
          </a>
          <a className="btn nav-cta" href="/login" onClick={handleNavClick}>
            Sign in
          </a>
          <button
            type="button"
            className="nav-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="site-nav-links"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span className="nav-menu-icon" aria-hidden="true" />
          </button>
        </div>
      </header>
    </div>
  );
});

export default SiteNav;
