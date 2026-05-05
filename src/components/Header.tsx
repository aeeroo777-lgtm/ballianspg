'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'pt-3 pb-3' : 'pt-6 pb-0'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? 'max-w-3xl px-4' :'max-w-7xl px-6 lg:px-10'
          }`}
        >
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled
                ? 'bg-white/80 backdrop-blur-xl border border-border shadow-lg shadow-primary/5 rounded-full px-6 py-3'
                : 'bg-transparent px-0 py-4'
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <AppLogo
                size={36}
                className="shrink-0"
              />
              <span className="font-display font-bold text-lg text-foreground tracking-tight leading-none hidden sm:block">
                Ballians<span className="text-primary">PG</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks?.map((link) => (
                <Link
                  key={link?.label}
                  href={link?.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {link?.label}
                </Link>
              ))}
            </div>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="tel:05223575968"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-200 shadow-md shadow-primary/20"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                Call Now
              </a>
              <button
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-border bg-white/70 backdrop-blur text-foreground"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-xl flex flex-col">
          <div className="flex items-center justify-between px-6 py-5 border-b border-border">
            <Link href="/" className="flex items-center gap-2.5" onClick={handleNavClick}>
              <AppLogo size={36} />
              <span className="font-display font-bold text-lg text-foreground">
                Ballians<span className="text-primary">PG</span>
              </span>
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-foreground"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-8 px-6">
            {navLinks?.map((link) => (
              <Link
                key={link?.label}
                href={link?.href}
                onClick={handleNavClick}
                className="text-2xl font-display font-semibold text-foreground hover:text-primary transition-colors"
              >
                {link?.label}
              </Link>
            ))}
            <a
              href="tel:05223575968"
              onClick={handleNavClick}
              className="mt-4 px-8 py-4 bg-primary text-primary-foreground rounded-full text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary/20"
            >
              Call Now: 0522 357 5968
            </a>
          </div>
        </div>
      )}
    </>
  );
}