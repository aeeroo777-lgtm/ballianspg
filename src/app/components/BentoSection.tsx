'use client';

import { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

/*
 BENTO GRID AUDIT — 4 columns, 2 rows
 Array has 5 cards: [Safety, Food, WiFi, Location, Community]
 Row 1: [col-1-2: Safety cs-2 rs-2] [col-3: Food cs-1 rs-1] [col-4: WiFi cs-1 rs-1]
 Row 2: [col-1-2: Safety (occupied)] [col-3: Location cs-1 rs-1] [col-4: Community cs-1 rs-1]
 Placed 5/5 cards ✓
*/

export default function BentoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef?.current?.querySelectorAll('.reveal-hidden');
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.15 }
    );
    items?.forEach((item) => observer?.observe(item));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-10 bg-background" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal-hidden">
          <div>
            <span className="text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-3 block">Why Choose Ballians</span>
            <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold tracking-tight leading-none text-foreground">
              EVERYTHING YOU <br className="hidden sm:block" />
              <span className="text-primary italic font-light">NEED TO FEEL</span> AT HOME.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs text-sm leading-relaxed md:text-right">
            Designed for girls who want comfort, safety, and a community that feels like family.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">

          {/* Card 1: Safety — col-span-2 row-span-2 */}
          {/* BENTO: col-1-2, row-1-2 */}
          <div className="sm:col-span-2 lg:col-span-2 lg:row-span-2 relative rounded-[2rem] overflow-hidden min-h-[360px] lg:min-h-[620px] group reveal-hidden stagger-1">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_12e203095-1772094871891.png"
              alt="Bright well-lit residential building exterior in a safe gated community with clear skies"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              priority />
            
            {/* Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/20 to-transparent" />
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-10">
              <div className="flex justify-between items-start">
                <div className="text-primary-foreground/30 text-6xl font-display font-bold italic leading-none">01</div>
                <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest">
                  Top Priority
                </span>
              </div>
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                  Your Safety,<br />Always.
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">
                  24/7 CCTV surveillance, gated entry, and a secure environment so you and your family have complete peace of mind.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-[10px] font-bold uppercase">CCTV 24/7</span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-[10px] font-bold uppercase">Gated Entry</span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-[10px] font-bold uppercase">Female Staff</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Food — col-3, row-1 */}
          {/* BENTO: col-3, row-1 */}
          <div className="sm:col-span-1 lg:col-span-1 relative rounded-[2rem] overflow-hidden min-h-[200px] lg:min-h-0 group reveal-hidden stagger-2 bg-secondary border border-border">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,72,91,0.08),transparent_70%)]" />
            <div className="relative h-full flex flex-col justify-between p-7">
              <div className="text-primary/40 text-5xl font-display font-bold italic">02</div>
              <div>
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M4.22 4.22l.7.7m14.14 14.14.7.7M1 12h1m20 0h1M4.22 19.78l.7-.7M19.08 4.92l.7-.7M9 12a3 3 0 106 0 3 3 0 00-6 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">Home-Cooked<br />Meals Daily</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  &ldquo;Food was tasty and felt like home-cooked meals.&rdquo; — Anupriya Gautam
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: WiFi — col-4, row-1 */}
          {/* BENTO: col-4, row-1 */}
          <div className="sm:col-span-1 lg:col-span-1 rounded-[2rem] overflow-hidden min-h-[200px] lg:min-h-0 bg-primary reveal-hidden stagger-3 flex flex-col justify-between p-7">
            <div className="text-white/20 text-5xl font-display font-bold italic">03</div>
            <div>
              <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2">High-Speed<br />Wi-Fi</h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Stay connected for classes, work, and everything in between.
              </p>
            </div>
          </div>

          {/* Card 4: Location — col-3, row-2 */}
          {/* BENTO: col-3, row-2 */}
          <div className="sm:col-span-1 lg:col-span-1 rounded-[2rem] overflow-hidden min-h-[200px] lg:min-h-0 bg-white border border-border reveal-hidden stagger-4 flex flex-col justify-between p-7 group hover:border-primary/30 hover:shadow-lg transition-all duration-300">
            <div className="text-primary/20 text-5xl font-display font-bold italic">04</div>
            <div>
              <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">Prime<br />Location</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                LDA Colony — near RMLNLU, easy access to public transport.
              </p>
            </div>
          </div>

          {/* Card 5: Community — col-4, row-2 */}
          {/* BENTO: col-4, row-2 */}
          <div className="sm:col-span-1 lg:col-span-1 rounded-[2rem] overflow-hidden min-h-[200px] lg:min-h-0 bg-secondary border border-border reveal-hidden stagger-5 flex flex-col justify-between p-7 group hover:border-primary/30 transition-all duration-300">
            <div className="text-primary/30 text-5xl font-display font-bold italic">05</div>
            <div>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">Like a<br />Family</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                &ldquo;Perfect PG like a family — good atmosphere, food, area.&rdquo; — Kirti Seth
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}