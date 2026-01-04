
import React from 'react';
import { Sparkles } from 'lucide-react';

interface VibeInputProps {
  value: string;
  onChange: (val: string) => void;
  onProcess: () => void;
  loading: boolean;
}

const VibeInput: React.FC<VibeInputProps> = ({ value, onChange, onProcess, loading }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <div className="relative glass rounded-2xl p-6 overflow-hidden">
          <label className="block text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 ml-1">
            Input Current Frequency
          </label>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="How's your vibe? E.g., 'Rainy midnight in Tokyo, feeling nostalgic but energized...'"
            className="w-full bg-transparent border-none text-slate-100 placeholder-slate-500 focus:ring-0 text-lg resize-none h-32 scrollbar-hide"
          />
          
          <div className="flex justify-between items-center mt-4">
            <span className="text-[10px] text-slate-500 font-mono">
              STATUS: {loading ? 'DECODING...' : 'READY'}
            </span>
            <button
              onClick={onProcess}
              disabled={loading || !value.trim()}
              className={`
                flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm tracking-wide transition-all
                ${loading 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-white text-slate-950 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95'
                }
              `}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles size={18} />
                  DECODE VIBE
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VibeInput;
