interface FooterProps {
  onApplyClick: () => void;
}

export function Footer({ onApplyClick }: FooterProps) {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <div className="text-lg font-extrabold tracking-tight">
            <span className="text-[#1E74D0]">Dreamers</span>{' '}
            <span className="text-[#F0A01B]">Academy</span>
          </div>
          <p className="text-[13px] text-slate-500">
            Dhaka, Bangladesh <span aria-hidden="true">·</span> Live Online Coding Classes <span aria-hidden="true">·</span> admissions@dreamersacademy.com.bd
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
          <a href="#programs" className="hover:text-[#1E74D0] transition-colors">
            Programs
          </a>
          <a href="#apply" className="hover:text-[#1E74D0] transition-colors">
            Register
          </a>
          <a href="#process" className="hover:text-[#1E74D0] transition-colors">
            How It Works
          </a>
          <a href="#applications" className="hover:text-[#1E74D0] transition-colors">
            Applications
          </a>
          <button
            type="button"
            onClick={onApplyClick}
            className="text-[#245096] font-semibold hover:text-[#1B3D75] transition-colors cursor-pointer"
          >
            Book Free Trial
          </button>
        </nav>

        <p className="text-[13px] text-slate-400">
          © 2027 Dreamers Academy
        </p>
      </div>
    </footer>
  );
}
