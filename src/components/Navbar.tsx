import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  activeSection: string;
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { href: '#machine', id: 'machine', label: 'Machine' },
  { href: '#engineering', id: 'engineering', label: 'Engineering' },
  { href: '#performance', id: 'performance', label: 'Performance' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#story', id: 'story', label: 'Story' },
];

export function Navbar({ activeSection, onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#060709]/88 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-[#060709]/80 via-[#060709]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#hero"
            className="font-display text-2xl md:text-[26px] font-bold tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            VELOCITY X
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-[0.02em] text-[#b4bccb]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white ${
                    isActive ? 'text-white' : 'text-[#a3acbc]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#3b82f6] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onReserveClick}
              className="hidden md:inline-flex items-center justify-center rounded-sm bg-[#2563eb] px-5 py-2.5 text-[13px] font-semibold tracking-[0.02em] text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#3b82f6]"
            >
              Reserve
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center text-white/90 hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#060709]/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          aria-label="Mobile"
          className={`absolute top-16 inset-x-0 bg-[#0b0d11] border-b border-white/[0.1] px-6 py-8 transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <div className="flex flex-col divide-y divide-white/[0.07]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className={`flex min-h-[52px] items-center justify-between font-display text-2xl tracking-[0.06em] transition-colors ${
                  activeSection === link.id ? 'text-[#60a5fa]' : 'text-white'
                }`}
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReserveClick();
            }}
            className="mt-7 flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#2563eb] px-6 py-3 text-sm font-semibold tracking-[0.03em] text-white transition-colors hover:bg-[#3b82f6]"
          >
            Reserve Allocation
          </button>
        </nav>
      </div>
    </>
  );
}
