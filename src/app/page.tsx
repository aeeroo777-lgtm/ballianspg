import HeroSection from './components/HeroSection';
import BentoSection from './components/BentoSection';
import AmenitiesSection from './components/AmenitiesSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <div className="grain-overlay" />
      <Header />
      <HeroSection />
      <BentoSection />
      <AmenitiesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}