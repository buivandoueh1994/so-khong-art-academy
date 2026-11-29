import React from 'react';
import { HeroSplit } from '../components/HeroSplit';
import { ValuePillars } from '../components/ValuePillars';
import { ArtGallery } from '../components/ArtGallery';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { RoadmapSection } from '../components/RoadmapSection';
import { StatsScaleSection } from '../components/StatsScaleSection';
import { BranchesSection } from '../components/BranchesSection';
import { Testimonials } from '../components/Testimonials';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { FAQSection } from '../components/FAQSection';

export const HomePage = ({
  selectedAudience,
  selectedBranch,
  onOpenTrialModal,
  onSelectAudience,
  onSelectBranchForTrial,
  onNavigateKids,
  onNavigateAdults,
}) => {
  return (
    <>
      {/* 1. Visual-first Hero */}
      <HeroSplit
        onSelectAudience={onSelectAudience}
        onNavigateKids={onNavigateKids}
        onNavigateAdults={onNavigateAdults}
      />

      {/* 2. Quick 5-icon Trust Strip */}
      <ValuePillars />

      {/* 3. Real Student Art Gallery (Visual Joy early on!) */}
      <ArtGallery onOpenTrialModal={onOpenTrialModal} />

      {/* 4. Concise Kids vs Adults Highlights */}
      <WhyChooseUsSection
        onOpenTrialModal={onOpenTrialModal}
        onNavigateKids={onNavigateKids}
        onNavigateAdults={onNavigateAdults}
      />

      {/* 5. 3 Levels & 5-Step Roadmap */}
      <RoadmapSection onOpenTrialModal={onOpenTrialModal} />

      {/* 6. Compact Scale Numbers */}
      <StatsScaleSection />

      {/* 7. 5 Official Branches (HN & HP) + Schedule */}
      <BranchesSection onSelectBranchForTrial={onSelectBranchForTrial} />

      {/* 8. Testimonials */}
      <Testimonials />

      {/* 9. Free Trial Registration Form */}
      <LeadCaptureForm
        preselectedAudience={selectedAudience}
        preselectedBranch={selectedBranch}
        onOpenTrialModal={onOpenTrialModal}
      />

      {/* 10. FAQs */}
      <FAQSection />
    </>
  );
};
