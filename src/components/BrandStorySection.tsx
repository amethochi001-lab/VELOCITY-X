import { STORY_CHAPTERS } from '../data/motorcycle';
import { useInView } from '../hooks/useInView';

export function BrandStorySection() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.14 });

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative bg-[#060709] py-24 md:py-36 hairline-top"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1440px] px-6 md:px-10 reveal-base ${
          inView ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Editorial lead statement */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#60a5fa]">
              05 · Brand Story
            </p>
            <h2
              id="story-heading"
              className="mt-3 font-display text-[clamp(2.8rem,5.6vw,5rem)] font-bold leading-[0.92] tracking-[-0.01em] text-metallic"
              style={{ textWrap: 'balance' }}
            >
              Speed is easy to claim. Composure has to be machined.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-[#9aa3b2]">
              Founded by chassis fabricators and endurance telemetry engineers, VELOCITY X builds road-legal circuit machines without committee compromises or annual cosmetic refreshes.
            </p>
          </div>

          {/* Numbered manifesto chapters separated by hairlines */}
          <div className="lg:col-span-7 divide-y divide-white/[0.09] hairline-top hairline-bottom">
            {STORY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.number}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 py-8 md:py-10"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono-tabular text-sm text-[#60a5fa]">
                    {chapter.number}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-[1.75] text-[#a5aebf]">
                    {chapter.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
