import { useState } from 'react';
import { ENGINEERING_SYSTEMS } from '../data/motorcycle';
import { useInView } from '../hooks/useInView';
import { ResilientImage } from './ResilientImage';

export function EngineeringSection() {
  const [activeId, setActiveId] = useState<string>(ENGINEERING_SYSTEMS[0].id);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12 });

  const activeSystem =
    ENGINEERING_SYSTEMS.find((s) => s.id === activeId) ?? ENGINEERING_SYSTEMS[0];

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="relative bg-[#0b0d11] py-24 md:py-36 hairline-top"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1440px] px-6 md:px-10 reveal-base ${
          inView ? 'reveal-visible' : ''
        }`}
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#60a5fa]">
            02 · Engineering
          </p>
          <h2
            id="engineering-heading"
            className="mt-3 font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.01em] text-metallic"
            style={{ textWrap: 'balance' }}
          >
            Materials exposed where strength meets airflow.
          </h2>
        </div>

        {/* Interactive system selector tabs */}
        <div
          role="tablist"
          aria-label="Engineering systems"
          className="mt-10 md:mt-12 flex flex-wrap gap-2 border-b border-white/[0.09] pb-4"
        >
          {ENGINEERING_SYSTEMS.map((system) => {
            const isActive = system.id === activeSystem.id;
            return (
              <button
                key={system.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(system.id)}
                className={`relative min-h-[44px] px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 rounded-sm ${
                  isActive
                    ? 'bg-[#171d29] text-white'
                    : 'text-[#8e98aa] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono-tabular text-xs text-[#60a5fa] mr-2">
                  {system.index}
                </span>
                {system.title}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#3b82f6] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Equal-height asymmetric detail showcase */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Photography panel with cross-fade */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-sm hairline-box bg-[#060709] min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]">
            {ENGINEERING_SYSTEMS.map((system) => {
              const visible = system.id === activeSystem.id;
              return (
                <div
                  key={system.id}
                  aria-hidden={!visible}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    visible ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={system.image}
                    alt={system.imageAlt}
                    containerClassName="h-full w-full"
                    className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
                      visible ? 'scale-100' : 'scale-[1.03]'
                    }`}
                    label={system.title}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/65 via-transparent to-transparent"
                  />
                </div>
              );
            })}
          </div>

          {/* Specification prose & hairline table */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-mono-tabular text-[#60a5fa]">
                System {activeSystem.index} / 04
              </p>
              <h3
                className="mt-3 font-display text-4xl md:text-5xl font-bold leading-[0.98] text-white"
                style={{ textWrap: 'balance' }}
              >
                {activeSystem.headline}
              </h3>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#a5aebf]">
                {activeSystem.description}
              </p>
            </div>

            <dl className="mt-10 divide-y divide-white/[0.09] hairline-top hairline-bottom">
              {activeSystem.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <dt className="text-[13px] text-[#8d97a8]">{spec.label}</dt>
                  <dd className="text-right font-mono-tabular text-[13px] font-medium text-white">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
