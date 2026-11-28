import React, { useRef, useState } from 'react';

interface Chapter {
  id: string;
  number: string;
  title: string;
  startSec: number;
  timeLabel: string;
  summary: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: 'identity',
    number: '01',
    title: 'Identity & Overview',
    startSec: 0,
    timeLabel: '0:00',
    summary: 'Core pillars across Smart Factory, VR/MR & AI evaluation',
  },
  {
    id: 'delivery',
    number: '02',
    title: 'Delivery Pipeline',
    startSec: 6.5,
    timeLabel: '0:06',
    summary: 'Scope, Coordinate, Implement & Measure workflow',
  },
  {
    id: 'expertise',
    number: '03',
    title: 'Core Expertise',
    startSec: 13.3,
    timeLabel: '0:13',
    summary: 'Domain capabilities & 8 skills for AI-era delivery',
  },
  {
    id: 'cases',
    number: '04',
    title: 'Case Studies',
    startSec: 20.6,
    timeLabel: '0:21',
    summary: '5 documented frameworks & portfolio demonstrations',
  },
  {
    id: 'experience',
    number: '05',
    title: 'Track Record',
    startSec: 29.0,
    timeLabel: '0:29',
    summary: 'Panasonic Industrial Devices, Outlier AI & 10 core tools',
  },
  {
    id: 'connect',
    number: '06',
    title: 'Direct Connect',
    startSec: 35.8,
    timeLabel: '0:36',
    summary: 'Remote freelance & task-based collaboration channels',
  },
];

export default function ShowreelPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    let idx = 0;
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (t >= CHAPTERS[i].startSec) {
        idx = i;
      }
    }
    setActiveChapterIdx(idx);
  };

  const jumpToChapter = (index: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = CHAPTERS[index].startSec;
    setActiveChapterIdx(index);
    v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  return (
    <div className="space-y-6">
      {/* Cinema Frame */}
      <div className="relative rounded-2xl overflow-hidden bg-[#0F1E2E] border border-slate-800 shadow-2xl">
        {/* Top subtle studio status bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0F1E2E] border-b border-slate-800 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span>GILBERT &bull; PORTFOLIO SHOWREEL (1080p HD &bull; 0:42)</span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-slate-400">
            <span>
              Chapter {CHAPTERS[activeChapterIdx].number}:{' '}
              <strong className="text-sky-400 font-semibold">
                {CHAPTERS[activeChapterIdx].title}
              </strong>
            </span>
          </div>
        </div>

        <div className="relative aspect-video bg-[#0F1E2E]">
          <video
            ref={videoRef}
            src="/media/gilbert-portfolio.mp4"
            poster="/media/gilbert-portfolio-poster.png"
            controls
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="w-full h-full object-contain bg-[#0F1E2E]"
          >
            Your browser does not support HTML5 video.
          </video>

          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play portfolio showreel"
              className="group absolute inset-0 flex items-center justify-center bg-[#0F1E2E]/25 hover:bg-[#0F1E2E]/35 transition-colors cursor-pointer focus:outline-none"
            >
              <span className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#0F1E2E]/95 text-white border border-sky-400/40 shadow-xl group-hover:scale-105 group-hover:border-sky-400 transition-transform">
                <svg
                  className="w-5 h-5 text-sky-400 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span className="text-sm font-semibold tracking-wide">
                  Play 42s Showreel
                </span>
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Chapter Selector */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-muted">
            Interactive Video Chapters &mdash; Click to jump directly
          </div>
          <a
            href="/media/gilbert-portfolio.mp4"
            download="Gilbert-Portfolio-Showreel.mp4"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-accent hover:underline"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
              />
            </svg>
            Download MP4
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`text-left rounded-xl p-4 border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-accent ${
                  isActive
                    ? 'bg-brand-navy text-white border-brand-accent shadow-md'
                    : 'bg-white text-brand-navy border-brand-border hover:border-brand-accent hover:bg-blue-50/30'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-xs font-mono font-bold ${
                      isActive ? 'text-sky-400' : 'text-brand-accent'
                    }`}
                  >
                    {ch.number} &bull; {ch.title}
                  </span>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                      isActive
                        ? 'bg-slate-800 text-teal-300'
                        : 'bg-slate-100 text-brand-muted'
                    }`}
                  >
                    {ch.timeLabel}
                  </span>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isActive ? 'text-slate-300' : 'text-brand-slate'
                  }`}
                >
                  {ch.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
