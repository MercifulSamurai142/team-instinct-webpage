import { CheckCircle2, Compass, Crosshair, Eye, Flame, Globe, Shield, Target } from 'lucide-react';
import { ABOUT_DATA } from '../../data/mockData';
import { ASSETS } from '../../lib/supabase';
import type { OrgPillar } from '../../types';
import { FallbackImage } from '../ui/FallbackImage';

export function AboutSection() {
  const renderPillarIcon = (iconName: OrgPillar['iconName']) => {
    switch (iconName) {
      case 'flame':
        return <Flame className="w-5 h-5 text-phoenixFlame" />;
      case 'target':
        return <Target className="w-5 h-5 text-instinctGold" />;
      case 'shield':
        return <Shield className="w-5 h-5 text-instinctAmber" />;
      case 'globe':
        return <Globe className="w-5 h-5 text-instinctGold" />;
    }
  };

  return (
    <section id="about" className="py-24 bg-surface/40 border-t border-white/10 relative overflow-hidden">
      {/* Ambient Background Accents */}
      <div className="absolute -top-32 left-1/4 w-[460px] h-[460px] bg-phoenixFlame/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-instinctGold/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* TOP ROW: ORGANIZATION STORY + EMBLEM DOSSIER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs text-phoenixFlame uppercase tracking-widest">
              {ABOUT_DATA.tag}
            </div>

            <h2 className="font-tech font-black text-3xl sm:text-5xl text-white uppercase tracking-tight leading-[1.1]">
              {ABOUT_DATA.headline}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-instinctGold via-instinctAmber to-phoenixFlame">
                {ABOUT_DATA.highlightedHeadline}
              </span>
            </h2>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-medium">
              {ABOUT_DATA.storyLead}
            </p>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              {ABOUT_DATA.storyBody}
            </p>

            {/* Quick Organization Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-obsidian border border-white/10">
                <div className="font-mono text-[10px] text-gray-500 uppercase">ESTABLISHED</div>
                <div className="font-tech font-bold text-xl text-instinctGold mt-1">{ABOUT_DATA.foundedYear}</div>
              </div>
              <div className="p-4 rounded-xl bg-obsidian border border-white/10">
                <div className="font-mono text-[10px] text-gray-500 uppercase">PERFORMANCE HUBS</div>
                <div className="font-mono font-bold text-sm text-white mt-1.5">{ABOUT_DATA.headquarters}</div>
              </div>
              <div className="col-span-2 sm:col-span-1 p-4 rounded-xl bg-obsidian border border-white/10">
                <div className="font-mono text-[10px] text-gray-500 uppercase">ACTIVE ROSTERS</div>
                <div className="font-tech font-bold text-xl text-phoenixFlame mt-1">04 TITLES</div>
              </div>
            </div>
          </div>

          {/* Right Crest & Timeline Card */}
          <div className="lg:col-span-5">
            <div className="bg-obsidian border border-instinctGold/30 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,69,0,0.18),transparent_65%)] pointer-events-none" />

              <div className="flex items-center gap-4 pb-6 border-b border-white/10 relative z-10">
                <FallbackImage
                  src={ASSETS.logoCrest}
                  fallbackSrc="https://placehold.co/96x96/101015/FFD700?text=TI"
                  alt="Team Instinct Crest"
                  className="w-16 h-16 object-contain phoenix-glow shrink-0"
                />
                <div>
                  <div className="font-mono text-[11px] text-instinctGold uppercase tracking-widest">
                    ORGANIZATION CHRONICLE
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-white uppercase">
                    RISE OF THE PHOENIX
                  </h3>
                </div>
              </div>

              {/* Compact Vertical Timeline */}
              <div className="mt-6 space-y-5 relative z-10">
                {ABOUT_DATA.timeline.map((milestone, idx) => (
                  <div key={milestone.year} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="px-2.5 py-1 rounded bg-surfaceLight border border-instinctGold/40 font-mono text-xs font-bold text-instinctGold">
                        {milestone.year}
                      </span>
                      {idx !== ABOUT_DATA.timeline.length - 1 && (
                        <div className="w-px h-full bg-gradient-to-b from-instinctGold/40 to-transparent mt-2" />
                      )}
                    </div>
                    <div className="pb-2">
                      <h4 className="font-display font-bold text-base text-white uppercase tracking-wide">
                        {milestone.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400 mt-0.5 leading-relaxed">
                        {milestone.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE ROW: MISSION & VISION CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-surface border border-white/10 hover:border-instinctGold/50 rounded-2xl p-7 sm:p-9 transition card-glow relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-instinctGold/15 border border-instinctGold/40 flex items-center justify-center text-instinctGold">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block">
                  // PURPOSE & EXECUTION
                </span>
                <h3 className="font-tech font-black text-2xl text-white uppercase">
                  {ABOUT_DATA.mission.title}
                </h3>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              {ABOUT_DATA.mission.statement}
            </p>

            <ul className="space-y-3 border-t border-white/10 pt-5">
              {ABOUT_DATA.mission.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-instinctGold shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Vision Card */}
          <div className="bg-surface border border-white/10 hover:border-phoenixFlame/50 rounded-2xl p-7 sm:p-9 transition card-glow relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-phoenixFlame/15 border border-phoenixFlame/40 flex items-center justify-center text-phoenixFlame">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block">
                  // LONG-TERM HORIZON
                </span>
                <h3 className="font-tech font-black text-2xl text-white uppercase">
                  {ABOUT_DATA.vision.title}
                </h3>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              {ABOUT_DATA.vision.statement}
            </p>

            <ul className="space-y-3 border-t border-white/10 pt-5">
              {ABOUT_DATA.vision.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <Crosshair className="w-4 h-4 text-phoenixFlame shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM ROW: CORE COMPETITIVE PILLARS */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="font-mono text-xs text-instinctGold uppercase tracking-widest">
              // CORE COMPETITIVE DNA
            </div>
            <div className="h-px bg-white/10 flex-grow ml-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_DATA.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-obsidian border border-white/10 hover:border-instinctGold/40 rounded-xl p-5 transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-surfaceLight border border-white/10 flex items-center justify-center">
                    {renderPillarIcon(pillar.iconName)}
                  </div>
                  <span className="font-mono text-xs font-bold text-gray-500">{pillar.code}</span>
                </div>
                <h4 className="font-display font-bold text-lg text-white uppercase mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}