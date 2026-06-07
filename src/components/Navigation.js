'use client';

import { useState } from 'react';

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#stack', label: 'Stack' },
    { href: '#projects', label: 'Projects' },
    { href: '#credentials', label: 'Credentials' },
    { href: '#contact', label: 'Contact' },
  ];

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className="nav" id="nav">
        <div className="nav__inner">
          <a href="#" className="nav__logo" data-hover onClick={(e) => go(e, '#hero')}>
            Rishi Padala
          </a>
          <div className="nav__links">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav__link" data-nav-link data-hover onClick={(e) => go(e, l.href)}>
                {l.label}
              </a>
            ))}
          </div>
          <button className={`nav__hamburger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
            <span /><span />
          </button>
        </div>
      </nav>

      <div className={`mob-menu ${open ? 'open' : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} data-hover onClick={(e) => go(e, l.href)}>{l.label}</a>
        ))}
      </div>
    </>
  );
}
