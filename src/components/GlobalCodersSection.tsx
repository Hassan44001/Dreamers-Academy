import { useState } from 'react';
import globalMapImg from '../assets/images/global_coders_map_1797830231340.jpg';
import { SafeImage } from './SafeImage';

interface RegionNode {
  id: string;
  name: string;
  labelLines: string[];
  pinX: number;
  pinY: number;
  elbowX: number;
  elbowY: number;
  labelX: number;
  labelY: number;
  align: 'left' | 'right';
  timezone: string;
  batchWindow: string;
  note: string;
  isHomeHub?: boolean;
}

const REGIONS: RegionNode[] = [
  {
    id: 'usa',
    name: 'United States',
    labelLines: ['United States'],
    pinX: 24,
    pinY: 44,
    elbowX: 20,
    elbowY: 22,
    labelX: 14,
    labelY: 22,
    align: 'right',
    timezone: 'EST / CST / PST',
    batchWindow: 'Weekend morning batches',
    note: 'Bangladeshi diaspora families and international teens joining live English-medium coding cohorts.',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    labelLines: ['United', 'Kingdom'],
    pinX: 46.5,
    pinY: 34.5,
    elbowX: 46.5,
    elbowY: 16,
    labelX: 41.5,
    labelY: 16,
    align: 'right',
    timezone: 'GMT / BST',
    batchWindow: 'After-school & Saturday sessions',
    note: 'Learners across London, Manchester, and Birmingham building web apps and Python projects.',
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    labelLines: ['United Arab', 'Emirates'],
    pinX: 59,
    pinY: 49.5,
    elbowX: 74,
    elbowY: 30,
    labelX: 83,
    labelY: 30,
    align: 'left',
    timezone: 'GST (UTC+4)',
    batchWindow: 'Friday & Saturday studios',
    note: 'Young coders in Dubai, Abu Dhabi, and Sharjah learning robotics, Scratch, and web development.',
  },
  {
    id: 'bangladesh',
    name: 'Bangladesh',
    labelLines: ['Bangladesh'],
    pinX: 70.5,
    pinY: 50.5,
    elbowX: 77,
    elbowY: 48,
    labelX: 83,
    labelY: 48,
    align: 'left',
    timezone: 'BST (UTC+6)',
    batchWindow: 'Daily evening & weekend batches',
    note: 'Our home community across Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, and beyond.',
    isHomeHub: true,
  },
  {
    id: 'singapore',
    name: 'Singapore',
    labelLines: ['Singapore'],
    pinX: 73.5,
    pinY: 62.5,
    elbowX: 78,
    elbowY: 66,
    labelX: 83,
    labelY: 66,
    align: 'left',
    timezone: 'SGT (UTC+8)',
    batchWindow: 'Evening & weekend coding labs',
    note: 'Students connecting live for problem-solving, Python fundamentals, and hardware labs.',
  },
  {
    id: 'australia',
    name: 'Australia',
    labelLines: ['Australia'],
    pinX: 80.5,
    pinY: 75,
    elbowX: 83,
    elbowY: 83,
    labelX: 85.5,
    labelY: 83,
    align: 'left',
    timezone: 'AEST (UTC+10)',
    batchWindow: 'Weekend afternoon cohorts',
    note: 'Families in Sydney, Melbourne, and Brisbane joining live interactive coding mentors.',
  },
];

export function GlobalCodersSection() {
  const [activeId, setActiveId] = useState<string>('bangladesh');
  const activeRegion = REGIONS.find((r) => r.id === activeId) ?? REGIONS[3];

  return (
    <section id="community" className="bg-white border-t border-slate-200/80 py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0D1333] leading-[1.12]">
            Our Coders Are From Around The Globe
          </h2>
          <p className="text-[15px] leading-relaxed text-slate-600">
            Live mentor-led batches timed for students in Bangladesh and families studying abroad.
          </p>
        </div>

        {/* Desktop Interactive World Map with Leader Lines */}
        <div className="hidden md:block relative max-w-[1040px] mx-auto aspect-[16/9] select-none">
          <SafeImage
            src={globalMapImg}
            alt="World map showing Dreamers Academy student communities across six regions"
            fallbackLabel="Global Dreamers Academy Community Map"
            className="w-full h-full object-contain pointer-events-none"
          />

          {/* Leader Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {REGIONS.map((region) => {
              const isActive = region.id === activeRegion.id;
              return (
                <polyline
                  key={region.id}
                  points={`${region.pinX},${region.pinY} ${region.elbowX},${region.elbowY} ${region.labelX},${region.labelY}`}
                  fill="none"
                  stroke={isActive ? '#245096' : '#475569'}
                  strokeWidth={isActive ? '0.42' : '0.26'}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  opacity={isActive ? 1 : 0.7}
                />
              );
            })}
          </svg>

          {/* Pins & Country Labels */}
          {REGIONS.map((region) => {
            const isActive = region.id === activeRegion.id;
            return (
              <div key={region.id}>
                {/* Map Pin */}
                <button
                  type="button"
                  onClick={() => setActiveId(region.id)}
                  onMouseEnter={() => setActiveId(region.id)}
                  aria-label={`View ${region.name} community`}
                  aria-pressed={isActive}
                  style={{ left: `${region.pinX}%`, top: `${region.pinY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245096] ${
                    region.isHomeHub
                      ? 'w-7 h-7 bg-[#245096] ring-4 ring-[#F0A01B]/40'
                      : isActive
                        ? 'w-6 h-6 bg-[#F0A01B] ring-4 ring-[#245096]/25 scale-110'
                        : 'w-5 h-5 bg-[#F0A01B] ring-2 ring-white hover:scale-110'
                  }`}
                >
                  <span
                    className={`rounded-full ${
                      region.isHomeHub ? 'w-2.5 h-2.5 bg-[#F0A01B]' : 'w-2 h-2 bg-white'
                    }`}
                  />
                </button>

                {/* Label Endpoint Dot */}
                <span
                  aria-hidden="true"
                  style={{ left: `${region.labelX}%`, top: `${region.labelY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${
                    isActive ? 'bg-[#245096]' : 'bg-slate-600'
                  }`}
                />

                {/* Country Label */}
                <button
                  type="button"
                  onClick={() => setActiveId(region.id)}
                  onMouseEnter={() => setActiveId(region.id)}
                  style={{
                    left: region.align === 'left' ? `${region.labelX + 1.2}%` : undefined,
                    right: region.align === 'right' ? `${100 - region.labelX + 1.2}%` : undefined,
                    top: `${region.labelY}%`,
                  }}
                  className={`absolute -translate-y-1/2 text-[14px] leading-tight font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    region.align === 'left' ? 'text-left' : 'text-right'
                  } ${
                    isActive ? 'text-[#245096]' : 'text-slate-700 hover:text-[#1E74D0]'
                  }`}
                >
                  {region.labelLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile Map + Country Selector */}
        <div className="md:hidden space-y-6">
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-white">
            <SafeImage
              src={globalMapImg}
              alt="World map showing Dreamers Academy student communities"
              fallbackLabel="Global Dreamers Academy Community Map"
              className="w-full h-full object-contain"
            />
            {REGIONS.map((region) => {
              const isActive = region.id === activeRegion.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveId(region.id)}
                  aria-label={`Select ${region.name}`}
                  style={{ left: `${region.pinX}%`, top: `${region.pinY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform cursor-pointer ${
                    region.isHomeHub
                      ? 'w-4 h-4 bg-[#245096] ring-2 ring-[#F0A01B]'
                      : isActive
                        ? 'w-3.5 h-3.5 bg-[#F0A01B] ring-2 ring-[#245096] scale-125'
                        : 'w-3 h-3 bg-[#F0A01B] ring-2 ring-white'
                  }`}
                />
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {REGIONS.map((region) => {
              const isActive = region.id === activeRegion.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveId(region.id)}
                  className={`px-3 py-2.5 rounded-lg text-left text-sm font-medium border transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#245096] bg-[#EFF6FF] text-[#245096]'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Region Summary Strip */}
        <div className="max-w-[780px] mx-auto mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[13px] font-semibold text-[#245096] tabular-nums">
              {activeRegion.name} <span aria-hidden="true">·</span> {activeRegion.timezone}{' '}
              <span aria-hidden="true">·</span> {activeRegion.batchWindow}
            </p>
            <p className="text-[15px] leading-relaxed text-slate-600">
              {activeRegion.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
