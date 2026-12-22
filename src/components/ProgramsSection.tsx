import { ArrowUpRight, PenTool } from 'lucide-react';
import { PROGRAM_TRACKS } from '../data/programs';
import { TrackId } from '../types/academy';
import { SafeImage } from './SafeImage';

interface ProgramsSectionProps {
  selectedTrackId: TrackId;
  onSelectTrack: (trackId: TrackId) => void;
}

export function ProgramsSection({ selectedTrackId, onSelectTrack }: ProgramsSectionProps) {
  return (
    <section id="programs" className="bg-white border-t border-slate-200/80 py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5 max-w-xl">
            <p className="text-[13px] font-medium text-slate-500">Curriculum Overview</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Four focused learning tracks
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 max-w-md">
            Every batch runs live online with experienced mentors across Bangladesh. Select any
            course to pre-fill it in the free trial registration form above.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {PROGRAM_TRACKS.map((track, idx) => {
            const isSelected = selectedTrackId === track.id;
            const spanClass = idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';

            if (!track.image) {
              return (
                <article
                  key={track.id}
                  className={`${spanClass} rounded-xl border p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors ${
                    isSelected
                      ? 'border-[#245096] bg-[#EFF6FF]/60'
                      : 'border-slate-200 bg-[#F7F8FA] hover:border-slate-300'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                    <div className="sm:col-span-8 space-y-3">
                      <p className="text-[13px] text-slate-500 tabular-nums">
                        {track.index}. {track.ageRange} <span aria-hidden="true">·</span> {track.duration}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-slate-900 tracking-tight">
                        {track.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-slate-600">
                        {track.description}
                      </p>
                    </div>
                    <div className="sm:col-span-4 rounded-lg border border-slate-200/90 bg-white p-5 flex flex-col gap-3">
                      <PenTool className="w-5 h-5 text-[#245096]" strokeWidth={1.6} aria-hidden="true" />
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500">Tuition</div>
                        <div className="font-mono text-lg font-medium text-slate-900 tabular-nums">
                          {track.tuition}
                        </div>
                      </div>
                      <div className="text-xs text-slate-500 leading-relaxed">
                        {track.weeklyHours} · {track.mentor}
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-600">
                      {track.highlights.map((item, hIdx) => (
                        <li key={item} className="flex items-center gap-4">
                          <span>{item}</span>
                          {hIdx < track.highlights.length - 1 && (
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onSelectTrack(track.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#245096] hover:text-[#1B3D75] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{isSelected ? 'Selected — Edit Form' : 'Select Track'}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={track.id}
                className={`${spanClass} rounded-xl border overflow-hidden flex flex-col bg-white transition-colors ${
                  isSelected
                    ? 'border-[#245096]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={track.image}
                    alt={track.imageAlt ?? track.title}
                    fallbackLabel={track.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-2.5">
                    <p className="text-[13px] text-slate-500 tabular-nums">
                      {track.index}. {track.ageRange} <span aria-hidden="true">·</span> {track.duration}{' '}
                      <span aria-hidden="true">·</span> {track.tuition}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-slate-900 tracking-tight">
                      {track.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-slate-600">
                      {track.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-[13px] text-slate-500 truncate">
                      Lead mentor: {track.mentor}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectTrack(track.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#245096] hover:text-[#1B3D75] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{isSelected ? 'Selected' : 'Select Track'}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
