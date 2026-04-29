
import React from 'react';

const ApiDocs: React.FC = () => {
  return (
    <div className="flex flex-col space-y-10 pt-4 pb-20 animate-in fade-in duration-700">
      <div className="space-y-3 px-2">
        <h2 className="text-2xl font-black text-white tracking-tight">API Reference</h2>
        <p className="text-slate-500 text-sm font-medium leading-relaxed">
          Standard REST endpoint for enterprise-grade voice integrity verification.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-900/60 rounded-[2.5rem] border border-white/5 overflow-hidden backdrop-blur-sm">
          <div className="bg-slate-800/80 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="bg-blue-600 text-white px-2 py-0.5 rounded-md text-[10px] font-black tracking-widest uppercase">POST</span>
              <span className="mono text-[11px] text-white font-bold">/v1/detect</span>
            </div>
          </div>
          
          <div className="p-6 space-y-8">
            <section className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Request Headers</h4>
              <div className="bg-black/40 p-5 rounded-2xl border border-white/5 mono text-[10px] text-slate-400 space-y-1">
                <p><span className="text-blue-400">Content-Type:</span> application/json</p>
                <p><span className="text-blue-400">X-API-Key:</span> •••••••••••••••</p>
              </div>
            </section>

            <section className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Payload Structure</h4>
              <div className="bg-black/40 p-5 rounded-2xl border border-white/5 mono text-[10px] text-slate-400 overflow-x-auto">
{`{
  "audio_base64": "SUQz...",
  "meta": {
    "lang": "hi",
    "rate": 44100
  }
}`}
              </div>
            </section>

            <section className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Response (200 OK)</h4>
              <div className="bg-black/40 p-5 rounded-2xl border border-white/5 mono text-[10px] text-blue-400 overflow-x-auto leading-relaxed">
{`{
  "class": "AI_GENERATED",
  "score": 0.984,
  "reason": "Spectral aliasing",
  "ms": 142
}`}
              </div>
            </section>
          </div>
        </div>

        <div className="flex flex-col space-y-3">
          <div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/10 flex flex-col space-y-1">
            <h5 className="text-red-400 font-black text-[10px] uppercase tracking-widest">401 Unauthorized</h5>
            <p className="text-[11px] text-slate-500 font-medium">Invalid or missing X-API-Key in header.</p>
          </div>
          <div className="p-5 rounded-2xl bg-orange-500/5 border border-orange-500/10 flex flex-col space-y-1">
            <h5 className="text-orange-400 font-black text-[10px] uppercase tracking-widest">413 Large Payload</h5>
            <p className="text-[11px] text-slate-500 font-medium">Audio exceeds the 12MB limit.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiDocs;
