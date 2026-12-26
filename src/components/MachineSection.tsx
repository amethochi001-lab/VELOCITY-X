import { ASSETS, MACHINE_METRICS, type MachineMetric } from '../data/motorcycle';
import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';
import { ResilientImage } from './ResilientImage';

function AnimatedMetricCard({
  metric,
  active,
}: {
  metric: MachineMetric;
  active: boolean;
}) {
  const value = useCountUp(
    metric.numericValue,
    active,
    1100,
    metric.decimals ?? 0
  );

  return (
    <div className="pt-6 md:pt-8 md:pr-8 hairline-top md:border-t-0 md:border-r md:last:border-r-0 md:border-white/[0.09] md:first:pl-0 md:pl-8">
      <p className="text-xs font-medium tracking-[0.08em] text-[#9aa3b2]">
        {metric.label}
      </p>
      <p className="mt-2 font-display text-5xl lg:text-6xl font-bold leading-none tracking-[-0.01em] text-white tabular-nums">
        {value}
        <span className="ml-1 text-2xl lg:text-3xl font-medium text-[#60a5fa]">
          {metric.suffix}
        </span>
      </p>
      <p className="mt-2.5 text-[13px] leading-relaxed text-[#8d97a8]">
        {metric.note}
      </p>
    </div>
  );
}

export function MachineSection() {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>({ threshold: 0.14 });
  const { ref: metricsRef, inView: metricsInView } = useInView<HTMLDivElement>({
    threshold: 0.25,
  });

  return (
    <section
      id="machine"
      aria-labelledby="machine-heading"
      className="relative bg-[#060709] py-24 md:py-36 hairline-top"
    >
      <div
        ref={sectionRef}
        className={`mx-auto max-w-[1440px] px-6 md:px-10 reveal-base ${
          inView ? 'reveal-visible' : ''
        }`}
      >
        {/* Asymmetric editorial headline split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#60a5fa]">
              01 · The Machine
            </p>
            <h2
              id="machine-heading"
              className="mt-3 font-display text-[clamp(2.8rem,6vw,5.25rem)] font-bold leading-[0.92] tracking-[-0.01em] text-metallic"
              style={{ textWrap: 'balance' }}
            >
              Engineered as pure silhouette and structural tension.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-lg text-[15px] md:text-base leading-[1.7] text-[#a5aebf]">
              Conceived around a single mandate—make every structural element visible and every surface functional—VELOCITY X pairs a race-derived 998 cc inline-four with a raw titanium trellis frame and hand-laid satin carbon armor.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#7f899b]">
              From wet-weather aerodynamics to single-sided rear wheel geometry, nothing exists for ornament. Every angle holds composure past 340 km/h.
            </p>
          </div>
        </div>

        {/* Expansive full-profile studio photography frame */}
        <div className="mt-14 md:mt-20">
          <div className="relative overflow-hidden rounded-sm hairline-box bg-[#0b0d11]">
            <ResilientImage
              src={ASSETS.machineProfile}
              alt="VELOCITY X matte carbon-fiber superbike side profile inside concrete pavilion"
              containerClassName="aspect-[16/9] w-full"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
              loading="eager"
              label="VELOCITY X Profile"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060709]/80 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 px-6 py-4 md:px-8">
              <span className="text-xs font-medium text-[#e2e8f0]">
                Right-Side Studio Profile
              </span>
              <span className="text-xs text-[#9aa3b2]">
                Matte Carbon · Titanium Trellis · Electric Cobalt Optics
              </span>
            </div>
          </div>
        </div>

        {/* Full-width 4-column headline metric strip */}
        <div
          ref={metricsRef}
          className="mt-12 md:mt-16 pt-2 md:pt-8 md:hairline-top grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0"
        >
          {MACHINE_METRICS.map((metric) => (
            <AnimatedMetricCard
              key={metric.label}
              metric={metric}
              active={metricsInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
