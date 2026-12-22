import heroCampusImg from '../assets/images/hero_dreamers_campus_1797656324414.jpg';
import programStemImg from '../assets/images/program_stem_robotics_1797656324527.jpg';
import programDesignImg from '../assets/images/program_design_coding_1797656324892.jpg';
import programPythonImg from '../assets/images/program_python_coding_1797829948939.jpg';
import {
  ApplicationFormData,
  ProgramTrack,
  SubmittedApplication,
} from '../types/academy';

export const HERO_CAMPUS_IMAGE = heroCampusImg;

export const PROGRAM_TRACKS: ProgramTrack[] = [
  {
    id: 'stem-robotics',
    index: '01',
    title: 'Robotics & Hardware Lab',
    shortTitle: 'Robotics Lab',
    subtitle: 'Sensors, circuits & smart machines',
    description:
      'Live guided classes teaching Arduino, sensors, logic circuits, and hands-on engineering projects built from home.',
    ageRange: 'Ages 10–16',
    duration: '14 weeks',
    weeklyHours: '2 live classes / wk',
    tuition: '৳4,500 / mo',
    mentor: 'Tanvir Ahmed',
    image: programStemImg,
    imageAlt: 'Student assembling an aluminum educational robot prototype beside a circuit diagram notebook',
    highlights: ['Arduino & sensor kits', 'Guided hardware debugging', 'Live project demo day'],
  },
  {
    id: 'design-coding',
    index: '02',
    title: 'Web & App Development',
    shortTitle: 'Web & App Dev',
    subtitle: 'HTML, CSS, JavaScript & React',
    description:
      'Teens learn real-world coding fundamentals by designing and launching interactive websites, games, and portfolio apps.',
    ageRange: 'Ages 12–17',
    duration: '16 weeks',
    weeklyHours: '2 live classes / wk',
    tuition: '৳4,000 / mo',
    mentor: 'Nadia Rahman',
    image: programDesignImg,
    imageAlt: 'Minimalist student desk by a window showing a laptop wireframe and dot-grid sketchbook',
    highlights: ['Responsive web design', 'JavaScript logic & games', 'Publish live on GitHub'],
  },
  {
    id: 'debate-leadership',
    index: '03',
    title: 'Python & Problem Solving',
    shortTitle: 'Python Coding',
    subtitle: 'Algorithms, data & AI foundations',
    description:
      'Small live batches helping young coders master Python syntax, creative automation, and competitive thinking.',
    ageRange: 'Ages 11–16',
    duration: '12 weeks',
    weeklyHours: '2 live classes / wk',
    tuition: '৳3,800 / mo',
    mentor: 'Farhan Hossain',
    image: programPythonImg,
    imageAlt: 'Teenage student smiling while coding Python on a laptop beside a flowchart notebook',
    highlights: ['Core Python programming', 'Math & logic puzzles', 'Mini AI & data projects'],
  },
  {
    id: 'creative-writing',
    index: '04',
    title: 'Scratch & Game Design',
    shortTitle: 'Scratch & Games',
    subtitle: 'Visual coding for young creators',
    description:
      'An engaging introduction to storytelling, animation, and game mechanics designed specifically for curious beginners.',
    ageRange: 'Ages 7–11',
    duration: '10 weeks',
    weeklyHours: '2 live classes / wk',
    tuition: '৳3,200 / mo',
    mentor: 'Sadia Islam',
    highlights: ['Interactive story animation', '2D arcade game logic', 'Certificate of completion'],
  },
];

export const DEFAULT_FORM_DATA: ApplicationFormData = {
  fullName: '',
  age: '',
  trackId: 'design-coding',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export const SAMPLE_APPLICATIONS: SubmittedApplication[] = [
  {
    referenceId: 'DA-2027-4108',
    submittedAt: '2026-12-18T14:22:00.000Z',
    status: 'Submitted',
    fullName: 'Md Hassan Ali',
    age: 15,
    trackId: 'design-coding',
    email: 'hassan.ali@example.edu',
    phone: '+880 1712-345678',
    passwordConfigured: true,
  },
  {
    referenceId: 'DA-2027-4192',
    submittedAt: '2026-12-16T09:45:00.000Z',
    status: 'Under Review',
    fullName: 'Amina Farooq',
    age: 13,
    trackId: 'stem-robotics',
    email: 'amina.farooq@example.edu',
    phone: '+880 1819-204889',
    passwordConfigured: true,
  },
  {
    referenceId: 'DA-2027-4235',
    submittedAt: '2026-12-14T18:10:00.000Z',
    status: 'Accepted',
    fullName: 'Rafiqul Islam',
    age: 10,
    trackId: 'creative-writing',
    email: 'rafiqul.islam@example.edu',
    phone: '+880 1911-490112',
    passwordConfigured: true,
  },
];

export function getTrackById(trackId: string): ProgramTrack {
  return PROGRAM_TRACKS.find((track) => track.id === trackId) ?? PROGRAM_TRACKS[0];
}
