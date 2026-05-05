import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <AppLogo size={32} />
            <span className="font-display font-bold text-base text-foreground tracking-tight">
              Ballians<span className="text-primary">PG</span>
            </span>
          </Link>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { label: 'Why Us', href: '#why-us' },
              { label: 'Amenities', href: '#amenities' },
              { label: 'Reviews', href: '#reviews' },
              { label: 'Contact', href: '#contact' },
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
            ]?.map((link) => (
              <Link
                key={link?.label}
                href={link?.href}
                className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link?.label}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[13px] font-medium text-muted-foreground text-center sm:text-right shrink-0">
            © 2026 BalliansPG
          </p>
        </div>
      </div>
    </footer>
  );
}