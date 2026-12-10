import React, { useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { MERCH_DATA } from '../../data/mockData';
import { ASSETS } from '../../lib/supabase';
import { FallbackImage } from '../ui/FallbackImage';

export const MerchSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const handleScrollByOneCard = (direction: 'prev' | 'next') => {
  const container = scrollContainerRef.current;
  if (!container) return;

  const firstCard = container.querySelector<HTMLElement>('[data-merch-card="true"]');
  const gap = 24; // matches gap-6 (1.5rem)
  const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : container.clientWidth / 4;
  const step = cardWidth + gap;

  container.scrollBy({
    left: direction === 'next' ? step : -step,
    behavior: 'smooth',
  });
};

  return (
    <section id="merch" className="py-24 bg-obsidian border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="font-mono text-xs text-instinctGold uppercase tracking-widest mb-2">
            // OFFICIAL TEAM APPAREL
          </div>
          <h2 className="font-tech font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            2026 <span className="text-instinctGold normal-case">PrintShonen</span> COLLECTION
          </h2>
        </div>

        {/* Single-Row Horizontal Scroll Carousel (4 Cards Per View) */}
        <div className="relative flex items-stretch gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => handleScrollByOneCard('prev')}
            aria-label="Scroll left by 4 merch cards"
            className="w-11 self-stretch rounded-2xl bg-surface hover:bg-gradient-to-b hover:from-instinctGold hover:to-phoenixFlame text-gray-200 hover:text-obsidian border border-white/15 flex items-center justify-center transition shrink-0 z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex-1 min-w-0 flex flex-nowrap items-stretch gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {MERCH_DATA.map((item) => (
              <div
                key={item.id}
                data-merch-card="true"
                className="group bg-surface border border-white/10 hover:border-instinctGold/50 rounded-2xl overflow-hidden flex flex-col justify-between transition duration-300 card-glow shrink-0 snap-start w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
              >
                <div>
                  <div className="relative h-60 bg-gradient-to-b from-surfaceLight to-obsidian flex items-center justify-center p-6 border-b border-white/5 overflow-hidden">
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-obsidian/90 border border-instinctGold/30 font-mono text-[10px] font-bold text-instinctGold uppercase">
                      {item.tag}
                    </span>
                    <span className="absolute top-3 right-3 font-mono text-[10px] text-gray-400 uppercase">
                      {item.category}
                    </span>
                    <FallbackImage
                      src={item.imageUrl || ASSETS.logoEmblem}
                      fallbackSrc={`https://placehold.co/200x200/14141c/FFD700?text=${encodeURIComponent(item.category)}`}
                      alt={item.name}
                      className="max-h-40 object-contain group-hover:scale-110 transition duration-500"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-lg text-white uppercase leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-mono font-bold text-base text-instinctGold shrink-0">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-lg bg-surfaceLight hover:bg-gradient-to-r hover:from-instinctGold hover:to-phoenixFlame text-gray-200 hover:text-obsidian border border-white/10 font-display font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition"
                  >
                    <span>VISIT</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleScrollByOneCard('next')}
            aria-label="Scroll right by 4 merch cards"
            className="w-11 self-stretch rounded-2xl bg-surface hover:bg-gradient-to-b hover:from-instinctGold hover:to-phoenixFlame text-gray-200 hover:text-obsidian border border-white/15 flex items-center justify-center transition shrink-0 z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};