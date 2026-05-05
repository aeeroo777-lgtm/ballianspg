'use client';

import { useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: 'The food was tasty and felt like home-cooked meals. I never felt like I was away from family.',
    name: 'Anupriya Gautam',
    role: 'Student, Lucknow',
    rating: 5,
    initial: 'A',
  },
  {
    quote: 'A perfect PG like a family. Good atmosphere, good food, good area. I would highly recommend Ballians to every girl looking for PG in Lucknow.',
    name: 'Kirti Seth',
    role: 'Working Professional',
    rating: 5,
    initial: 'K',
  },
  {
    quote: 'The security and cleanliness here are top-notch. I feel completely safe living here and my parents are relieved too.',
    name: 'Priya Sharma',
    role: 'Law Student, RMLNLU',
    rating: 5,
    initial: 'P',
  },
  {
    quote: 'The location is very convenient — close to my office and easy to commute. The staff is very cooperative and helpful.',
    name: 'Neha Agarwal',
    role: 'Software Engineer',
    rating: 5,
    initial: 'N',
  },
  {
    quote: 'Best decision I made coming to Lucknow was choosing Ballians. It truly feels like a second home. The rooms are clean and spacious.',
    name: 'Divya Mishra',
    role: 'MBA Student',
    rating: 5,
    initial: 'D',
  },
];

export default function TestimonialsSection() {
  const swiperRef = useRef<HTMLDivElement>(null);
  const swiperInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    // Dynamically import Swiper to avoid SSR issues
    const loadSwiper = async () => {
      const { default: Swiper } = await import('swiper');
      const { Pagination, Autoplay } = await import('swiper/modules');

      if (swiperRef.current && !swiperInstanceRef.current) {
        const instance = new Swiper(swiperRef.current, {
          modules: [Pagination, Autoplay],
          slidesPerView: 1,
          spaceBetween: 16,
          centeredSlides: true,
          loop: true,
          speed: 600,
          grabCursor: true,
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
          },
          autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
          breakpoints: {
            480: { slidesPerView: 1.2, spaceBetween: 16 },
            640: { slidesPerView: 1.5, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 2.5, spaceBetween: 28 },
            1280: { slidesPerView: 3, spaceBetween: 32 },
          },
        });
        swiperInstanceRef.current = instance;
      }
    };

    loadSwiper();

    return () => {
      if (swiperInstanceRef.current) {
        const instance = swiperInstanceRef.current as { destroy?: (a: boolean, b: boolean) => void };
        instance.destroy?.(true, true);
        swiperInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-10 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-3 block">Real Stories</span>
          <h2 className="font-display text-[clamp(1.8rem,4vw,3.2rem)] font-bold tracking-tight text-foreground mb-4">
            What Our Residents Say
          </h2>
          <div className="flex justify-center items-center gap-3">
            <div className="w-10 h-[1px] bg-border" />
            <div className="flex items-center gap-2">
              {[1,2,3,4,5].map((i) => (
                <svg key={i} className="w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest ml-1">4.5/5 on Google</span>
            </div>
            <div className="w-10 h-[1px] bg-border" />
          </div>
        </div>

        {/* Swiper */}
        <div ref={swiperRef} className="swiper testimonial-swiper">
          <div className="swiper-wrapper">
            {testimonials.map((t) => (
              <div key={t.name} className="swiper-slide">
                <div className="bg-white border border-border rounded-[1.5rem] p-7 sm:p-8 flex flex-col min-h-[280px] sm:min-h-[320px] hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>

                  {/* Quote mark */}
                  <svg className="w-8 h-8 text-primary/20 mb-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>

                  <p className="text-foreground/80 text-sm leading-relaxed flex-1 mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-sm shrink-0">
                      {t.initial}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{t.name}</p>
                      <p className="text-[11px] text-muted-foreground">{t.role}</p>
                    </div>
                    <div className="ml-auto">
                      <svg className="w-5 h-5 text-primary/30" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="swiper-pagination mt-8" />
        </div>

        {/* Nav buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            className="swiper-prev-btn w-12 h-12 rounded-full border border-border bg-white flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
            onClick={() => {
              const s = swiperInstanceRef.current as { slidePrev?: () => void } | null;
              s?.slidePrev?.();
            }}
            aria-label="Previous testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className="swiper-next-btn w-12 h-12 rounded-full border border-primary bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-all duration-200"
            onClick={() => {
              const s = swiperInstanceRef.current as { slideNext?: () => void } | null;
              s?.slideNext?.();
            }}
            aria-label="Next testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}