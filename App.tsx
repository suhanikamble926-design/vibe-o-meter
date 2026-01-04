
import React, { useState, useCallback } from 'react';
import { Activity, Zap, Cpu, ScanLine, Radio, ShieldCheck } from 'lucide-react';
import VibeInput from './components/VibeInput';
import GlassCard from './components/GlassCard';
import { processVibe } from './services/geminiService';
import { VibeResult } from './types';

const App: React.FC = () => {
  const [mood, setMood] = useState('');
  const [result, setResult] = useState<VibeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = useCallback(async () => {
    if (!mood.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const vibeData = await processVibe(mood);
      setResult(vibeData);
    } catch (err) {
      console.error(err);
      setError("NEURAL LINK FAILURE: Encountered interference in the Indian subcontinent frequency bands.");
    } finally {
      setLoading(false);
    }
  }, [mood]);

  return (
    <div className="min-h-screen relative flex flex-col items-center py-12 px-6 lg:px-24">
      {/* Background Grid & Fumes */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[#020617]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,0)_0%,rgba(2,6,23,1)_100%)]" />
        <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-cyan-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-fuchsia-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }} />
      </div>

      {/* Header */}
      <header className="text-center mb-20 relative w-full max-w-4xl">
        <div className="flex justify-center gap-4 mb-8">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5">
            <Radio size={12} className="text-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-cyan-300 uppercase">
              Desi Frequency Active
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5">
            <ShieldCheck size={12} className="text-slate-400" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-slate-400 uppercase">
              Secure Neural Link
            </span>
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-white leading-[0.9]">
          THE <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-white to-fuchsia-500 italic">VIBE-O-METER</span>
        </h1>
        
        <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
          Decoding the emotional landscape of the modern Indian spirit. 
          Enter your current frequency below to begin synthesis.
        </p>
      </header>

      {/* Input Section */}
      <VibeInput 
        value={mood} 
        onChange={setMood} 
        onProcess={handleProcess} 
        loading={loading} 
      />

      {/* Error Display */}
      {error && (
        <div className="mb-8 p-6 rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400 font-mono text-xs uppercase tracking-widest animate-bounce">
          {error}
        </div>
      )}

      {/* Results Section */}
      {result && !loading && (
        <div className="w-full max-w-7xl animate-in fade-in zoom-in-95 duration-1000 mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12 pb-8 border-b border-white/10">
            <div className="max-w-2xl">
              <h2 className="text-xs font-mono text-cyan-400 uppercase tracking-[0.4em] mb-4 flex items-center gap-2">
                <Cpu size={16} /> Frequency Analysis Complete
              </h2>
              <p className="text-3xl md:text-4xl text-white font-bold italic leading-tight">
                "{result.vibeAnalysis}"
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-right backdrop-blur-md">
              <span className="block text-[10px] font-mono text-slate-500 uppercase mb-1">Current Sync</span>
              <span className="text-2xl font-mono font-bold text-fuchsia-400 tracking-tighter">
                {result.frequency}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {result.recommendations.map((rec, idx) => (
              <GlassCard key={rec.type} data={rec} delay={idx * 200} />
            ))}
          </div>

          <div className="mt-20 flex flex-col items-center gap-6">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <button 
              onClick={() => {
                setResult(null);
                setMood('');
              }}
              className="group flex flex-col items-center gap-3 transition-all"
            >
              <div className="p-4 rounded-full border border-white/10 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all duration-500">
                <ScanLine size={24} className="text-slate-500 group-hover:text-cyan-400 group-hover:rotate-180 transition-all duration-700" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-slate-500 group-hover:text-cyan-400 transition-colors">
                Recalibrate Neural Core
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <footer className="mt-auto pt-20 pb-12 w-full flex flex-col items-center gap-4">
        <div className="flex gap-8 text-[9px] font-mono text-slate-600 tracking-[0.2em] uppercase">
          <span>Region: IN-01</span>
          <span>Latency: 14ms</span>
          <span>Auth: Verified</span>
        </div>
        <p className="text-slate-700 text-[10px] font-mono tracking-widest uppercase">
          Neural-Link v2.5.0 // Advanced Cultural Synthesis Engine
        </p>
      </footer>
    </div>
  );
};

export default App;
