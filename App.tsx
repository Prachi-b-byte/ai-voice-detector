
import React, { useState } from 'react';
import VoiceDetector from './components/VoiceDetector';
import InfoModal from './components/InfoModal';
import MlApproach from './components/MlApproach';
import ArchitectureViewer from './components/ArchitectureViewer';
import ApiDocs from './components/ApiDocs';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('main');
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case 'main':
      case 'demo':
        return <VoiceDetector />;
      case 'ml-approach':
        return <MlApproach />;
      case 'architecture':
        return <ArchitectureViewer />;
      case 'api':
        return <ApiDocs />;
      default:
        return <VoiceDetector />;
    }
  };

  return (
    /* Outer container centering the mobile viewport */
    <div className="w-full h-full flex justify-center bg-black overflow-hidden">
      
      {/* Width-Locked Portrait Viewport (Mobile Frame) */}
      <div className="relative w-full max-w-[420px] h-full flex flex-col bg-[#0b0f1a] text-slate-100 shadow-[0_0_80px_rgba(0,0,0,0.8)]">
        
        {/* Info Modal Overlay */}
        <InfoModal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />

        {/* Mobile Header / Status Bar Region */}
        <header className="shrink-0 pt-12 pb-4 px-6 bg-gradient-to-b from-slate-900/40 to-transparent z-10">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <h1 
                className="text-2xl font-black tracking-tight text-white leading-tight cursor-pointer"
                onClick={() => setCurrentView('main')}
              >
                VoxGuard
              </h1>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Secure Protocol v3</span>
              </div>
            </div>
            <button 
              onClick={() => setIsInfoOpen(true)}
              className="w-10 h-10 rounded-2xl bg-slate-800/40 flex items-center justify-center border border-white/5 active:scale-90 transition-transform"
            >
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        </header>

        {/* Scrollable Portrait Content Section */}
        {/* Padding-bottom adjusted to pb-10 to remove reserved layout space from the deleted bottom nav */}
        <main className="flex-grow overflow-y-auto overflow-x-hidden px-6 pb-10 pt-2 scroll-smooth">
          {renderContent()}
        </main>

        {/* Mobile Indicator Bar */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/10 rounded-full z-[100] pointer-events-none"></div>
      </div>
    </div>
  );
};

export default App;
