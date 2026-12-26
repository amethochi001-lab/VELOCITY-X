import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('Europe');
  const [finish, setFinish] = useState('Raw Satin Carbon');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const code = `VX-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(code);
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setError('');
      setSubmittedRef(null);
    }, 250);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#060709]/85 backdrop-blur-sm"
        onClick={resetAndClose}
      />

      <div className="relative z-10 w-full max-w-lg rounded-sm bg-[#0b0d11] hairline-box shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-5 md:px-8 hairline-bottom">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#60a5fa]">
              Series One · 75 Units
            </p>
            <h2
              id="reserve-modal-title"
              className="mt-1 font-display text-3xl font-bold text-white leading-none"
            >
              Request Private Allocation
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close reservation dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.12] text-[#cbd5e1] transition-colors hover:border-white/35 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 py-6 md:px-8 md:py-7">
          {submittedRef ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#3b82f6]" />
              <h3 className="mt-4 font-display text-3xl font-bold text-white">
                Inquiry Registered
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9aa3b2]">
                Thank you, {name.trim()}. Your allocation dossier has been prepared under reference{' '}
                <span className="font-mono-tabular text-white">{submittedRef}</span> for the{' '}
                <span className="text-white">{finish}</span> configuration ({region}).
              </p>
              <p className="mt-3 text-xs text-[#7b8597]">
                No payment is collected here. A build specialist will contact {email.trim()} to arrange private viewing details.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#2563eb] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6]"
              >
                Return to VELOCITY X
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="reserve-name"
                  className="block text-xs font-medium text-[#b4bccb]"
                >
                  Full Name
                </label>
                <input
                  id="reserve-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="mt-1.5 w-full rounded-sm bg-[#060709] px-3.5 py-2.5 text-sm text-white placeholder-[#596273] hairline-box focus:border-[#3b82f6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reserve-email"
                  className="block text-xs font-medium text-[#b4bccb]"
                >
                  Email Address
                </label>
                <input
                  id="reserve-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@domain.com"
                  className="mt-1.5 w-full rounded-sm bg-[#060709] px-3.5 py-2.5 text-sm text-white placeholder-[#596273] hairline-box focus:border-[#3b82f6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reserve-region"
                    className="block text-xs font-medium text-[#b4bccb]"
                  >
                    Delivery Region
                  </label>
                  <select
                    id="reserve-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-1.5 w-full rounded-sm bg-[#060709] px-3.5 py-2.5 text-sm text-white hairline-box focus:border-[#3b82f6] focus:outline-none"
                  >
                    <option>Europe</option>
                    <option>North America</option>
                    <option>Middle East</option>
                    <option>Asia-Pacific</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reserve-finish"
                    className="block text-xs font-medium text-[#b4bccb]"
                  >
                    Exterior Finish
                  </label>
                  <select
                    id="reserve-finish"
                    value={finish}
                    onChange={(e) => setFinish(e.target.value)}
                    className="mt-1.5 w-full rounded-sm bg-[#060709] px-3.5 py-2.5 text-sm text-white hairline-box focus:border-[#3b82f6] focus:outline-none"
                  >
                    <option>Raw Satin Carbon</option>
                    <option>Obsidian Cobalt Edition</option>
                    <option>Brushed Titanium Exposed</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reserve-notes"
                  className="block text-xs font-medium text-[#b4bccb]"
                >
                  Preferred Viewing Notes (optional)
                </label>
                <textarea
                  id="reserve-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Private track fitting, chassis number request, etc."
                  className="mt-1.5 w-full resize-none rounded-sm bg-[#060709] px-3.5 py-2.5 text-sm text-white placeholder-[#596273] hairline-box focus:border-[#3b82f6] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#f87171]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#2563eb] px-6 py-3 text-sm font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#3b82f6]"
              >
                Submit Allocation Request
              </button>
              <p className="text-center text-[11px] text-[#7b8597]">
                Base allocation starts at $84,500 USD · Demo inquiry confirmation only.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
