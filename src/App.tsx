import { useEffect, useState } from 'react';
import { AdmissionsForm } from './components/AdmissionsForm';
import { Footer } from './components/Footer';
import { GlobalCodersSection } from './components/GlobalCodersSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LearningToolsSection } from './components/LearningToolsSection';
import { PaymentPartnersStrip } from './components/PaymentPartnersStrip';
import { ProcessSection } from './components/ProcessSection';
import { ProgramsSection } from './components/ProgramsSection';
import { SubmissionsDirectory } from './components/SubmissionsDirectory';
import { DEFAULT_FORM_DATA, SAMPLE_APPLICATIONS } from './data/programs';
import {
  ApplicationFormData,
  ApplicationStatus,
  SubmittedApplication,
  TrackId,
} from './types/academy';
import {
  clearDraft,
  generateReferenceId,
  loadDraft,
  loadSubmissions,
  saveDraft,
  saveSubmissions,
} from './utils/storage';

export default function App() {
  const [formData, setFormData] = useState<ApplicationFormData>(() => loadDraft().data);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => loadDraft().savedAt);
  const [submissions, setSubmissions] = useState<SubmittedApplication[]>(() => loadSubmissions());
  const [latestSubmission, setLatestSubmission] = useState<SubmittedApplication | null>(null);
  const [hasUserEdited, setHasUserEdited] = useState(false);

  // Debounced localStorage autosave (passwords are stripped inside saveDraft).
  useEffect(() => {
    if (!hasUserEdited) return;
    const timer = window.setTimeout(() => {
      const savedIso = saveDraft(formData);
      setLastSavedAt(savedIso);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [formData, hasUserEdited]);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFormChange = (patch: Partial<ApplicationFormData>) => {
    setHasUserEdited(true);
    setFormData((prev) => ({ ...prev, ...patch }));
  };

  const handleResetDraft = () => {
    clearDraft();
    setHasUserEdited(false);
    setFormData({ ...DEFAULT_FORM_DATA });
    setLastSavedAt(null);
  };

  const handleSubmitApplication = (data: ApplicationFormData): SubmittedApplication => {
    const record: SubmittedApplication = {
      referenceId: generateReferenceId(),
      submittedAt: new Date().toISOString(),
      status: 'Submitted',
      fullName: data.fullName.trim(),
      age: Number(data.age),
      trackId: data.trackId,
      email: data.email.trim(),
      phone: data.phone.trim(),
      passwordConfigured: data.password.length >= 8,
    };

    const nextSubmissions = [record, ...submissions];
    setSubmissions(nextSubmissions);
    saveSubmissions(nextSubmissions);

    clearDraft();
    setHasUserEdited(false);
    setFormData({ ...DEFAULT_FORM_DATA });
    setLastSavedAt(null);
    setLatestSubmission(record);
    return record;
  };

  const handleSelectTrackFromShowcase = (trackId: TrackId) => {
    setLatestSubmission(null);
    handleFormChange({ trackId });
    scrollToSection('#apply');
  };

  const handleUpdateStatus = (referenceId: string, status: ApplicationStatus) => {
    const next = submissions.map((app) =>
      app.referenceId === referenceId ? { ...app, status } : app
    );
    setSubmissions(next);
    saveSubmissions(next);
  };

  const handleDeleteSubmission = (referenceId: string) => {
    const next = submissions.filter((app) => app.referenceId !== referenceId);
    setSubmissions(next);
    saveSubmissions(next);
  };

  const handleLoadSamples = () => {
    const existingIds = new Set(submissions.map((item) => item.referenceId));
    const additions = SAMPLE_APPLICATIONS.filter((sample) => !existingIds.has(sample.referenceId));
    const next = [...additions, ...submissions];
    setSubmissions(next);
    saveSubmissions(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <Header
        onApplyClick={() => {
          setLatestSubmission(null);
          scrollToSection('#apply');
        }}
        applicationCount={submissions.length}
      />

      <main className="flex-1">
        <HeroSection
          onStartApplication={() => scrollToSection('#apply')}
          hasDraft={Boolean(lastSavedAt)}
        />

        <AdmissionsForm
          formData={formData}
          onChange={handleFormChange}
          onResetDraft={handleResetDraft}
          onSubmitApplication={handleSubmitApplication}
          lastSavedAt={lastSavedAt}
          latestSubmission={latestSubmission}
          onClearSubmission={() => setLatestSubmission(null)}
          onViewApplications={() => scrollToSection('#applications')}
        />

        <ProgramsSection
          selectedTrackId={formData.trackId}
          onSelectTrack={handleSelectTrackFromShowcase}
        />

        <LearningToolsSection onSelectCourse={handleSelectTrackFromShowcase} />

        <GlobalCodersSection />

        <ProcessSection />

        <SubmissionsDirectory
          applications={submissions}
          onUpdateStatus={handleUpdateStatus}
          onDelete={handleDeleteSubmission}
          onLoadSamples={handleLoadSamples}
          onStartApplication={() => scrollToSection('#apply')}
        />
      </main>

      <PaymentPartnersStrip />

      <Footer
        onApplyClick={() => {
          setLatestSubmission(null);
          scrollToSection('#apply');
        }}
      />
    </div>
  );
}
