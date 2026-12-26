import { useEffect, useState } from 'react';
import { BrandStorySection } from './components/BrandStorySection';
import { EngineeringSection } from './components/EngineeringSection';
import { FinalSection } from './components/FinalSection';
import { GallerySection } from './components/GallerySection';
import { HeroVideoSection } from './components/HeroVideoSection';
import { MachineSection } from './components/MachineSection';
import { Navbar } from './components/Navbar';
import { PerformanceSection } from './components/PerformanceSection';
import { ReservationModal } from './components/ReservationModal';
import { SpecDrawer } from './components/SpecDrawer';

const TRACKED_SECTIONS = [
  'hero',
  'machine',
  'engineering',
  'performance',
  'gallery',
  'story',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [reserveOpen, setReserveOpen] = useState<boolean>(false);
  const [specDrawerOpen, setSpecDrawerOpen] = useState<boolean>(false);

  // Scroll-spy for active navigation underline
  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToMachine = () => {
    const target = document.getElementById('machine');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060709] text-[#f4f6fa]">
      <Navbar
        activeSection={activeSection}
        onReserveClick={() => setReserveOpen(true)}
      />

      <main>
        <HeroVideoSection onExploreClick={scrollToMachine} />
        <MachineSection />
        <EngineeringSection />
        <PerformanceSection />
        <GallerySection />
        <BrandStorySection />
        <FinalSection
          onExploreMoreClick={() => setSpecDrawerOpen(true)}
          onReserveClick={() => setReserveOpen(true)}
        />
      </main>

      <SpecDrawer
        open={specDrawerOpen}
        onClose={() => setSpecDrawerOpen(false)}
        onReserveClick={() => setReserveOpen(true)}
      />

      <ReservationModal
        open={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />
    </div>
  );
}
