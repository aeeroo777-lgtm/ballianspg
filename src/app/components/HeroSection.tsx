'use client';

import { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    };
    const handleMouseLeave = () => {
      btn.style.transform = 'translate(0,0)';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.23,1,0.32,1)';
    };
    const handleMouseEnter = () => {
      btn.style.transition = 'transform 0.2s cubic-bezier(0.23,1,0.32,1)';
    };

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);
    btn.addEventListener('mouseenter', handleMouseEnter);
    return () => {
      btn.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
      btn.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden bg-background">
      
      {/* Atmospheric bg blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(201,72,91,0.07)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(244,160,176,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

        {/* Left: Text */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 self-start px-5 py-2 rounded-full bg-secondary border border-border">
            <span className="flex gap-0.5">
              {[1, 2, 3, 4].map((i) =>
              <svg key={i} className="w-3.5 h-3.5 text-primary fill-current" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
              <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">4.5/5 on Google · 100+ Reviews</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-foreground">
            Your Home<br />
            <span className="text-primary italic font-light">Away From</span><br />
            Home.
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
            Ballians Girls P.G — Lucknow&apos;s most trusted accommodation for students and working women. Safe, warm, and just like family.
          </p>

          {/* Location pill */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <svg className="w-4 h-4 text-primary shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span className="font-medium">LDA Colony, Sector D1, Lucknow, UP 226012</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 items-center mt-2">
            <a
              href="#contact"
              ref={btnRef}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary/90 transition-colors"
              style={{ transition: 'transform 0.2s cubic-bezier(0.23,1,0.32,1), background-color 0.2s' }}>
              
              Enquire Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="tel:05223575968"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-border text-foreground rounded-full font-bold text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-all duration-200">
              
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              0522 357 5968
            </a>
          </div>

          {/* Quick stats row */}
          <div className="flex flex-wrap gap-6 mt-4 pt-6 border-t border-border">
            {[
            { value: '24/7', label: 'Security & CCTV' },
            { value: 'Wi-Fi', label: 'High-Speed Internet' },
            { value: 'Home', label: 'Cooked Meals' }].
            map((stat) =>
            <div key={stat.label} className="flex flex-col">
                <span className="text-xl font-display font-bold text-primary">{stat.value}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">{stat.label}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Image panel */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl shadow-primary/10 group">
            <AppImage
              src="https://images.unsplash.com/photo-1722942429905-58847c14efc1"
              alt="Bright, airy, well-lit cozy bedroom interior with warm natural lighting and soft furnishings"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              priority />
            
            {/* Subtle scrim for text overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
          </div>

          {/* Floating card: Open hours */}
          <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white rounded-2xl px-5 py-4 shadow-xl border border-border float-anim">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Open Today</p>
                <p className="text-sm font-bold text-foreground">8:00 AM – 8:00 PM</p>
              </div>
            </div>
          </div>

          {/* Floating card: Girls only */}
          <div className="absolute -top-4 -right-4 sm:-right-6 bg-primary text-primary-foreground rounded-2xl px-5 py-4 shadow-xl rotate-2">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Exclusively</p>
            <p className="text-base font-display font-bold">Girls Only</p>
          </div>
        </div>
      </div>
    </section>);

}