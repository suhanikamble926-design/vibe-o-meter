
import React from 'react';
import { Film, Music, Utensils, Info, Share2 } from 'lucide-react';
import { Recommendation } from '../types';

interface GlassCardProps {
  data: Recommendation;
  delay?: number;
}

const GlassCard: React.FC<GlassCardProps> = ({ data, delay = 0 }) => {
  const Icon = data.type === 'movie' ? Film : data.type === 'song' ? Music : Utensils;
  const colors = {
    movie: { text: 'text-cyan-400', border: 'border-cyan-500/40', glow: 'bg-cyan-500/20', bg: 'hover:bg-cyan-500/5' },
    song: { text: 'text-fuchsia-400', border: 'border-fuchsia-500/40', glow: 'bg-fuchsia-500/20', bg: 'hover:bg-fuchsia-500/5' },
    snack: { text: 'text-amber-400', border: 'border-amber-500/40', glow: 'bg-amber-500/20', bg: 'hover:bg-amber-500/5' }
  }[data.type];

  return (
    <div 
      className={`glass rounded-3xl p-8 relative overflow-hidden flex flex-col h-full border ${colors.border} transition-all duration-700 hover:-translate-y-2 group ${colors.bg}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Dynamic Background Pulse */}
      <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] rounded-full opacity-30 group-hover:opacity-60 transition-opacity ${colors.glow}`} />
      
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${colors.text}`}>
          <Icon size={28} />
        </div>
        <button className="text-white/20 hover:text-white/60 transition-colors">
          <Share2 size={16} />
        </button>
      </div>

      <div className="mb-2">
        <span className={`text-[10px] font-mono font-bold uppercase tracking-[0.3em] ${colors.text}`}>
          {data.type} Module
        </span>
      </div>

      <h3 className="text-2xl font-black text-white mb-1 tracking-tight group-hover:text-white transition-colors">
        {data.title}
      </h3>
      <p className={`text-sm font-semibold mb-6 opacity-80 ${colors.text}`}>
        {data.subtitle}
      </p>
      
      <p className="text-base text-slate-300 mb-8 flex-grow leading-relaxed font-light">
        {data.description}
      </p>

      <div className="pt-6 border-t border-white/5 mt-auto relative">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <Info size={14} className="text-white/20" />
          </div>
          <p className="text-xs leading-relaxed text-slate-400 font-mono italic opacity-70 group-hover:opacity-100 transition-opacity">
            {data.reasoning}
          </p>
        </div>
        {/* Subtle Scan Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
};

export default GlassCard;
