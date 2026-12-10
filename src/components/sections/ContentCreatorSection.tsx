import React from 'react';
import { Clock } from 'lucide-react';
import { CONTENT_CREATORS_DATA } from '../../data/mockData';
import { ASSETS } from '../../lib/supabase';
import { FallbackImage } from '../ui/FallbackImage';

export const ContentCreatorSection: React.FC = () => {
  const isComingSoon = CONTENT_CREATORS_DATA.length === 0;

  return (
    <section id="creators" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-phoenixFlame uppercase tracking-widest mb-2">
            // TALENT & BROADCAST CREW
          </div>
          <h2 className="font-tech font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            CONTENT <span className="text-instinctGold">CREATORS</span>
          </h2>
        </div>

        {/* Coming Soon Banner or Creator Roster Grid */}
        {isComingSoon ? (
          <div className="rounded-2xl bg-surface border border-white/10 p-12 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-obsidian border border-instinctGold/30 flex items-center justify-center text-instinctGold">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-tech font-bold text-2xl text-white uppercase">Coming soon</h3>
            <p className="text-sm text-gray-400 font-mono">Coming soon</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONTENT_CREATORS_DATA.map((creator) => (
              <div
                key={creator.id}
                className="group bg-surface border border-white/10 hover:border-instinctGold/50 rounded-2xl overflow-hidden transition duration-300 card-glow flex flex-col justify-between"
              >
                <div>
                  <div className="relative min-h-60 bg-gradient-to-b from-surfaceLight via-obsidian to-surface flex flex-col items-center justify-center pt-12 pb-6 px-5 border-b border-white/5 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,0,0.14),transparent_70%)] group-hover:scale-110 transition duration-500" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-obsidian/90 border border-instinctGold/30 font-mono text-[11px] font-bold text-instinctGold uppercase">
                      {creator.role}
                    </span>

                    <div className="relative mt-2 w-24 h-24 rounded-full bg-obsidian border-2 border-instinctGold/40 group-hover:border-phoenixFlame flex items-center justify-center shadow-lg transition">
                      <FallbackImage
                        src={creator.avatarUrl || ASSETS.logoEmblem}
                        fallbackSrc={`https://placehold.co/96x96/101015/FFD700?text=${encodeURIComponent(creator.ign)}`}
                        alt={creator.ign}
                        className="w-16 h-16 object-contain opacity-90 group-hover:scale-110 transition duration-300"
                      />
                    </div>

                    <div className="mt-3 text-center relative z-10">
                      <h3 className="font-tech font-black text-xl text-white tracking-wider group-hover:text-instinctGold transition">
                        {creator.ign}
                      </h3>
                      <p className="font-sans text-sm text-gray-300 mt-0.5">{creator.name}</p>
                    </div>
                  </div>

                  {/* Age Only */}
                  <div className="bg-obsidian/60 py-3.5 px-5 text-center border-b border-white/5">
                    <div className="font-mono text-[10px] text-gray-500 uppercase">AGE</div>
                    <div className="font-mono font-bold text-base text-instinctGold mt-0.5">{creator.age}</div>
                  </div>
                </div>

                <div className="p-4">
                  <a
                    href={creator.social}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-2.5 rounded-lg bg-surfaceLight hover:bg-gradient-to-r hover:from-instinctGold hover:to-phoenixFlame text-gray-200 hover:text-obsidian border border-white/10 font-display font-bold text-sm tracking-wider uppercase transition"
                  >
                    VIEW PLAYER PROFILE
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};