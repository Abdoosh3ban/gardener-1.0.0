import { CallToAction } from '../../components/home/CallToAction';
import { FeaturesSection } from '../../components/home/FeaturesSection';
import { HeroSection } from '../../components/home/HeroSection';
import { ServicesSection } from '../../components/home/ServicesSection';
import { StatisticsSection } from '../../components/home/StatisticsSection';
import { TestimonialsSection } from '../../components/home/TestimonialsSection';

export function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <StatisticsSection />
      <TestimonialsSection />
      <CallToAction />
    </>
  );
}
