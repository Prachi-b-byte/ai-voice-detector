
import React from 'react';

const ArchitectureViewer: React.FC = () => {
  return (
    <div className="flex flex-col space-y-10 pt-4 pb-20 animate-in fade-in duration-700">
      <div className="space-y-3 px-2">
        <h2 className="text-2xl font-black text-white tracking-tight">System Core</h2>
        <p className="text-slate-500 text-sm font-medium leading-relaxed">
          Production-grade forensic pipeline designed for sub-200ms verification.
        </p>
      </div>

      <div className="flex flex-col space-y-4">
        <div className="bg-slate-900/40 p-6 rounded-[2rem] border-l-4 border-blue-500 backdrop-blur-sm">
          <h3 className="text-lg font-black mb-4 flex items-center text-white">
            <span className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mr-3 text-xs font-bold">01</span>
            Edge Gateway
          </h3>
          <ul className="space-y-4 text-slate-400 text-xs font-bold uppercase tracking-wider">
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></div>
              <span>Nginx Rate Limiting</span>
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></div>
              <span>Header-based Auth</span>
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></div>
              <span>Payload Validation</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900/40 p-6 rounded-[2rem] border-l-4 border-purple-500 backdrop-blur-sm">
          <h3 className="text-lg font-black mb-4 flex items-center text-white">
            <span className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mr-3 text-xs font-bold">02</span>
            Inference Engine
          </h3>
          <ul className="space-y-4 text-slate-400 text-xs font-bold uppercase tracking-wider">
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3"></div>
              <span>FastAPI Async Workers</span>
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3"></div>
              <span>Librosa Forensics</span>
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3"></div>
              <span>ONNX Quantized Models</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-950/80 p-6 rounded-[2.5rem] border border-white/5">
        <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.3em] mb-6 px-2">Data Flow</h3>
        <div className="mono text-[10px] leading-relaxed text-blue-400 bg-black/40 p-5 rounded-2xl border border-white/5 overflow-x-auto">
{`CLIENT -> BASE64 MP3
   |
   V
FASTAPI GATEWAY
   |
   +--> AUTH CHECK
   |
   +--> SPECTRAL EXTRACT
   |      |
   |      +-- MEL BANDS
   |      +-- PITCH DRIFT
   |
   +--> ENSEMBLE MODEL
   |      |
   |      +-- SYNTH MARKERS
   |
   V
JSON CLASSIFICATION`}
        </div>
      </div>
    </div>
  );
};

export default ArchitectureViewer;
