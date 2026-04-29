import React, { useState, useRef, useEffect } from 'react';
import { analyzeAudioContent } from '../services/geminiService';
import { Classification, DetectionResult } from '../types';

const MIN_DURATION_SECONDS = 2.0;

const VoiceDetector: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, []);

  const getAudioDuration = (blob: Blob): Promise<number> => {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.addEventListener('loadedmetadata', () => {
        const duration = audio.duration;
        URL.revokeObjectURL(url);
        resolve(duration);
      });
      // Fallback if metadata fails
      audio.onerror = () => resolve(0);
    });
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const duration = await getAudioDuration(audioBlob);
        
        if (duration < MIN_DURATION_SECONDS) {
          setResult({
            classification: Classification.INCONCLUSIVE,
            confidence_score: 0.0,
            explanation: `Insufficient signal length for reliable forensic analysis. Capture requires a minimum of ${MIN_DURATION_SECONDS} seconds of continuous speech to identify latent spectral artifacts.`,
            features: {
              prosody: "Inconclusive due to signal length.",
              spectral_artifacts: "Inconclusive due to signal length.",
              linguistic_consistency: "Inconclusive due to signal length."
            }
          });
          stream.getTracks().forEach(track => track.stop());
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = (reader.result as string).split(',')[1];
          processAnalysis(base64String, audioBlob.type);
        };
        reader.readAsDataURL(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerIntervalRef.current = window.setInterval(() => setRecordingTime(prev => prev + 1), 1000);
    } catch (err) {
      alert("Microphone access is required for scanning.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        const audioBlob = new Blob([new Uint8Array(atob(base64String).split('').map(c => c.charCodeAt(0)))], { type: file.type });
        const duration = await getAudioDuration(audioBlob);

        if (duration < MIN_DURATION_SECONDS && duration > 0) {
          setResult({
            classification: Classification.INCONCLUSIVE,
            confidence_score: 0.0,
            explanation: `Insufficient signal length for reliable forensic analysis. The uploaded sample (${duration.toFixed(1)}s) is below the ${MIN_DURATION_SECONDS}s diagnostic threshold.`,
            features: {
              prosody: "Observation window too narrow.",
              spectral_artifacts: "Observation window too narrow.",
              linguistic_consistency: "Observation window too narrow."
            }
          });
        } else {
          processAnalysis(base64String, file.type);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const processAnalysis = async (base64: string, mimeType: string) => {
    setIsProcessing(true);
    setResult(null);
    try {
      const analysis = await analyzeAudioContent(base64, mimeType);
      setResult(analysis);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const getLabel = (cls: Classification) => {
    switch (cls) {
      case Classification.LIKELY_AI: return "Likely AI Generated";
      case Classification.LIKELY_HUMAN: return "Likely Human";
      case Classification.INCONCLUSIVE: return "Inconclusive";
      default: return cls;
    }
  };

  return (
    <div className="flex flex-col items-center pt-4 space-y-8 min-h-full">
      
      {!result && !isProcessing && (
        <div className="w-full flex flex-col items-center space-y-12 animate-in fade-in duration-500">
          
          {/* Main Hero - Vertical Portrait Focus */}
          <div className="w-full bg-slate-900/40 rounded-[2.5rem] p-10 text-center border border-white/5 shadow-inner backdrop-blur-sm">
            <div className="mb-6 space-y-2">
              <h2 className="text-xl font-black text-white">Voice Authenticator</h2>
              <p className="text-slate-500 text-xs font-medium px-4">Forensic frequency analysis for synthetic speech detection.</p>
            </div>

            {/* Massive Circular Capture UI */}
            <div className="relative inline-flex items-center justify-center p-8">
              <div className={`absolute inset-0 rounded-full bg-blue-500/10 ${isRecording ? 'animate-pulse scale-110' : ''}`}></div>
              <button 
                onClick={isRecording ? stopRecording : startRecording}
                className={`relative z-10 w-44 h-44 rounded-full flex items-center justify-center transition-all duration-300 active:scale-95 shadow-2xl ${
                  isRecording ? 'bg-red-500 shadow-red-500/40' : 'bg-blue-600 shadow-blue-500/40'
                }`}
              >
                {isRecording ? (
                  <div className="w-12 h-12 bg-white rounded-xl"></div>
                ) : (
                  <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                )}
              </button>
            </div>

            <div className="mt-8">
               <span className={`text-[11px] font-black uppercase tracking-[0.3em] ${isRecording ? 'text-red-400' : 'text-slate-500'}`}>
                 {isRecording ? `Capturing... ${recordingTime}s` : 'Hold to record voice'}
               </span>
               {!isRecording && (
                 <p className="text-[9px] text-slate-600 font-bold uppercase mt-2 tracking-widest">Min. 2.0s required</p>
               )}
            </div>
          </div>

          <div className="w-full space-y-4">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-16 rounded-2xl bg-slate-800/80 text-white font-black text-sm border border-white/5 active:bg-slate-700 transition-colors flex items-center justify-center space-x-3 shadow-lg"
            >
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Choose File (MP3/WAV)</span>
            </button>
            <input type="file" ref={fileInputRef} className="hidden" accept="audio/*" onChange={handleFileUpload} />
          </div>
        </div>
      )}

      {isProcessing && (
        <div className="w-full flex flex-col items-center justify-center h-[60vh] space-y-8 animate-in fade-in slide-in-from-bottom-12">
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 border-8 border-blue-500/10 rounded-full"></div>
            <div className="absolute inset-0 border-t-8 border-blue-600 rounded-full animate-spin"></div>
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tight">Spectral Analysis</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] animate-pulse">Scanning signal artifacts...</p>
          </div>
        </div>
      )}

      {result && (
        <div className="w-full flex flex-col space-y-6 pb-4 animate-in slide-in-from-bottom-10 duration-700">
          <div className={`p-8 rounded-[2.5rem] border-2 shadow-2xl relative overflow-hidden ${
            result.classification === Classification.LIKELY_AI ? 'border-red-500/30 bg-red-500/10 shadow-red-900/10' : 
            result.classification === Classification.INCONCLUSIVE ? 'border-orange-500/30 bg-orange-500/10 shadow-orange-900/10' :
            'border-green-500/30 bg-green-500/10 shadow-green-900/10'
          }`}>
            <div className="flex items-center space-x-2 mb-6">
              <div className={`w-3 h-3 rounded-full ${
                result.classification === Classification.LIKELY_AI ? 'bg-red-500' : 
                result.classification === Classification.INCONCLUSIVE ? 'bg-orange-500' :
                'bg-green-500'
              }`}></div>
              <span className={`text-[11px] font-black uppercase tracking-widest ${
                result.classification === Classification.LIKELY_AI ? 'text-red-400' : 
                result.classification === Classification.INCONCLUSIVE ? 'text-orange-400' :
                'text-green-400'
              }`}>
                {getLabel(result.classification)}
              </span>
            </div>
            
            <div className="mb-6">
              <h2 className="text-6xl font-black text-white tracking-tighter">{(result.confidence_score * 100).toFixed(0)}%</h2>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Classification Score</p>
              <p className="text-slate-600 text-[9px] mt-3 leading-tight font-medium">
                Classification confidence extrapolated from multi-dimensional spectral flux and prosodic variance. Detection reliability remains contingent on the sophistication of the generative vocoder architecture.
              </p>
            </div>
            
            <p className="text-slate-200 text-sm leading-relaxed font-medium bg-black/30 p-4 rounded-2xl border border-white/5 italic">
              "{result.explanation}"
            </p>
          </div>

          <div className="space-y-3">
             <div className="flex justify-between items-center px-4">
               <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Forensic Detail</h4>
               <span className="text-[9px] text-slate-700 font-bold uppercase tracking-widest">Tap to expand</span>
             </div>
             <div className="grid grid-cols-1 gap-2.5">
               <DetailCard title="Prosody" value={result.features.prosody} icon="M13 5l7 7-7 7M5 5l7 7-7 7" />
               <DetailCard title="Spectral" value={result.features.spectral_artifacts} icon="M13 10V3L4 14h7v7l9-11h-7z" />
               <DetailCard title="Linguistic" value={result.features.linguistic_consistency} icon="M9 19V5l12 7-12 7z" />
             </div>
          </div>

          <button 
            onClick={() => setResult(null)}
            className="w-full h-16 rounded-[1.5rem] bg-blue-600 text-white font-black text-sm shadow-2xl active:scale-[0.98] transition-all"
          >
            Start New Scan
          </button>
        </div>
      )}
    </div>
  );
};

interface DetailCardProps {
  title: string;
  value: string;
  icon: string;
}

const DetailCard: React.FC<DetailCardProps> = ({ title, value, icon }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      onClick={() => setIsExpanded(!isExpanded)}
      className={`p-5 bg-slate-900/60 rounded-3xl border border-white/5 flex flex-col backdrop-blur-md cursor-pointer transition-all duration-300 ${
        isExpanded ? 'bg-slate-800/80 ring-1 ring-blue-500/20 shadow-xl' : 'hover:bg-slate-800/40'
      }`}
    >
      <div className="flex items-center space-x-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
          isExpanded ? 'bg-blue-600' : 'bg-slate-800'
        }`}>
          <svg className={`w-5 h-5 transition-colors ${isExpanded ? 'text-white' : 'text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
          </svg>
        </div>
        <div className="flex flex-col min-w-0 flex-grow pr-2">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-0.5">{title}</span>
          <span className={`text-xs text-slate-300 font-bold ${isExpanded ? '' : 'truncate'}`}>
            {isExpanded ? 'Full Diagnostic Data' : value}
          </span>
        </div>
        <div className={`transition-transform duration-300 shrink-0 ${isExpanded ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-white/5 animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
            {value}
          </p>
          <div className="mt-4 flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
            <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest">Verified Forensic Stage</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceDetector;