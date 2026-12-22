import {
  AlertCircle,
  Check,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { FormEvent, useMemo, useRef, useState } from 'react';
import { PROGRAM_TRACKS, getTrackById } from '../data/programs';
import {
  ApplicationFormData,
  SubmittedApplication,
  ValidationErrors,
} from '../types/academy';
import { downloadReceipt, formatShortDate, formatTime } from '../utils/storage';

interface AdmissionsFormProps {
  formData: ApplicationFormData;
  onChange: (patch: Partial<ApplicationFormData>) => void;
  onResetDraft: () => void;
  onSubmitApplication: (data: ApplicationFormData) => SubmittedApplication;
  lastSavedAt: string | null;
  latestSubmission: SubmittedApplication | null;
  onClearSubmission: () => void;
  onViewApplications: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getPasswordStrength(password: string): { label: string; score: number } {
  if (!password) return { label: '', score: 0 };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (password.length < 8) return { label: 'Too short (min 8 characters)', score: 1 };
  if (score <= 2) return { label: 'Fair', score: 2 };
  if (score === 3) return { label: 'Good', score: 3 };
  return { label: 'Strong', score: 4 };
}

function validateForm(data: ApplicationFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  const parsedAge = Number(data.age);
  if (!data.age.trim() || Number.isNaN(parsedAge) || !Number.isInteger(parsedAge) || parsedAge < 8 || parsedAge > 95) {
    errors.age = 'Enter a valid age between 8 and 95.';
  }

  if (!data.trackId) {
    errors.trackId = 'Select a course.';
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Enter a valid phone number (at least 7 digits).';
  }

  if (data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function AdmissionsForm({
  formData,
  onChange,
  onResetDraft,
  onSubmitApplication,
  lastSavedAt,
  latestSubmission,
  onClearSubmission,
  onViewApplications,
}: AdmissionsFormProps) {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const panelTopRef = useRef<HTMLDivElement>(null);

  const selectedTrack = useMemo(() => getTrackById(formData.trackId), [formData.trackId]);
  const strength = useMemo(() => getPasswordStrength(formData.password), [formData.password]);
  const passwordsMatch =
    formData.confirmPassword.length > 0 && formData.password === formData.confirmPassword;

  const scrollToFormTop = () => {
    panelTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearFieldError = (field: keyof ApplicationFormData) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const formErrors = validateForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
    onSubmitApplication(formData);
    scrollToFormTop();
  };

  const fieldClass = (hasError?: boolean) =>
    `w-full h-11 px-3.5 rounded-lg border text-[15px] text-slate-900 bg-white placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 focus:border-red-600 focus:ring-red-100'
        : 'border-slate-300 focus:border-[#245096] focus:ring-[#245096]/15'
    }`;

  const renderError = (field: keyof ApplicationFormData) => {
    const message = errors[field];
    if (!message) return null;
    return (
      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </p>
    );
  };

  if (latestSubmission) {
    const submittedTrack = getTrackById(latestSubmission.trackId);

    return (
      <section id="apply" ref={panelTopRef} className="scroll-mt-20 py-16 lg:py-20 bg-[#F7F8FA]">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <div className="print-receipt bg-white rounded-xl border border-slate-200 p-7 sm:p-10 space-y-8">
            <div className="space-y-3 border-b border-slate-200 pb-7">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#245096]">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Registration submitted</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-slate-900 tracking-tight">
                Thank you, {latestSubmission.fullName}.
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600 max-w-xl">
                Your Dreamers Academy registration has been saved locally in this browser. For your
                privacy, your password is never stored or included in receipts.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
              <div className="space-y-1">
                <dt className="text-slate-500">Reference ID</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {latestSubmission.referenceId}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-slate-500">Submitted on</dt>
                <dd className="text-slate-900 tabular-nums">
                  {formatShortDate(latestSubmission.submittedAt)} ·{' '}
                  {formatTime(latestSubmission.submittedAt)}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-slate-500">Full Name</dt>
                <dd className="text-slate-900 font-medium">{latestSubmission.fullName}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-slate-500">Age</dt>
                <dd className="text-slate-900 tabular-nums">{latestSubmission.age} years</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-slate-500">Course</dt>
                <dd className="text-slate-900 font-medium">{submittedTrack.title}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-slate-500">Email Address</dt>
                <dd className="text-slate-900">{latestSubmission.email}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-slate-500">Phone Number</dt>
                <dd className="text-slate-900 tabular-nums">{latestSubmission.phone}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-slate-500">Password</dt>
                <dd className="text-slate-700">Verified (not stored locally)</dd>
              </div>
            </dl>

            <div className="no-print pt-5 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => downloadReceipt(latestSubmission)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#245096] hover:bg-[#1B3D75] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Receipt</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={onViewApplications}
                className="h-11 px-4 text-sm font-medium text-[#245096] hover:text-[#1B3D75] underline underline-offset-4 cursor-pointer"
              >
                View Saved Applications
              </button>

              <button
                type="button"
                onClick={onClearSubmission}
                className="ml-auto h-11 px-4 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Submit Another
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" ref={panelTopRef} className="scroll-mt-20 py-16 lg:py-20 bg-[#F7F8FA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-[13px] font-medium text-slate-500">Registration Form</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Dreamers Academy enrollment
            </h2>
          </div>

          <div className="flex items-center gap-4 text-[13px] text-slate-500">
            <span className="tabular-nums">
              {lastSavedAt ? `Draft saved · ${formatTime(lastSavedAt)}` : 'Autosaves locally (except password)'}
            </span>
            {lastSavedAt && (
              <button
                type="button"
                onClick={() => {
                  setErrors({});
                  onResetDraft();
                }}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Draft</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Selected Course Summary Rail */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500">Selected Course</p>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-semibold text-slate-900 leading-snug">
                  {selectedTrack.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{selectedTrack.description}</p>
              </div>
              <dl className="pt-4 border-t border-slate-200 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Age Group</dt>
                  <dd className="text-slate-900 tabular-nums">{selectedTrack.ageRange}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="text-slate-900 tabular-nums">{selectedTrack.duration}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Weekly Commitment</dt>
                  <dd className="text-slate-900 tabular-nums">{selectedTrack.weeklyHours}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Lead Mentor</dt>
                  <dd className="text-slate-900">{selectedTrack.mentor}</dd>
                </div>
                <div className="pt-2.5 border-t border-slate-200 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500">Tuition</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {selectedTrack.tuition}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-2 text-[13px] text-slate-500 leading-relaxed">
              <p className="font-medium text-slate-700">Privacy note</p>
              <p>
                Registration details stay saved in this browser only. Passwords are validated in
                memory and never written to browser storage, receipts, or CSV exports.
              </p>
            </div>
          </aside>

          {/* Main Registration Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-9 space-y-6"
          >
            <div className="space-y-1 border-b border-slate-100 pb-5">
              <h3 className="font-display text-2xl font-semibold text-slate-900">
                Student details
              </h3>
              <p className="text-sm text-slate-600">
                Fill in all fields below to complete your Dreamers Academy registration.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={(e) => {
                    onChange({ fullName: e.target.value });
                    clearFieldError('fullName');
                  }}
                  placeholder="Md Hassan Ali"
                  className={fieldClass(Boolean(errors.fullName))}
                />
                {renderError('fullName')}
              </div>

              <div>
                <label htmlFor="age" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Age <span className="text-red-600">*</span>
                </label>
                <input
                  id="age"
                  type="number"
                  inputMode="numeric"
                  min={8}
                  max={95}
                  value={formData.age}
                  onChange={(e) => {
                    onChange({ age: e.target.value });
                    clearFieldError('age');
                  }}
                  placeholder="15"
                  className={`${fieldClass(Boolean(errors.age))} tabular-nums`}
                />
                {renderError('age')}
              </div>

              <div>
                <label htmlFor="course" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Course <span className="text-red-600">*</span>
                </label>
                <select
                  id="course"
                  value={formData.trackId}
                  onChange={(e) => {
                    onChange({ trackId: e.target.value as ApplicationFormData['trackId'] });
                    clearFieldError('trackId');
                  }}
                  className={fieldClass(Boolean(errors.trackId))}
                >
                  {PROGRAM_TRACKS.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.title} ({track.tuition})
                    </option>
                  ))}
                </select>
                {renderError('trackId')}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => {
                    onChange({ email: e.target.value });
                    clearFieldError('email');
                  }}
                  placeholder="name@example.com"
                  className={fieldClass(Boolean(errors.email))}
                />
                {renderError('email')}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => {
                    onChange({ phone: e.target.value });
                    clearFieldError('phone');
                  }}
                  placeholder="+880 1XXX-XXXXXX"
                  className={`${fieldClass(Boolean(errors.phone))} tabular-nums`}
                />
                {renderError('phone')}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Password <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={(e) => {
                      onChange({ password: e.target.value });
                      clearFieldError('password');
                      if (errors.confirmPassword && e.target.value === formData.confirmPassword) {
                        clearFieldError('confirmPassword');
                      }
                    }}
                    placeholder="At least 8 characters"
                    className={`${fieldClass(Boolean(errors.password))} pr-11`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {formData.password && !errors.password && (
                  <p className="mt-1.5 text-[12px] text-slate-500">
                    Strength:{' '}
                    <span
                      className={
                        strength.score >= 3
                          ? 'text-[#245096] font-medium'
                          : strength.score === 2
                            ? 'text-amber-700 font-medium'
                            : 'text-red-700 font-medium'
                      }
                    >
                      {strength.label}
                    </span>
                  </p>
                )}
                {renderError('password')}
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Confirm Password <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={(e) => {
                      onChange({ confirmPassword: e.target.value });
                      clearFieldError('confirmPassword');
                    }}
                    placeholder="Re-enter your password"
                    className={`${fieldClass(Boolean(errors.confirmPassword))} pr-11`}
                  />
                  <button
                    type="button"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {passwordsMatch && !errors.confirmPassword && (
                  <p className="mt-1.5 flex items-center gap-1 text-[12px] text-[#245096] font-medium">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Passwords match</span>
                  </p>
                )}
                {renderError('confirmPassword')}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500">All fields marked * are required</span>

              <button
                type="submit"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#245096] hover:bg-[#1B3D75] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245096]"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Submit Registration</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
