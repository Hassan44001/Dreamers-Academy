export type TrackId = 'stem-robotics' | 'design-coding' | 'debate-leadership' | 'creative-writing';

export type ApplicationStatus = 'Submitted' | 'Under Review' | 'Accepted' | 'Waitlisted';

export interface ProgramTrack {
  id: TrackId;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  ageRange: string;
  duration: string;
  weeklyHours: string;
  tuition: string;
  mentor: string;
  image?: string;
  imageAlt?: string;
  highlights: string[];
}

export interface ApplicationFormData {
  fullName: string;
  age: string;
  trackId: TrackId;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface SubmittedApplication {
  referenceId: string;
  submittedAt: string;
  status: ApplicationStatus;
  fullName: string;
  age: number;
  trackId: TrackId;
  email: string;
  phone: string;
  passwordConfigured: boolean;
}

export type ValidationErrors = Partial<Record<keyof ApplicationFormData, string>>;
