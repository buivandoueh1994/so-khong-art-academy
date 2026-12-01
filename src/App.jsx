import React, { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { KidsPage } from './pages/KidsPage';
import { AdultsPage } from './pages/AdultsPage';
import { Footer } from './components/Footer';
import { TrialModal } from './components/TrialModal';
import { ChatWidget } from './components/ChatWidget';
import { DEFAULT_BRANCH_ID } from './data/studioData';
import { trackMetaPageView, trackMetaViewContent } from './services/metaPixelService';

export function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'kids' | 'adults'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAudience, setSelectedAudience] = useState('kids');
  const [selectedBranch, setSelectedBranch] = useState(DEFAULT_BRANCH_ID);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/kids') {
        setCurrentView('kids');
      } else if (hash === '#/adults') {
        setCurrentView('adults');
      } else {
        setCurrentView('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'kids') {
      window.location.hash = '#/kids';
      trackMetaPageView();
      trackMetaViewContent({ content_name: 'Lớp Vẽ Trẻ Em (4–15 tuổi)', content_category: 'kids' });
    } else if (view === 'adults') {
      window.location.hash = '#/adults';
      trackMetaPageView();
      trackMetaViewContent({ content_name: 'Lớp Vẽ Mọi Lứa Tuổi (16+) & Online', content_category: 'adults' });
    } else {
      window.location.hash = '#/';
      trackMetaPageView();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTrialModal = (audience = 'kids', branchId = null) => {
    if (audience) setSelectedAudience(audience);
    if (branchId) setSelectedBranch(branchId);
    setIsModalOpen(true);
  };

  const handleSelectAudienceFromHero = (audience) => {
    setSelectedAudience(audience);
    const formElement = document.getElementById('dang-ky');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setIsModalOpen(true);
    }
  };

  const handleSelectBranchForTrial = (branchId) => {
    setSelectedBranch(branchId);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-charcoal-900 font-sans selection:bg-brand-300">
      <AnnouncementBar onOpenTrialModal={() => handleOpenTrialModal(selectedAudience)} />

      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenTrialModal={() => handleOpenTrialModal(selectedAudience)}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            selectedAudience={selectedAudience}
            selectedBranch={selectedBranch}
            onOpenTrialModal={() => handleOpenTrialModal(selectedAudience)}
            onSelectAudience={handleSelectAudienceFromHero}
            onSelectBranchForTrial={handleSelectBranchForTrial}
            onNavigateKids={() => handleNavigate('kids')}
            onNavigateAdults={() => handleNavigate('adults')}
          />
        )}

        {currentView === 'kids' && (
          <KidsPage
            onOpenTrialModal={() => handleOpenTrialModal('kids')}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {currentView === 'adults' && (
          <AdultsPage
            onOpenTrialModal={() => handleOpenTrialModal('adults')}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}
      </main>

      <Footer onOpenTrialModal={() => handleOpenTrialModal(selectedAudience)} />

      <ChatWidget onOpenTrialModal={() => handleOpenTrialModal(selectedAudience)} />

      <TrialModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultAudience={selectedAudience}
        defaultBranch={selectedBranch}
      />
    </div>
  );
}

export default App;
