
import React from 'react';

const MlApproach: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="p-6 bg-slate-900/50 rounded-3xl border border-white/5">
        <h3 className="text-xl font-black text-blue-400 mb-4">Acoustic Forensics</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          While humans speak using lung pressure and vocal cord vibration, AI models reconstruct sound using mathematical approximations.
        </p>
        
        <div className="space-y-4">
          <FeatureBlock 
            title="Frequency Markers" 
            desc="AI often leaves 'aliasing' artifacts at high frequencies (>16kHz) which are invisible to ears but clear in spectral flux analysis."
          />
          <FeatureBlock 
            title="Emotional Jitter" 
            desc="Biological voices have micro-variations in pitch (jitter) and volume (shimmer) that neural vocoders struggle to simulate perfectly."
          />
        </div>
      </div>

      <div className="p-6 bg-slate-950/80 rounded-3xl border border-white/5">
        <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4">Training Sets</h4>
        <div className="flex flex-wrap gap-2">
          <Badge label="ASVspoof 2021" />
          <Badge label="WaveNet" />
          <Badge label="HiFi-GAN" />
          <Badge label="ElevenLabs" />
        </div>
      </div>
    </div>
  );
};

const FeatureBlock = ({ title, desc }: { title: string; desc: string }) => (
  <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/5">
    <h4 className="text-xs font-black text-white mb-1 uppercase tracking-wide">{title}</h4>
    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

const Badge = ({ label }: { label: string }) => (
  <span className="px-3 py-1 bg-slate-800 text-slate-400 text-[10px] font-black rounded-full border border-white/5">
    {label}
  </span>
);

export default MlApproach;
