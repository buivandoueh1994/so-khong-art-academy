import React from 'react';
import { HeroSplit } from '../components/HeroSplit';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { StatsScaleSection } from '../components/StatsScaleSection';
import { ValuePillars } from '../components/ValuePillars';
import { RoadmapSection } from '../components/RoadmapSection';
import { ArtGallery } from '../components/ArtGallery';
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
      <HeroSplit
        onSelectAudience={onSelectAudience}
        onNavigateKids={onNavigateKids}
        onNavigateAdults={onNavigateAdults}
      />

      <WhyChooseUsSection
        onOpenTrialModal={onOpenTrialModal}
        onNavigateKids={onNavigateKids}
        onNavigateAdults={onNavigateAdults}
      />

      <StatsScaleSection />

      <ValuePillars />

      <RoadmapSection onOpenTrialModal={onOpenTrialModal} />

      <ArtGallery onOpenTrialModal={onOpenTrialModal} />

      <BranchesSection onSelectBranchForTrial={onSelectBranchForTrial} />

      <Testimonials />

      <LeadCaptureForm
        preselectedAudience={selectedAudience}
        preselectedBranch={selectedBranch}
        onOpenTrialModal={onOpenTrialModal}
      />

      <FAQSection />
    </>
  );
};
