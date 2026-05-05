'use client';

import { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const amenities = [
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>,

  title: 'Spacious Rooms',
  desc: 'Well-ventilated, furnished rooms with ample storage space.'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>,

  title: '24/7 Security',
  desc: 'Round-the-clock CCTV surveillance and secure gated access.'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>,

  title: 'High-Speed Wi-Fi',
  desc: 'Reliable internet for studies, remote work, and streaming.'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M4.22 4.22l.7.7m14.14 14.14.7.7M1 12h1m20 0h1M4.22 19.78l.7-.7M19.08 4.92l.7-.7M9 12a3 3 0 106 0 3 3 0 00-6 0z" />
      </svg>,

  title: 'Hygienic Meals',
  desc: 'Nutritious home-cooked breakfast, lunch, and dinner.'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>,

  title: 'Power Backup',
  desc: 'Uninterrupted power supply so your routine never stops.'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>,

  title: 'Easy Commute',
  desc: 'Close to bus stops, auto-rickshaw stands, and key landmarks.'
}];


export default function AmenitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef?.current?.querySelectorAll('.reveal-hidden');
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.12 }
    );
    items?.forEach((item) => observer?.observe(item));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="amenities" className="py-20 px-4 sm:px-6 lg:px-10 bg-secondary/40" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Left: Photo */}
          <div className="lg:col-span-5 reveal-hidden">
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden aspect-[3/4] shadow-2xl shadow-primary/10 group">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_10b41dcd4-1772204106362.png"
                  alt="Bright airy well-furnished room interior with warm natural light, clean white walls and comfortable bed"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700" />
                
              </div>

              {/* Floating stat */}
              <div className="absolute -top-5 -right-4 sm:-right-8 bg-white rounded-2xl px-6 py-4 shadow-xl border border-border">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Google Rating</p>
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-bold text-foreground">4.5</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4]?.map((i) =>
                    <svg key={i} className="w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    )}
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">100+ Google Reviews</p>
              </div>

              {/* Floating tag */}
              <div className="absolute -bottom-5 -left-4 sm:-left-8 bg-primary text-primary-foreground rounded-2xl px-6 py-4 shadow-xl rotate-[-2deg]">
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Est. in</p>
                <p className="font-display text-xl font-bold">Lucknow</p>
              </div>
            </div>
          </div>

          {/* Right: Amenities list */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="reveal-hidden">
              <span className="text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-3 block">What We Offer</span>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3.2rem)] font-bold tracking-tight leading-tight text-foreground mb-4">
                Every Comfort You<br />
                <span className="text-primary italic font-light">Deserve at Home.</span>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                From cozy rooms to hygienic meals and robust security — Ballians PG is designed to make every day comfortable and stress-free.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {amenities?.map((item, i) =>
              <div
                key={item?.title}
                className={`reveal-hidden stagger-${i % 5 + 1} flex items-start gap-4 p-5 bg-white rounded-2xl border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300 group`}>
                
                  <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {item?.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">{item?.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">{item?.desc}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="reveal-hidden stagger-3 flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground rounded-full font-bold text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
                
                Book a Visit
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>);

}