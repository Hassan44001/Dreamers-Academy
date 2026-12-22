import { ArrowUpRight, Rocket } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { getTrackById } from '../data/programs';
import { TrackId } from '../types/academy';

interface LearningToolsSectionProps {
  onSelectCourse: (trackId: TrackId) => void;
}

interface ToolNode {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  description: string;
  trackId: TrackId;
  accentColor: string;
  // Percentage coordinates inside the desktop hub canvas (center is 50, 50)
  x: number;
  y: number;
  renderBadge: () => ReactNode;
}

const TOOL_NODES: ToolNode[] = [
  {
    id: 'wix',
    name: 'Wix Studio',
    shortLabel: 'WiX',
    category: 'Visual Web Design',
    description: 'Students prototype layouts, color hierarchy, and multi-page sites before writing production code.',
    trackId: 'design-coding',
    accentColor: '#141414',
    x: 31,
    y: 19,
    renderBadge: () => (
      <span className="font-extrabold text-[17px] tracking-tight text-slate-900 select-none">
        WiX
      </span>
    ),
  },
  {
    id: 'app-inventor',
    name: 'MIT App Inventor',
    shortLabel: 'App Inventor',
    category: 'Android App Building',
    description: 'Build real Android apps with blocks, phone sensors, and interactive screens testable on a device.',
    trackId: 'design-coding',
    accentColor: '#34A853',
    x: 50,
    y: 12,
    renderBadge: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-[11px] font-bold text-slate-900 tracking-tight">android</span>
        <span className="text-[9px] font-medium text-[#16A34A] mt-0.5">app inventor</span>
      </div>
    ),
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    shortLabel: 'Bootstrap',
    category: 'Responsive UI Grids',
    description: 'Master responsive columns, spacing systems, and mobile-first layouts across screens.',
    trackId: 'design-coding',
    accentColor: '#6F42C1',
    x: 71,
    y: 23,
    renderBadge: () => (
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#5B3B8C] text-white font-bold text-lg select-none">
        B
      </span>
    ),
  },
  {
    id: 'arduino',
    name: 'Arduino',
    shortLabel: 'Arduino',
    category: 'Robotics & Electronics',
    description: 'Wire LEDs, ultrasonic sensors, and motors while coding microcontrollers for smart hardware projects.',
    trackId: 'stem-robotics',
    accentColor: '#00878F',
    x: 82,
    y: 50,
    renderBadge: () => (
      <div className="flex flex-col items-center gap-0.5 select-none">
        <svg viewBox="0 0 44 20" className="w-9 h-4 text-[#00878F]" fill="none" stroke="currentColor" strokeWidth="3">
          <circle cx="13" cy="10" r="7" />
          <circle cx="31" cy="10" r="7" />
          <path d="M10 10h6M28 10h6M31 7v6" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span className="text-[8px] font-extrabold tracking-wider text-[#00878F]">ARDUINO</span>
      </div>
    ),
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    shortLabel: 'HTML & CSS',
    category: 'Core Web Languages',
    description: 'Write clean semantic markup and modern CSS styling to publish portfolio sites on GitHub Pages.',
    trackId: 'design-coding',
    accentColor: '#E44D26',
    x: 68,
    y: 80,
    renderBadge: () => (
      <div className="flex items-center gap-1 select-none">
        <span className="inline-flex items-center justify-center w-6 h-7 rounded bg-[#E44D26] text-white font-extrabold text-[11px]">
          5
        </span>
        <span className="inline-flex items-center justify-center w-6 h-7 rounded bg-[#264DE4] text-white font-extrabold text-[11px]">
          3
        </span>
      </div>
    ),
  },
  {
    id: 'python',
    name: 'Python',
    shortLabel: 'Python',
    category: 'Logic & Problem Solving',
    description: 'Learn loops, functions, mini games, and foundational data skills using clean, readable Python.',
    trackId: 'debate-leadership',
    accentColor: '#245096',
    x: 34,
    y: 81,
    renderBadge: () => (
      <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
        <path
          d="M17.8 4c-6.8 0-6.4 3-6.4 3v3.1h6.6v1H9s-4.5-.5-4.5 6.5 3.9 6.7 3.9 6.7h2.3v-3.2s-.1-3.9 3.8-3.9h6.5s3.6.1 3.6-3.5V7.7S25.2 4 17.8 4zm-3.6 2.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          fill="#245096"
        />
        <path
          d="M18.2 32c6.8 0 6.4-3 6.4-3v-3.1H18v-1h9s4.5.5 4.5-6.5-3.9-6.7-3.9-6.7h-2.3v3.2s.1 3.9-3.8 3.9H15s-3.6-.1-3.6 3.5v6.1S10.8 32 18.2 32zm3.6-2.1a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"
          fill="#F0A01B"
        />
      </svg>
    ),
  },
  {
    id: 'scratch',
    name: 'Scratch Jr',
    shortLabel: 'Scratch Jr',
    category: 'Creative Coding for Kids',
    description: 'Young learners snap visual code blocks together to animate stories and build playful 2D games.',
    trackId: 'creative-writing',
    accentColor: '#F0A01B',
    x: 20,
    y: 68,
    renderBadge: () => (
      <span className="font-extrabold text-[11px] tracking-tight text-[#E98A15] border-2 border-[#1E74D0] rounded-md px-1.5 py-0.5 select-none">
        SCRATCH
      </span>
    ),
  },
  {
    id: 'sublime',
    name: 'Sublime Text',
    shortLabel: 'Code Editor',
    category: 'Fast Text & Code Editing',
    description: 'Practice writing, organizing, and debugging real project files in a clean lightweight code editor.',
    trackId: 'design-coding',
    accentColor: '#FF9800',
    x: 18,
    y: 42,
    renderBadge: () => (
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#333333] text-[#FF9800] font-extrabold text-xl select-none">
        S
      </span>
    ),
  },
];

export function LearningToolsSection({ onSelectCourse }: LearningToolsSectionProps) {
  const [activeId, setActiveId] = useState<string>('python');
  const activeTool = TOOL_NODES.find((node) => node.id === activeId) ?? TOOL_NODES[0];
  const linkedTrack = getTrackById(activeTool.trackId);

  return (
    <section id="tools" className="bg-[#F8FAFC] border-t border-slate-200/80 py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0D1333]">
            Best Online Learning Experience
          </h2>
          <p className="text-[15px] leading-relaxed text-slate-600">
            Select any tool below to see how students build real websites, apps, games, and robots
            in our live online batches.
          </p>
        </div>

        {/* Desktop Radial Hub-and-Spoke Diagram */}
        <div className="hidden md:block relative max-w-[780px] mx-auto aspect-[16/10] mb-8">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {TOOL_NODES.map((node) => {
              const isActive = node.id === activeTool.id;
              return (
                <line
                  key={node.id}
                  x1="50"
                  y1="50"
                  x2={node.x}
                  y2={node.y}
                  stroke={isActive ? '#1E74D0' : '#CBD5E1'}
                  strokeWidth={isActive ? '0.65' : '0.45'}
                  strokeDasharray={isActive ? '1.6 1.2' : '1.4 1.6'}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          {/* Center Dreamers Academy Rocket Hub */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-white border border-slate-200 shadow-sm flex flex-col items-center justify-center gap-1 select-none"
            aria-label="Dreamers Academy Hub"
          >
            <div className="relative flex items-center justify-center">
              <span className="text-5xl font-extrabold leading-none text-[#1E74D0]">D</span>
              <Rocket
                className="w-5 h-5 text-[#F0A01B] absolute -top-0.5 -right-2 rotate-12"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </div>
            <span className="text-[10px] font-semibold text-slate-500">Live Studio</span>
          </div>

          {/* Outer Tool Nodes */}
          {TOOL_NODES.map((node) => {
            const isActive = node.id === activeTool.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                aria-pressed={isActive}
                aria-label={`Inspect ${node.name}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[88px] h-[88px] rounded-full bg-white flex flex-col items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245096] ${
                  isActive
                    ? 'border-2 border-[#1E74D0] shadow-md scale-105'
                    : 'border border-slate-200 shadow-sm hover:border-slate-300'
                }`}
              >
                {node.renderBadge()}
              </button>
            );
          })}
        </div>

        {/* Mobile Grid Fallback */}
        <div className="md:hidden grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {TOOL_NODES.map((node) => {
            const isActive = node.id === activeTool.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                aria-pressed={isActive}
                className={`p-4 rounded-xl bg-white flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-2 border-[#1E74D0]'
                    : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="h-9 flex items-center justify-center">{node.renderBadge()}</div>
                <span className="text-xs font-medium text-slate-700">{node.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Strip */}
        <div className="max-w-[780px] mx-auto pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <p className="text-[13px] font-medium text-[#1E74D0]">
              {activeTool.name} <span aria-hidden="true">·</span> {activeTool.category}
            </p>
            <p className="text-[15px] leading-relaxed text-slate-700">
              {activeTool.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectCourse(linkedTrack.id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#245096] hover:text-[#1B3D75] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Try {linkedTrack.shortTitle}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
