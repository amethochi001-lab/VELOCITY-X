import { ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../data/motorcycle';
import { useInView } from '../hooks/useInView';
import { ResilientImage } from './ResilientImage';

interface FinalSectionProps {
  onExploreMoreClick: () => void;
  onReserveClick: () => void;
}

export function FinalSection({
  onExploreMoreClick,
  onReserveClick,
}: FinalSectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.16 });

  return (
    <>
      <section
        id="finale"
        aria-labelledby="finale-heading"
        className="relative min-h-[82svh] flex items-end overflow-hidden bg-[#060709] hairline-top"
      >
        <ResilientImage
          src={ASSETS.circuitDeparture}
          alt="VELOCITY X rear view at midnight on a wet Grand Prix circuit straight"
          containerClassName="absolute inset-0 h-full w-full"
          className="h-full w-full object-cover object-center"
          label="VELOCITY X Final Straight"
        />

        {/* Measured contrast scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709] via-[#060709]/55 to-[#060709]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060709]/90 via-[#060709]/45 to-transparent"
        />

        <div
          ref={ref}
          className={`relative z-10 mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 md:py-28 reveal-base ${
            inView ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#93c5fd]">
              Series One Allocation
            </p>
            <h2
              id="finale-heading"
              className="mt-3 font-display text-[clamp(3.2rem,7.2vw,6.2rem)] font-bold leading-[0.9] tracking-[-0.015em] text-metallic"
              style={{ textWrap: 'balance' }}
            >
              Built for the midnight straight.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] md:text-base leading-relaxed text-[#cfd6e3]">
              Review the complete homologation specification sheet or request a private build allocation for the numbered seventy-five-unit production run.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onExploreMoreClick}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#2563eb] px-8 py-3 text-sm font-semibold tracking-[0.02em] text-white transition-all duration-200 hover:bg-[#3b82f6] active:scale-[0.99]"
              >
                Explore More
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex min-h-[48px] items-center border-b border-white/40 px-1 text-sm font-medium text-white transition-colors hover:border-[#60a5fa] hover:text-[#60a5fa]"
              >
                Reserve Private Allocation
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#060709] hairline-top">
        <div className="mx-auto flex max-w-[1440px] flex-col md:flex-row md:items-center md:justify-between gap-8 px-6 py-12 md:px-10">
          <div>
            <a
              href="#hero"
              className="font-display text-2xl font-bold tracking-[0.14em] text-white"
            >
              VELOCITY X
            </a>
            <p className="mt-2 text-xs text-[#7b8597]">
              Hand-built carbon hyper-superbike · Numbered Series One
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-[#9aa3b2]"
          >
            <a href="#machine" className="hover:text-white transition-colors">
              Machine
            </a>
            <a href="#engineering" className="hover:text-white transition-colors">
              Engineering
            </a>
            <a href="#performance" className="hover:text-white transition-colors">
              Performance
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#story" className="hover:text-white transition-colors">
              Story
            </a>
            <button
              type="button"
              onClick={onReserveClick}
              className="hover:text-white transition-colors"
            >
              Reserve
            </button>
          </nav>

          <p className="text-xs text-[#687283]">
            © {new Date().getFullYear()} VELOCITY X. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
