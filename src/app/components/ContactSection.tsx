'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI-only mock submit
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '', message: '' });
    }, 3500);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-10 bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left: Info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-3 block">Get In Touch</span>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3.2rem)] font-bold tracking-tight leading-tight text-foreground mb-4">
                Come Visit Us<br />
                <span className="text-primary italic font-light">Anytime.</span>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Have questions about availability, pricing, or facilities? Reach out — we&apos;re happy to help you find your home away from home.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {/* Address */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-border">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-primary shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Address</p>
                  <p className="text-sm text-foreground font-medium leading-relaxed">
                    Sector D1 Rd, Sector D1, LDA Colony,<br />Lucknow, Uttar Pradesh 226012
                  </p>
                </div>
              </div>

              {/* Phone */}
              <a
                href="tel:05223575968"
                className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-border hover:border-primary/30 hover:shadow-md transition-all duration-200 group"
              >
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Phone</p>
                  <p className="text-sm text-foreground font-bold">0522 357 5968</p>
                </div>
              </a>

              {/* Hours */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-border">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-primary shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                    <path strokeLinecap="round" d="M12 6v6l4 2"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Office Hours</p>
                  <p className="text-sm text-foreground font-medium">Mon – Sun: 8:00 AM – 8:00 PM</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[11px] font-semibold text-green-600">Open Now</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps embed placeholder */}
            <div className="rounded-2xl overflow-hidden border border-border h-48 bg-muted relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.1!2d80.9!3d26.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDQ4JzAwLjAiTiA4MMKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ballians PG Location Map"
                className="w-full h-full"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-secondary/80 backdrop-blur-sm">
                <a
                  href="https://maps.google.com/?q=Sector+D1+Rd,+Sector+D1,+LDA+Colony,+Lucknow,+Uttar+Pradesh+226012"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-primary/90 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right: Enquiry form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[2rem] border border-border p-8 sm:p-10 shadow-xl shadow-primary/5">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Send an Enquiry</h3>
              <p className="text-muted-foreground text-sm mb-8">We&apos;ll get back to you within a few hours.</p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <h4 className="font-display text-xl font-bold text-foreground">Enquiry Sent!</h4>
                  <p className="text-muted-foreground text-sm text-center max-w-xs">
                    Thank you for reaching out. We&apos;ll contact you shortly to discuss availability.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Priya Sharma"
                        className="px-5 py-3.5 bg-input rounded-xl border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm text-foreground placeholder:text-muted-foreground transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="px-5 py-3.5 bg-input rounded-xl border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm text-foreground placeholder:text-muted-foreground transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">I am a</label>
                    <div className="flex flex-wrap gap-3">
                      {['Student', 'Working Professional', 'Other'].map((opt) => (
                        <label key={opt} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="type" value={opt} className="accent-primary w-4 h-4" />
                          <span className="text-sm text-foreground font-medium">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Message</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="I'm looking for a room from next month..."
                      className="px-5 py-3.5 bg-input rounded-xl border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm text-foreground placeholder:text-muted-foreground transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-primary-foreground rounded-full font-bold text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors mt-2"
                  >
                    Send Enquiry →
                  </button>

                  <p className="text-center text-[11px] text-muted-foreground">
                    Or call us directly at{' '}
                    <a href="tel:05223575968" className="text-primary font-bold hover:underline">0522 357 5968</a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}