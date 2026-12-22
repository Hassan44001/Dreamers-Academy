import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onApplyClick: () => void;
  applicationCount: number;
}

export function Header({ onApplyClick, applicationCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/90">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-lg sm:text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#245096] rounded-sm"
        >
          <span className="text-[#1E74D0]">Dreamers</span>{' '}
          <span className="text-[#F0A01B]">Academy</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
          <a
            href="#programs"
            className="hover:text-[#1E74D0] hover:underline underline-offset-8 decoration-[#1E74D0]/40 transition-colors whitespace-nowrap shrink-0"
          >
            Programs
          </a>
          <a
            href="#apply"
            className="hover:text-[#1E74D0] hover:underline underline-offset-8 decoration-[#1E74D0]/40 transition-colors whitespace-nowrap shrink-0"
          >
            Register
          </a>
          <a
            href="#process"
            className="hover:text-[#1E74D0] hover:underline underline-offset-8 decoration-[#1E74D0]/40 transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#applications"
            className="hover:text-[#1E74D0] hover:underline underline-offset-8 decoration-[#1E74D0]/40 transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            {applicationCount > 0 ? `Applications (${applicationCount})` : 'Applications'}
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onApplyClick}
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 text-sm font-semibold text-white bg-[#245096] hover:bg-[#1B3D75] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245096]"
          >
            Book Free Trial
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleMobileNav('#programs')}
            className="text-left py-2.5 text-sm font-medium text-slate-700 hover:text-[#1E74D0]"
          >
            Programs
          </button>
          <button
            type="button"
            onClick={() => handleMobileNav('#apply')}
            className="text-left py-2.5 text-sm font-medium text-slate-700 hover:text-[#1E74D0]"
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => handleMobileNav('#process')}
            className="text-left py-2.5 text-sm font-medium text-slate-700 hover:text-[#1E74D0]"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleMobileNav('#applications')}
            className="text-left py-2.5 text-sm font-medium text-slate-700 hover:text-[#1E74D0] tabular-nums"
          >
            {applicationCount > 0 ? `Applications (${applicationCount})` : 'Applications'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onApplyClick();
            }}
            className="mt-2 h-11 px-5 text-sm font-semibold text-white bg-[#245096] hover:bg-[#1B3D75] rounded-full transition-colors"
          >
            Book Free Trial
          </button>
        </div>
      )}
    </header>
  );
}
