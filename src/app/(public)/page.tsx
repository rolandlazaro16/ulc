import { ContactSection, CtaSection } from "@/components/landing/contact-cta";
import { FeaturedBooksSection } from "@/components/landing/featured-books";
import { HeroSection } from "@/components/landing/hero";
import { MissionVisionSection } from "@/components/landing/mission-vision";
import {
  StatsSection,
  TestimonialsSection,
} from "@/components/landing/stats-testimonials";
import { BRAND } from "@/lib/brand";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionVisionSection />
      <section id="schedule" className="sr-only">
        {BRAND.readingSchedule.day}
      </section>
      <StatsSection />
      <FeaturedBooksSection />
      <TestimonialsSection />
      <ContactSection />
      <CtaSection />
    </>
  );
}
