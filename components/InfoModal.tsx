import React from 'react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[100] flex items-end justify-center px-4 pb-12 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      {/* Tap to dismiss background */}
      <div className="absolute inset-0" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-slate-900 border border-white/10 rounded-[2.5rem] p-8 shadow-2xl animate-in slide-in-from-bottom-12 duration-500">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="text-xl font-black text-white tracking-tight mb-2">VoxGuard Core</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              VoxGuard is a high-fidelity diagnostic utility engineered to distinguish between organic human phonation and synthetic neural reconstructions.
            </p>
          </section>

          <section className="space-y-3">
            <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Analyzed Signals</h4>
            <div className="grid grid-cols-1 gap-2">
              <SignalItem label="Prosody" detail="Rhythmic and emotional cadence" />
              <SignalItem label="Spectral" detail="Frequency-domain aliasing artifacts" />
              <SignalItem label="Linguistic" detail="Biological articulatory timing" />
            </div>
          </section>

          <section className="pt-2">
            <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
              <p className="text-[11px] text-slate-400 leading-relaxed font-medium italic">
                Intended strictly as a forensic decision-support tool for signal verification. Not a primary source of legal proof.
              </p>
            </div>
          </section>

          <button 
            onClick={onClose}
            className="w-full h-14 bg-slate-800 text-white font-black text-sm rounded-2xl active:scale-95 transition-all"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};

const SignalItem = ({ label, detail }: { label: string; detail: string }) => (
  <div className="flex items-center space-x-3 px-1">
    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
    <div className="flex flex-col">
      <span className="text-xs font-black text-slate-200">{label}</span>
      <span className="text-[10px] text-slate-500 font-bold">{detail}</span>
    </div>
  </div>
);

export default InfoModal;