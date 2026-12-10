import React from 'react';
import { Clock, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ASSETS } from '../../lib/supabase';
import { FallbackImage } from '../ui/FallbackImage';

export const StreamModal: React.FC = () => {
  const { streamTitle, closeStreamModal } = useApp();
  if (!streamTitle) return null;

  return (
    <div
      onClick={closeStreamModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface border border-instinctGold/40 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-obsidian">
          <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider truncate pr-4">
            {streamTitle}
          </h3>
          <button
            onClick={closeStreamModal}
            aria-label="Close Stream Modal"
            className="w-8 h-8 rounded-lg bg-surfaceLight hover:bg-phoenixFlame text-white flex items-center justify-center transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-8 sm:p-10 flex flex-col items-center text-center space-y-4">
          <FallbackImage
            src={ASSETS.logoEmblem}
            fallbackSrc="https://placehold.co/120x120/101015/FFD700?text=TI"
            alt="Team Instinct"
            className="w-20 h-20 object-contain phoenix-glow"
          />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-instinctGold/15 border border-instinctGold/30 text-instinctGold font-mono text-xs uppercase">
            <Clock className="w-3.5 h-3.5" />
            <span>BROADCAST & DETAILS</span>
          </div>

          <h4 className="font-tech font-black text-2xl sm:text-3xl text-white uppercase">
            Stay Tuned
          </h4>
          <p className="text-sm text-gray-400 font-mono">
            Match details and stream links will be updated soon.
          </p>
        </div>
      </div>
    </div>
  );
};