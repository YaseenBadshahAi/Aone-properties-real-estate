import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WordRevealIntro } from './components/WordRevealIntro';
import { PartnerMarquee } from './components/PartnerMarquee';
import { PropertyListingsSection } from './components/PropertyListingsSection';
import { SignatureEstates } from './components/SignatureEstates';
import { StatsSection } from './components/StatsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { CtaFooter } from './components/CtaFooter';
import { EstateDetailModal } from './components/EstateDetailModal';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { InquiryModal } from './components/InquiryModal';
import { ThemeToggle } from './components/ThemeToggle';
import type { EstateItem } from './data/estates';
import type { PropertyListing } from './data/properties';

const THEME_STORAGE_KEY = 'aether-lane-theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'day') return false;
      if (saved === 'night') return true;
    } catch {
      // Ignore storage access errors
    }
    return true;
  });

  const [selectedEstate, setSelectedEstate] = useState<EstateItem | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryEstateName, setInquiryEstateName] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'night' : 'day');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  const openInquiry = (estateName?: string) => {
    setInquiryEstateName(estateName);
    setInquiryOpen(true);
  };

  const handleRequestViewingFromDossier = (estateName: string) => {
    setSelectedEstate(null);
    openInquiry(estateName);
  };

  const handleBookVisitFromProperty = (propertyTitle: string) => {
    setSelectedProperty(null);
    openInquiry(propertyTitle);
  };

  return (
    <div className="min-h-screen bg-[#f6f6fa] text-[#141422] dark:bg-black dark:text-white transition-colors duration-300">
      <Navbar onOpenInquiry={() => openInquiry()} />

      <main>
        <HeroSection isDark={isDark} />
        <WordRevealIntro onOpenInquiry={() => openInquiry()} />
        <PartnerMarquee />
        <PropertyListingsSection onSelectProperty={setSelectedProperty} />
        <StatsSection />
        <SignatureEstates onSelectEstate={setSelectedEstate} />
        <ReviewsSection />
        <CtaFooter isDark={isDark} onOpenInquiry={() => openInquiry()} />
      </main>

      <ThemeToggle isDark={isDark} onSetTheme={setIsDark} />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onBookVisit={handleBookVisitFromProperty}
      />

      <EstateDetailModal
        estate={selectedEstate}
        onClose={() => setSelectedEstate(null)}
        onRequestViewing={handleRequestViewingFromDossier}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialEstate={inquiryEstateName}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
