import React, { useState, useEffect } from 'react';
import { Clock, ShieldAlert, Award, Zap, ChevronRight, CheckCircle2 } from 'lucide-react';
import { SubjectId } from '../types';
import { SUBJECTS_CONFIG } from '../data/syllabusMasterData';

interface HeroSectionProps {
  masteredCount: number;
  totalTopicsCount: number;
  completedTopics: Record<string, string>;
  onStartStudy: (subjectId: SubjectId) => void;
  onOpenMockTest: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  masteredCount,
  totalTopicsCount,
  completedTopics,
  onStartStudy,
  onOpenMockTest,
}) => {
  // Live Countdown logic targeting August 8th
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-08-08T00:00:00+05:30').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const readinessPercent = Math.round((masteredCount / Math.max(1, totalTopicsCount)) * 100);

  return (
    <div className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 border border-slate-800/80 shadow-2xl mb-8 hud-grid">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Mission Header & Readiness Meter */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 border border-sky-300 text-sky-700 text-xs font-semibold tracking-wide">
            <Zap className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>MISSION AFCAT FLIGHT DECK — FOR DHRUV</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight drop-shadow-sm">
            Clear Sky, <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">High Target.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-700 max-w-xl leading-relaxed font-medium">
            Zero-to-Hero AFCAT Preparation Suite. Master every topic from scratch, solve high-yield PYQs, memorize defence facts, and ace your exam on <span className="text-amber-600 font-bold">August 8th</span>.
          </p>

          {/* Quick Call to Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onOpenMockTest}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-xs sm:text-sm tracking-wide uppercase shadow-lg shadow-amber-500/25 flex items-center space-x-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Award className="w-4 h-4" />
              <span>Take Full AFCAT Mock Test (100 Qs)</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                document.getElementById('academy-modules')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs sm:text-sm flex items-center space-x-2 transition-colors shadow-sm"
            >
              <span>Explore Zero-to-Hero Academy</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Countdown Clock & Readiness Meter */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Countdown Clock Box */}
          <div className="p-5 rounded-2xl bg-white/80 border border-slate-200 shadow-sm backdrop-blur-md">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-500" />
                <span>AFCAT Exam Countdown</span>
              </span>
              <span className="text-[11px] font-bold text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                Aug 8th Target
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: 'DAYS', value: timeLeft.days },
                { label: 'HOURS', value: timeLeft.hours },
                { label: 'MINS', value: timeLeft.minutes },
                { label: 'SECS', value: timeLeft.seconds },
              ].map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 shadow-inner">
                  <div className="font-display font-black text-xl sm:text-2xl text-slate-800">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-bold text-slate-500 tracking-wider mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Readiness Meter Gauge */}
          <div className="p-5 rounded-2xl bg-white/80 border border-slate-200 shadow-sm backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Dhruv's Exam Readiness Score
              </span>
              <span className="text-sm font-extrabold text-sky-600">
                {readinessPercent}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${readinessPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 mt-3">
              <span>Mastered {masteredCount} of {totalTopicsCount} Syllabus Modules</span>
              {readinessPercent === 100 ? (
                <span className="text-emerald-400 font-bold flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>100% EXAM READY!</span>
                </span>
              ) : (
                <span className="text-slate-400">Target: 100% Mastery</span>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
