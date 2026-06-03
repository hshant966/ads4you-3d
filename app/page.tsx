import Hero from '@/components/hero/Hero';
import ServicesSection from '@/components/services/ServicesSection';
import TreasureChestSection from '@/components/projects/TreasureChest';
import ContactSection from '@/components/contact/ContactSection';

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <TreasureChestSection />
      <ContactSection />
    </main>
  );
}
