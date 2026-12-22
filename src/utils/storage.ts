import { DEFAULT_FORM_DATA, getTrackById } from '../data/programs';
import { ApplicationFormData, SubmittedApplication } from '../types/academy';

const DRAFT_KEY = 'dreamers_academy_draft_v2';
const SUBMISSIONS_KEY = 'dreamers_academy_submissions_v2';

type SafeDraft = Omit<ApplicationFormData, 'password' | 'confirmPassword'>;

export function loadDraft(): { data: ApplicationFormData; savedAt: string | null } {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) {
      return { data: { ...DEFAULT_FORM_DATA }, savedAt: null };
    }
    const parsed = JSON.parse(raw) as { data?: Partial<SafeDraft>; savedAt?: string };
    return {
      data: {
        ...DEFAULT_FORM_DATA,
        ...(parsed.data ?? {}),
        password: '',
        confirmPassword: '',
      },
      savedAt: parsed.savedAt ?? null,
    };
  } catch {
    return { data: { ...DEFAULT_FORM_DATA }, savedAt: null };
  }
}

export function saveDraft(data: ApplicationFormData): string {
  const savedAt = new Date().toISOString();
  // Never persist plaintext password values in localStorage.
  const safeDraft: SafeDraft = {
    fullName: data.fullName,
    age: data.age,
    trackId: data.trackId,
    email: data.email,
    phone: data.phone,
  };
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ data: safeDraft, savedAt }));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return savedAt;
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadSubmissions(): SubmittedApplication[] {
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SubmittedApplication[]) : [];
  } catch {
    return [];
  }
}

export function saveSubmissions(submissions: SubmittedApplication[]): void {
  try {
    window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
  } catch {
    // Ignore storage errors
  }
}

export function generateReferenceId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `DA-2027-${randomDigits}`;
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function downloadReceipt(app: SubmittedApplication): void {
  const track = getTrackById(app.trackId);
  const lines = [
    'DREAMERS ACADEMY — REGISTRATION RECEIPT',
    '=======================================',
    `Reference ID:      ${app.referenceId}`,
    `Submitted On:      ${formatShortDate(app.submittedAt)} at ${formatTime(app.submittedAt)}`,
    `Status:            ${app.status}`,
    '',
    'APPLICANT DETAILS',
    `Full Name:         ${app.fullName}`,
    `Age:               ${app.age}`,
    `Course:            ${track.title}`,
    `Email Address:     ${app.email}`,
    `Phone Number:      ${app.phone}`,
    `Account Password:  ${app.passwordConfigured ? 'Set (not stored in receipt)' : 'Not set'}`,
    '',
    'COURSE INFORMATION',
    `Duration:          ${track.duration} (${track.weeklyHours})`,
    `Tuition Estimate:  ${track.tuition}`,
    `Lead Mentor:       ${track.mentor}`,
  ].join('\n');

  const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${app.referenceId}-receipt.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value: string): string {
  const safe = value.replaceAll('"', '""');
  return `"${safe}"`;
}

export function exportApplicationsCsv(applications: SubmittedApplication[]): void {
  const headers = [
    'Reference ID',
    'Submitted At',
    'Status',
    'Full Name',
    'Age',
    'Course',
    'Email Address',
    'Phone Number',
  ];

  const rows = applications.map((app) => {
    const track = getTrackById(app.trackId);
    return [
      app.referenceId,
      formatShortDate(app.submittedAt),
      app.status,
      app.fullName,
      String(app.age),
      track.title,
      app.email,
      app.phone,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `dreamers-academy-applications-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
