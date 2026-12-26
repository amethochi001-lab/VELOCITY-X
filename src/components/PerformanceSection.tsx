import { useMemo, useState } from 'react';
import {
  DRIVE_MODES,
  RPM_LABELS,
  type DriveModeKey,
} from '../data/motorcycle';
import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';

const CHART_WIDTH = 720;
const CHART_HEIGHT = 280;
const PAD_LEFT = 46;
const PAD_RIGHT = 24;
const PAD_TOP = 24;
const PAD_BOTTOM = 38;
const PLOT_W = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
const PLOT_H = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

function toSvgPath(values: number[], maxVal: number): string {
  return values
    .map((v, i) => {
      const x = PAD_LEFT + (i / (values.length - 1)) * PLOT_W;
      const y = PAD_TOP + PLOT_H - (v / maxVal) * PLOT_H;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function toAreaPath(values: number[], maxVal: number): string {
  const line = toSvgPath(values, maxVal);
  const lastX = PAD_LEFT + PLOT_W;
  const baseY = PAD_TOP + PLOT_H;
  return `${line} L${lastX.toFixed(1)},${baseY.toFixed(1)} L${PAD_LEFT},${baseY.toFixed(1)} Z`;
}

export function PerformanceSection() {
  const [modeKey, setModeKey] = useState<DriveModeKey>('track');
  const [hoverIndex, setHoverIndex] = useState<number>(10); // Default near peak power (14k rpm)
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.14 });

  const mode = DRIVE_MODES[modeKey];
  const animatedHp = useCountUp(mode.horsepower, inView, 650);
  const animatedTorque = useCountUp(mode.torqueNm, inView, 650);

  const powerPath = useMemo(() => toSvgPath(mode.powerCurve, 260), [mode.powerCurve]);
  const powerArea = useMemo(() => toAreaPath(mode.powerCurve, 260), [mode.powerCurve]);
  const torquePath = useMemo(() => toSvgPath(mode.torqueCurve, 160), [mode.torqueCurve]);

  const activeX = PAD_LEFT + (hoverIndex / (RPM_LABELS.length - 1)) * PLOT_W;
  const activePowerVal = mode.powerCurve[hoverIndex];
  const activeTorqueVal = mode.torqueCurve[hoverIndex];
  const activePowerY = PAD_TOP + PLOT_H - (activePowerVal / 260) * PLOT_H;
  const activeTorqueY = PAD_TOP + PLOT_H - (activeTorqueVal / 160) * PLOT_H;

  const handleChartPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * CHART_WIDTH;
    const norm = Math.max(0, Math.min(1, (relX - PAD_LEFT) / PLOT_W));
    const idx = Math.round(norm * (RPM_LABELS.length - 1));
    setHoverIndex(idx);
  };

  return (
    <section
      id="performance"
      aria-labelledby="performance-heading"
      className="relative bg-[#060709] py-24 md:py-36 hairline-top"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1440px] px-6 md:px-10 reveal-base ${
          inView ? 'reveal-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#60a5fa]">
              03 · Performance
            </p>
            <h2
              id="performance-heading"
              className="mt-3 font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.01em] text-metallic"
              style={{ textWrap: 'balance' }}
            >
              Three calibrations. One relentless powerband.
            </h2>
          </div>

          {/* Interactive segmented drive mode switcher */}
          <div
            role="tablist"
            aria-label="Drive calibration modes"
            className="inline-flex w-fit items-center rounded-sm bg-[#11151c] p-1 hairline-box"
          >
            {(['track', 'sport', 'rain'] as DriveModeKey[]).map((key) => {
              const selected = key === modeKey;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setModeKey(key)}
                  className={`min-h-[40px] rounded-[2px] px-5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    selected
                      ? 'bg-[#2563eb] text-white'
                      : 'text-[#9aa3b2] hover:text-white'
                  }`}
                >
                  {DRIVE_MODES[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#9aa3b2]">
          {mode.summary}
        </p>

        {/* Main telemetry layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Interactive Power & Torque SVG Chart */}
          <div className="lg:col-span-8 rounded-sm bg-[#0b0d11] hairline-box p-6 md:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6 text-xs">
                <span className="inline-flex items-center gap-2 text-[#e2e8f0]">
                  <span className="h-[2px] w-4 bg-[#3b82f6]" />
                  Horsepower (hp)
                </span>
                <span className="inline-flex items-center gap-2 text-[#9aa3b2]">
                  <span className="h-[2px] w-4 bg-[#cbd5e1]" />
                  Torque (Nm)
                </span>
              </div>

              <div className="font-mono-tabular text-xs text-[#cbd5e1]">
                <span>{RPM_LABELS[hoverIndex]} rpm</span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span className="text-[#60a5fa]">{activePowerVal} hp</span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span className="text-white">{activeTorqueVal} Nm</span>
              </div>
            </div>

            <div className="mt-6 w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                onPointerMove={handleChartPointer}
                onPointerDown={handleChartPointer}
                className="w-full min-w-[460px] h-auto cursor-crosshair select-none touch-pan-y"
                role="img"
                aria-label={`${mode.label} mode horsepower and torque curve from 4,000 to 15,000 rpm`}
              >
                <defs>
                  <linearGradient id="vx-power-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Subtle horizontal gridlines */}
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const y = PAD_TOP + PLOT_H * (1 - t);
                  const hpTick = Math.round(t * 260);
                  return (
                    <g key={t}>
                      <line
                        x1={PAD_LEFT}
                        x2={CHART_WIDTH - PAD_RIGHT}
                        y1={y}
                        y2={y}
                        stroke="rgba(255,255,255,0.07)"
                        strokeWidth="1"
                      />
                      <text
                        x={PAD_LEFT - 10}
                        y={y + 4}
                        textAnchor="end"
                        fill="#6d7686"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {hpTick}
                      </text>
                    </g>
                  );
                })}

                {/* RPM axis labels */}
                {RPM_LABELS.map((label, i) => {
                  const x = PAD_LEFT + (i / (RPM_LABELS.length - 1)) * PLOT_W;
                  return (
                    <text
                      key={label}
                      x={x}
                      y={CHART_HEIGHT - 12}
                      textAnchor="middle"
                      fill={i === hoverIndex ? '#f4f6fa' : '#6d7686'}
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {label}
                    </text>
                  );
                })}

                {/* Filled power curve */}
                <path
                  d={powerArea}
                  fill="url(#vx-power-fill)"
                  className="transition-all duration-300"
                />

                {/* Torque line */}
                <path
                  d={torquePath}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  opacity="0.8"
                  className="transition-all duration-300"
                />

                {/* Horsepower line */}
                <path
                  d={powerPath}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />

                {/* Interactive scrub crosshair */}
                <line
                  x1={activeX}
                  x2={activeX}
                  y1={PAD_TOP}
                  y2={PAD_TOP + PLOT_H}
                  stroke="rgba(96, 165, 250, 0.45)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={activeX}
                  cy={activePowerY}
                  r="5"
                  fill="#060709"
                  stroke="#60a5fa"
                  strokeWidth="2.5"
                />
                <circle
                  cx={activeX}
                  cy={activeTorqueY}
                  r="4"
                  fill="#060709"
                  stroke="#f4f6fa"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <p className="mt-4 text-xs text-[#7b8597]">
              Drag or hover across the graph to inspect output at any engine speed.
            </p>
          </div>

          {/* Right column key telemetry readouts */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-2 gap-6 rounded-sm bg-[#0b0d11] hairline-box p-6">
              <div>
                <p className="text-xs text-[#8d97a8]">Peak Power</p>
                <p className="mt-1.5 font-display text-5xl font-bold text-white tabular-nums leading-none">
                  {animatedHp}
                  <span className="ml-1 text-xl font-medium text-[#60a5fa]">hp</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-[#8d97a8]">Peak Torque</p>
                <p className="mt-1.5 font-display text-5xl font-bold text-white tabular-nums leading-none">
                  {animatedTorque}
                  <span className="ml-1 text-xl font-medium text-[#9aa3b2]">Nm</span>
                </p>
              </div>
              <div className="col-span-2 pt-5 hairline-top flex items-baseline justify-between">
                <span className="text-xs text-[#8d97a8]">0–100 km/h sprint</span>
                <span className="font-mono-tabular text-lg font-medium text-white">
                  {mode.zeroToHundred}
                </span>
              </div>
            </div>

            <dl className="divide-y divide-white/[0.09] hairline-top hairline-bottom px-1">
              <div className="flex items-center justify-between py-4 text-sm">
                <dt className="text-[#8d97a8]">Throttle Response</dt>
                <dd className="font-mono-tabular text-white">{mode.throttleMap}</dd>
              </div>
              <div className="flex items-center justify-between py-4 text-sm">
                <dt className="text-[#8d97a8]">Traction Control</dt>
                <dd className="font-mono-tabular text-white">{mode.tractionLevel}</dd>
              </div>
              <div className="flex items-center justify-between py-4 text-sm">
                <dt className="text-[#8d97a8]">Electronic Damping</dt>
                <dd className="font-mono-tabular text-white">{mode.suspension}</dd>
              </div>
              <div className="flex items-center justify-between py-4 text-sm">
                <dt className="text-[#8d97a8]">Power-to-Weight</dt>
                <dd className="font-mono-tabular text-[#60a5fa]">
                  {(mode.horsepower / 162).toFixed(2)} hp/kg
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
