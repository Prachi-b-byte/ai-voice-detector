import React from 'react';

const MobileInfo: React.FC = () => {
  return (
    <div className="flex flex-col space-y-10 pt-4 pb-20 animate-in fade-in duration-700">
      
      <section className="space-y-4">
        <div className="p-8 bg-gradient-to-br from-indigo-900/40 to-slate-950 rounded-[2.5rem] border border-white/10 shadow-2xl">
          <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-5">
             <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight mb-2">Security Hub</h3>
          <p className="text-slate-400 text-sm leading-relaxed font-medium">
            VoxGuard analyzes voice frequencies for "mathematical perfection" — artifacts invisible to humans but detectable through spectral flux modeling.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] px-4">Performance</h4>
        <div className="bg-slate-950/40 rounded-[2rem] p-8 border border-white/5 space-y-6 backdrop-blur-md">
          <Stat label="Avg Response" value="142ms" color="text-blue-400" />
          <div className="h-px w-full bg-white/5"></div>
          <Stat label="Core Logic" value="v3.1.2-PR" color="text-purple-400" />
          <div className="h-px w-full bg-white/5"></div>
          <Stat label="Language Sync" value="Global 5.0" color="text-indigo-400" />
        </div>
      </section>

      <section className="space-y-4">
        <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] px-4">Guides</h4>
        <div className="flex flex-col space-y-3">
          <GuideCard title="AI Artifacts" icon="M13 10V3L4 14h7v7l9-11h-7z" />
          <GuideCard title="Phonetic Jitter" icon="M13 5l7 7-7 7M5 5l7 7-7 7" />
          <GuideCard title="Signal Noise" icon="M8 17a5 5 0 010-10 5 5 0 0110 0 5 5 0 010 10z" />
        </div>
      </section>
    </div>
  );
};

const GuideCard = ({ title, icon }: { title: string; icon: string }) => (
  <div className="p-6 bg-slate-900/40 rounded-[1.5rem] border border-white/5 flex items-center justify-between active:scale-[0.98] transition-all">
    <div className="flex items-center space-x-4">
      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} /></svg>
      </div>
      <span className="text-sm font-black text-slate-200">{title}</span>
    </div>
    <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
  </div>
);

const Stat = ({ label, value, color }: { label: string; value: string; color: string }) => (
  <div className="flex justify-between items-center">
    <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{label}</span>
    <span className={`text-sm font-black ${color}`}>{value}</span>
  </div>
);

export default MobileInfo;