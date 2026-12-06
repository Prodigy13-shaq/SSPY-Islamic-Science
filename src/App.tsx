import { useState } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { SpaceMap3D } from './components/SpaceMap3D';
import { QuranScienceHub } from './components/QuranScienceHub';
import { MonthlyUpdates } from './components/MonthlyUpdates';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [showArabicLabels, setShowArabicLabels] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-[#1D1D1D] text-white cosmic-glow flex flex-col">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        showArabicLabels={showArabicLabels}
        onToggleArabicLabels={() => setShowArabicLabels((prev) => !prev)}
      />

      <main className="flex-1">
        {activeTab === 'map' && <SpaceMap3D showArabicLabels={showArabicLabels} />}
        {activeTab === 'quran' && <QuranScienceHub />}
        {activeTab === 'updates' && <MonthlyUpdates />}
      </main>

      <footer className="border-t border-white/10 bg-[#1D1D1D] py-5 text-center text-xs text-neutral-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            <strong className="text-white">SSPY Islamic Science Youth</strong> · Persatuan Saintis Muslim Malaysia
          </span>
          <span className="text-[#25D162]">Sains Rahmatan lil &apos;Alameen</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
