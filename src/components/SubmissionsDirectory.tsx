import { Download, Eye, Search, Trash2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PROGRAM_TRACKS, getTrackById } from '../data/programs';
import { ApplicationStatus, SubmittedApplication, TrackId } from '../types/academy';
import { downloadReceipt, exportApplicationsCsv, formatShortDate } from '../utils/storage';

interface SubmissionsDirectoryProps {
  applications: SubmittedApplication[];
  onUpdateStatus: (referenceId: string, status: ApplicationStatus) => void;
  onDelete: (referenceId: string) => void;
  onLoadSamples: () => void;
  onStartApplication: () => void;
}

const STATUS_OPTIONS: ApplicationStatus[] = ['Submitted', 'Under Review', 'Accepted', 'Waitlisted'];

function statusTextClass(status: ApplicationStatus): string {
  switch (status) {
    case 'Accepted':
      return 'text-[#245096] font-medium';
    case 'Under Review':
      return 'text-amber-800 font-medium';
    case 'Waitlisted':
      return 'text-slate-600 font-medium';
    default:
      return 'text-slate-900 font-medium';
  }
}

export function SubmissionsDirectory({
  applications,
  onUpdateStatus,
  onDelete,
  onLoadSamples,
  onStartApplication,
}: SubmissionsDirectoryProps) {
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<'all' | TrackId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [activeApp, setActiveApp] = useState<SubmittedApplication | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((app) => {
      if (trackFilter !== 'all' && app.trackId !== trackFilter) return false;
      if (statusFilter !== 'all' && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.fullName.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.phone.toLowerCase().includes(q) ||
        app.referenceId.toLowerCase().includes(q)
      );
    });
  }, [applications, query, trackFilter, statusFilter]);

  return (
    <section id="applications" className="scroll-mt-20 bg-white border-t border-slate-200/80 py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <p className="text-[13px] font-medium text-slate-500">
              Admissions Records <span aria-hidden="true">·</span> Stored locally in this browser
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Saved applications
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {applications.length === 0 && (
              <button
                type="button"
                onClick={onLoadSamples}
                className="h-10 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors cursor-pointer"
              >
                Load 3 Sample Records
              </button>
            )}

            {applications.length > 0 && (
              <button
                type="button"
                onClick={() => exportApplicationsCsv(filtered)}
                disabled={filtered.length === 0}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 text-sm font-medium text-slate-800 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            )}
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-10 sm:p-12 text-center space-y-4">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              No submitted applications yet
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Submit the Dreamers Academy registration form above to see records appear here, or
              load three sample entries to explore search, status updates, and CSV export.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onStartApplication}
                className="h-10 px-5 rounded-full bg-[#245096] hover:bg-[#1B3D75] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Go to Registration Form
              </button>
              <button
                type="button"
                onClick={onLoadSamples}
                className="h-10 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
              >
                Load Sample Records
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, email, phone, or reference ID"
                  aria-label="Search applications"
                  className="w-full h-10 pl-10 pr-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#245096] focus:ring-2 focus:ring-[#245096]/15"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Filter by course"
                  value={trackFilter}
                  onChange={(e) => setTrackFilter(e.target.value as 'all' | TrackId)}
                  className="h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#245096]"
                >
                  <option value="all">All Courses</option>
                  {PROGRAM_TRACKS.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.shortTitle}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | ApplicationStatus)}
                  className="h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#245096]"
                >
                  <option value="all">All Statuses</option>
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <span className="text-[13px] text-slate-500 tabular-nums whitespace-nowrap">
                  {filtered.length} of {applications.length} shown
                </span>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F7F8FA] text-[12px] font-medium text-slate-600">
                    <th className="py-3 px-4">Reference</th>
                    <th className="py-3 px-4">Full Name</th>
                    <th className="py-3 px-4">Age</th>
                    <th className="py-3 px-4">Course</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Submitted</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-10 px-4 text-center text-slate-500">
                        No applications match your current search or filter.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((app) => {
                      const track = getTrackById(app.trackId);
                      return (
                        <tr key={app.referenceId} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                            {app.referenceId}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-slate-900">{app.fullName}</div>
                            <div className="text-[12px] text-slate-500">{app.email}</div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-700 tabular-nums whitespace-nowrap">
                            {app.age}
                          </td>
                          <td className="py-3.5 px-4 text-slate-900 whitespace-nowrap">
                            {track.shortTitle}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 text-[13px] tabular-nums whitespace-nowrap">
                            {app.phone}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 text-[13px] tabular-nums whitespace-nowrap">
                            {formatShortDate(app.submittedAt)}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <select
                              aria-label={`Update status for ${app.fullName}`}
                              value={app.status}
                              onChange={(e) =>
                                onUpdateStatus(app.referenceId, e.target.value as ApplicationStatus)
                              }
                              className={`bg-transparent text-[13px] border border-transparent hover:border-slate-200 focus:border-[#245096] rounded px-1.5 py-1 -ml-1.5 focus:outline-none cursor-pointer ${statusTextClass(
                                app.status
                              )}`}
                            >
                              {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status} className="text-slate-900 font-normal">
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setActiveApp(app)}
                                aria-label={`Inspect ${app.fullName}`}
                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                <Eye className="w-4 h-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => downloadReceipt(app)}
                                aria-label={`Download receipt for ${app.fullName}`}
                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                <Download className="w-4 h-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (activeApp?.referenceId === app.referenceId) {
                                    setActiveApp(null);
                                  }
                                  onDelete(app.referenceId);
                                }}
                                aria-label={`Delete ${app.fullName}`}
                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {activeApp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setActiveApp(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-1">
                <p className="font-mono text-xs text-slate-500 tabular-nums">
                  {activeApp.referenceId} · {formatShortDate(activeApp.submittedAt)}
                </p>
                <h3 id="detail-modal-title" className="font-display text-2xl font-semibold text-slate-900">
                  {activeApp.fullName}
                </h3>
                <p className="text-sm text-slate-600">
                  {getTrackById(activeApp.trackId).title} · Age {activeApp.age}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close application details"
                onClick={() => setActiveApp(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Email Address</dt>
                <dd className="text-slate-900 mt-0.5">{activeApp.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Phone Number</dt>
                <dd className="text-slate-900 mt-0.5 tabular-nums">{activeApp.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Age</dt>
                <dd className="text-slate-900 mt-0.5 tabular-nums">{activeApp.age} years</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Status</dt>
                <dd className={`mt-0.5 ${statusTextClass(activeApp.status)}`}>{activeApp.status}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Course</dt>
                <dd className="text-slate-900 mt-0.5">
                  {getTrackById(activeApp.trackId).title} ·{' '}
                  {getTrackById(activeApp.trackId).duration} ·{' '}
                  {getTrackById(activeApp.trackId).tuition}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Password</dt>
                <dd className="text-slate-600 mt-0.5">
                  {activeApp.passwordConfigured ? 'Verified during signup (not stored)' : 'Not set'}
                </dd>
              </div>
            </dl>

            <div className="pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => downloadReceipt(activeApp)}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#245096] hover:bg-[#1B3D75] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                className="h-10 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
