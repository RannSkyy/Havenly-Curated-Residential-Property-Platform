'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  PillarCategory,
  RESIDENCES,
  Residence,
  SettingPreference,
  SortOption,
} from '@/lib/havenly';
import SmoothScrollProvider, {
  useSmoothScroll,
} from './SmoothScrollProvider';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import WhyHavenlySection from './WhyHavenlySection';
import ResidencesSection from './ResidencesSection';
import NeighborhoodsSection from './NeighborhoodsSection';
import LifestyleMatcherSection from './LifestyleMatcherSection';
import ContactSection, { ContactPrefillPayload } from './ContactSection';
import Footer from './Footer';
import BackToTop from './BackToTop';
import ResidenceModal from './ResidenceModal';

const STORAGE_KEY = 'havenly-saved-homes';
const SAVED_CHANGE_EVENT = 'havenly-saved-change';
const DEFAULT_SAVED_IDS: string[] = ['villa-solare'];

let cachedRaw: string | null = null;
let cachedParsed: string[] = DEFAULT_SAVED_IDS;

function getSavedSnapshot(): string[] {
  if (typeof window === 'undefined') return DEFAULT_SAVED_IDS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return DEFAULT_SAVED_IDS;
    if (raw === cachedRaw) return cachedParsed;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      cachedRaw = raw;
      cachedParsed = parsed.filter(
        (item): item is string => typeof item === 'string'
      );
      return cachedParsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_SAVED_IDS;
}

function getSavedServerSnapshot(): string[] {
  return DEFAULT_SAVED_IDS;
}

function subscribeSaved(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(SAVED_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(SAVED_CHANGE_EVENT, handler);
  };
}

function HavenlyContent() {
  const { scrollTo } = useSmoothScroll();

  const [activeCategory, setActiveCategory] = useState<PillarCategory | 'all'>(
    'all'
  );
  const [activeRegion, setActiveRegion] = useState<SettingPreference | 'all'>(
    'all'
  );
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlySaved, setOnlySaved] = useState(false);
  const savedIds = useSyncExternalStore(
    subscribeSaved,
    getSavedSnapshot,
    getSavedServerSnapshot
  );
  const [modalResidence, setModalResidence] = useState<Residence | null>(null);

  const [prefillPayload, setPrefillPayload] = useState<ContactPrefillPayload>({
    trigger: 0,
    inquiryType: 'Private Property Viewing',
    residenceInterest: '',
    message: '',
  });

  const toggleSave = (id: string) => {
    const next = savedIds.includes(id)
      ? savedIds.filter((item) => item !== id)
      : [...savedIds, id];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(SAVED_CHANGE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSelectPillar = (category: PillarCategory) => {
    setOnlySaved(false);
    setActiveRegion('all');
    setActiveCategory(category);
    scrollTo('#residences', -72);
  };

  const handleBrowseRegion = (region: SettingPreference) => {
    setOnlySaved(false);
    setActiveCategory('all');
    setActiveRegion(region);
    scrollTo('#residences', -72);
  };

  const handleRequestViewing = (residence: Residence) => {
    setModalResidence(null);
    setPrefillPayload((prev) => ({
      trigger: prev.trigger + 1,
      inquiryType: 'Private Property Viewing',
      residenceInterest: residence.title,
      message: `I would like to arrange a private viewing for ${residence.title} in ${residence.location}.`,
    }));
    setTimeout(() => {
      scrollTo('#contact', -72);
    }, 120);
  };

  const handleSendLifestyleBrief = (briefSummary: string) => {
    setPrefillPayload((prev) => ({
      trigger: prev.trigger + 1,
      inquiryType: 'Lifestyle Home Search',
      residenceInterest: '',
      message: briefSummary,
    }));
    scrollTo('#contact', -72);
  };

  const handleScheduleTour = () => {
    setPrefillPayload((prev) => ({
      trigger: prev.trigger + 1,
      inquiryType: 'Private Property Viewing',
      residenceInterest: prev.residenceInterest,
      message: prev.message,
    }));
    scrollTo('#contact', -72);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4F2] text-[#1A1A18]">
      <Navbar onScheduleTour={handleScheduleTour} />

      <main className="flex-1">
        <HeroSection
          onExploreHomes={() => scrollTo('#residences', -72)}
          onJumpToWhy={() => scrollTo('#why-havenly', -72)}
        />

        <WhyHavenlySection onSelectCategory={handleSelectPillar} />

        <ResidencesSection
          residences={RESIDENCES}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeRegion={activeRegion}
          onRegionChange={setActiveRegion}
          sortBy={sortBy}
          onSortChange={setSortBy}
          savedIds={savedIds}
          onlySaved={onlySaved}
          onToggleOnlySaved={() => setOnlySaved((prev) => !prev)}
          onToggleSave={toggleSave}
          onOpenResidence={setModalResidence}
        />

        <NeighborhoodsSection onBrowseRegion={handleBrowseRegion} />

        <LifestyleMatcherSection
          onOpenResidence={setModalResidence}
          onSendBrief={handleSendLifestyleBrief}
        />

        <ContactSection
          key={prefillPayload.trigger}
          prefillPayload={prefillPayload}
        />
      </main>

      <Footer />
      <BackToTop />

      <ResidenceModal
        residence={modalResidence}
        isSaved={
          modalResidence ? savedIds.includes(modalResidence.id) : false
        }
        onClose={() => setModalResidence(null)}
        onToggleSave={toggleSave}
        onRequestViewing={handleRequestViewing}
      />
    </div>
  );
}

export default function HavenlyApp() {
  return (
    <SmoothScrollProvider>
      <HavenlyContent />
    </SmoothScrollProvider>
  );
}
