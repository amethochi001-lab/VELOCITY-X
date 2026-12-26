import { Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FULL_SPEC_GROUPS } from '../data/motorcycle';

interface SpecDrawerProps {
  open: boolean;
  onClose: () => void;
  onReserveClick: () => void;
}

export function SpecDrawer({ open, onClose, onReserveClick }: SpecDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleCopySpecs = async () => {
    const summary = [
      'VELOCITY X — Series One Technical Specification Sheet',
      '',
      ...FULL_SPEC_GROUPS.flatMap((g) => [
        g.category.toUpperCase(),
        ...g.rows.map((r) => `- ${r.name}: ${r.value}`),
        '',
      ]),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[65] transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        className="absolute inset-0 bg-[#060709]/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="spec-drawer-title"
        className={`absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-[#0b0d11] border-l border-white/[0.1] shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 md:px-8 hairline-bottom">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#60a5fa]">
              Technical Dossier
            </p>
            <h2
              id="spec-drawer-title"
              className="mt-1 font-display text-3xl font-bold text-white leading-none"
            >
              VELOCITY X Specifications
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications sheet"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/[0.14] text-white transition-colors hover:border-white/40 hover:bg-white/[0.06]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8 space-y-8">
          {FULL_SPEC_GROUPS.map((group) => (
            <section key={group.category}>
              <h3 className="font-display text-2xl font-semibold text-white">
                {group.category}
              </h3>
              <dl className="mt-3 divide-y divide-white/[0.08] hairline-top hairline-bottom">
                {group.rows.map((row) => (
                  <div
                    key={row.name}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-3.5"
                  >
                    <dt className="text-[13px] text-[#8d97a8]">{row.name}</dt>
                    <dd className="font-mono-tabular text-[13px] text-white sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 px-6 py-5 md:px-8 hairline-top bg-[#060709]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onReserveClick();
            }}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-sm bg-[#2563eb] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6]"
          >
            Reserve Allocation
          </button>
          <button
            type="button"
            onClick={handleCopySpecs}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/[0.16] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#3b82f6] hover:bg-white/[0.04]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#60a5fa]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Specs
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
