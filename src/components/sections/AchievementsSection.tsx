import { useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Crown, Flame, Medal, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../../data/mockData';
import type { Achievement, DivisionKey } from '../../types';

type FilterOption = 'ALL' | DivisionKey;

const FILTERS: { key: FilterOption; label: string }[] = [
  { key: 'ALL', label: 'ALL TITLES' },
  { key: 'VALORANT', label: 'VALORANT' },
  { key: 'CS2', label: 'CS2' },
  { key: 'APEX', label: 'APEX LEGENDS' },
  { key: 'BGMI', label: 'BGMI' },
];

const SUMMARY_MILESTONES = [
  { label: 'S-TIER & MAJOR TROPHIES', value: '18', icon: Trophy, accent: 'text-instinctGold' },
  { label: 'TOTAL PRIZE POOL EARNED', value: '$1.42M', icon: Crown, accent: 'text-phoenixFlame' },
  { label: 'GRAND FINAL APPEARANCES', value: '27', icon: Flame, accent: 'text-instinctAmber' },
  { label: 'TOURNAMENT MVP AWARDS', value: '11', icon: Sparkles, accent: 'text-white' },
];

export function AchievementsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('ALL');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredAchievements =
    selectedFilter === 'ALL'
      ? ACHIEVEMENTS_DATA
      : ACHIEVEMENTS_DATA.filter((item) => item.game === selectedFilter);

  const handleScrollByThreeCards = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const firstCard = container.querySelector<HTMLElement>('[data-achievement-card="true"]');
    const gap = 24; // matches gap-6 (1.5rem)
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : container.clientWidth / 3;
    const step = (cardWidth + gap) * 3;

    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const getPlacementBadge = (placement: Achievement['placement']) => {
    switch (placement) {
      case '1ST':
        return {
          label: '1ST PLACE // CHAMPIONS',
          classes: 'bg-instinctGold/15 border-instinctGold/50 text-instinctGold',
          Icon: Trophy,
        };
      case '2ND':
        return {
          label: '2ND PLACE // RUNNERS-UP',
          classes: 'bg-phoenixFlame/15 border-phoenixFlame/50 text-phoenixFlame',
          Icon: Medal,
        };
      default:
        return {
          label: `${placement} PLACE // PODIUM`,
          classes: 'bg-white/10 border-white/25 text-gray-200',
          Icon: Award,
        };
    }
  };

  return (
    <section id="achievements" className="py-24 bg-obsidian border-t border-white/10 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[320px] bg-instinctGold/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono text-xs text-instinctGold uppercase tracking-widest mb-2">
              // CHAMPIONSHIP LEGACY & TROPHY CABINET
            </div>
            <h2 className="font-tech font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
              HALL OF{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-instinctGold via-instinctAmber to-phoenixFlame">
                TRIUMPHS
              </span>
            </h2>
          </div>

          {/* Division Filter Pills */}
          <div className="flex flex-wrap gap-2 bg-surface p-1.5 rounded-xl border border-white/10 self-start lg:self-auto">
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                onClick={() => {
                  setSelectedFilter(filter.key);
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                  }
                }}
                className={`px-4 py-2 rounded-lg font-display font-bold text-xs sm:text-sm tracking-wider uppercase transition ${
                  selectedFilter === filter.key
                    ? 'bg-gradient-to-r from-instinctGold to-phoenixFlame text-obsidian'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* TODO: Monetary Milestone Strip (Total Prize Pool, Total Trophies, Total MVPs, etc.) - data not available yet. */}
        {/* Top Legacy Telemetry Strip */}
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {SUMMARY_MILESTONES.map(({ label, value, icon: Icon, accent }) => (
            <div
              key={label}
              className="bg-surface/90 border border-white/10 rounded-xl p-5 flex items-center justify-between gap-4"
            >
              <div>
                <div className={`font-tech font-black text-2xl sm:text-3xl ${accent}`}>{value}</div>
                <div className="font-mono text-[11px] text-gray-400 uppercase mt-1">{label}</div>
              </div>
              <div className="w-11 h-11 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center text-instinctGold shrink-0">
                <Icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div> */}

        {/* Single-Row Horizontal Scroll Carousel (3 Cards Per Step) */}
        <div className="relative flex items-stretch gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => handleScrollByThreeCards('prev')}
            aria-label="Scroll left by 3 achievement cards"
            className="w-11 self-stretch rounded-xl bg-surface hover:bg-gradient-to-r hover:from-instinctGold hover:to-phoenixFlame text-gray-200 hover:text-obsidian border border-white/15 flex items-center justify-center transition shrink-0 z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex-1 min-w-0 flex flex-nowrap gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredAchievements.map((item) => {
              // const { label, classes, Icon } = getPlacementBadge(item.placement);

              return (
                <div
                  key={item.id}
                  data-achievement-card="true"
                  className="group bg-surface border border-white/10 hover:border-instinctGold/50 rounded-2xl p-6 flex flex-col justify-between transition duration-300 card-glow relative overflow-hidden shrink-0 snap-start w-full md:w-[calc((100%-3rem)/3)]"
                >
                  {/* Top Corner Accent */}
                  <div className="absolute -right-8 -top-8 w-28 h-28 bg-gradient-to-br from-instinctGold/15 to-phoenixFlame/15 rounded-full blur-2xl group-hover:scale-125 transition duration-500 pointer-events-none" />

                  <div>
                    {/* TODO:header possible */}
                    {/*
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded border font-mono text-[11px] font-bold uppercase ${classes}`}>
                        <Icon className="w-3.5 h-3.5" />
                        {label}
                      </span>
                      <span className="font-mono text-xs text-gray-400">{item.date}</span>
                    </div>
                    */}

                    {/* Division & Tier Tags */}
                    <div className="flex items-center gap-2 font-mono text-xs mb-2">
                      <span className="text-phoenixFlame font-bold">{item.game}</span>
                      <span className="text-gray-600">•</span>
                      <span className="text-gray-400">{item.tier}</span>
                    </div>

                    {/* Tournament Title */}
                    <h3 className="font-display font-extrabold text-2xl text-white uppercase leading-snug group-hover:text-instinctGold transition">
                      {item.tournament}
                    </h3>

                    <p className="text-sm text-gray-400 mt-3 leading-relaxed">{item.highlightNote}</p>
                  </div>

                  {/* Bottom Result Footer */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4 font-mono text-xs">
                    <div>
                      <span className="block text-[10px] text-gray-500 uppercase">RESULT</span>
                      <span className="text-base font-bold text-instinctGold">{item.prize}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleScrollByThreeCards('next')}
            aria-label="Scroll right by 3 achievement cards"
            className="w-11 self-stretch rounded-xl bg-surface hover:bg-gradient-to-r hover:from-instinctGold hover:to-phoenixFlame text-gray-200 hover:text-obsidian border border-white/15 flex items-center justify-center transition shrink-0 z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}