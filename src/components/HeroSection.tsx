import { Rocket, Trophy } from 'lucide-react';
import { HERO_CAMPUS_IMAGE } from '../data/programs';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onStartApplication: () => void;
  hasDraft: boolean;
}

const KEY_FACTS = [
  { value: 'Ages 7–17', label: 'Beginner to teen coding and robotics pathways' },
  { value: 'Live Online', label: 'Interactive mentor-led classes from anywhere in Bangladesh' },
  { value: '4 Tracks', label: 'Web dev, Python, robotics, and Scratch game design' },
  { value: 'Free Trial', label: 'Book a sample class before joining a full batch' },
];

export function HeroSection({ onStartApplication, hasDraft }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-white border-b border-slate-200/80 relative overflow-hidden"
    >
      {/* Subtle brand gradient wash echoing the Dreamers Academy landing aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#F0A01B]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1E74D0]/8 blur-3xl"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-slate-800">
                <Trophy className="w-7 h-7 text-slate-900 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[13px] font-medium text-slate-500">
                  Dreamers Academy Bangladesh <span aria-hidden="true">·</span> Live Coding Platform
                </span>
              </div>

              <h1
                className="font-bold tracking-tight text-[#141414] leading-[1.08]"
                style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.6rem)' }}
              >
                Live Online Coding Classes For Kids in Bangladesh
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-[1.6] text-slate-600 max-w-[52ch]">
                Unleash the true potential of your child or teen with the biggest live coding
                platform in the country.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#programs"
                className="inline-flex items-center justify-center h-12 px-7 text-[15px] font-semibold text-white bg-[#F0A01B] hover:bg-[#D4880D] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0A01B]"
              >
                About Our Programs
              </a>

              <button
                type="button"
                onClick={onStartApplication}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 text-[15px] font-semibold text-white bg-[#245096] hover:bg-[#1B3D75] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245096]"
              >
                <Rocket className="w-4 h-4" aria-hidden="true" />
                <span>{hasDraft ? 'Continue Trial Booking' : 'Book a FREE Trial Class'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
              <SafeImage
                src={HERO_CAMPUS_IMAGE}
                alt="Dreamers Academy students learning coding together with a mentor"
                fallbackLabel="Dreamers Academy Live Coding Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_FACTS.map((fact) => (
            <div key={fact.value} className="space-y-1.5">
              <div className="text-2xl font-bold text-[#245096] tabular-nums tracking-tight">
                {fact.value}
              </div>
              <p className="text-[13px] leading-relaxed text-slate-600 max-w-[26ch]">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
