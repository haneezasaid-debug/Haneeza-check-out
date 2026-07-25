import React from 'react';
import { ViewMode } from '../types';
import { BookOpen, Columns, Eye, Sparkles, HelpCircle, GraduationCap, MonitorPlay } from 'lucide-react';

interface HeaderNavProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  isLectureMode: boolean;
  onToggleLectureMode: () => void;
  onOpenReadmeModal: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  viewMode,
  onViewModeChange,
  isLectureMode,
  onToggleLectureMode,
  onOpenReadmeModal,
}) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Brand Identity & Title */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#21B8C9] to-teal-700 flex items-center justify-center font-black text-lg text-white shadow-sm">
                H
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-extrabold text-base tracking-tight text-white">
                    HANEEZA <span className="font-normal text-teal-400">Cart Persuasion Case Study</span>
                  </h1>
                </div>
                <p className="text-xs text-slate-400 hidden sm:block">
                  Demonstrating CLOSERS & Affordance Principles on ONE Cart Screen
                </p>
              </div>
            </div>

            {/* Readme Button Mobile */}
            <button
              type="button"
              onClick={onOpenReadmeModal}
              className="md:hidden text-xs text-teal-300 hover:text-white flex items-center gap-1 bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-700"
            >
              <HelpCircle className="w-3.5 h-3.5" /> Guide
            </button>
          </div>

          {/* Controls Bar: View Modes & Lecture Switch */}
          <div className="flex items-center flex-wrap gap-2 justify-between md:justify-end">
            
            {/* View Mode Toggle Buttons */}
            <div className="bg-slate-800/90 p-1 rounded-xl border border-slate-700/80 flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => onViewModeChange('presentation')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'presentation'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold ring-1 ring-amber-300'
                    : 'text-amber-400 hover:text-amber-300 hover:bg-slate-700/60'
                }`}
              >
                <MonitorPlay className="w-3.5 h-3.5" />
                <span>Presentation Slide Deck</span>
              </button>

              <button
                type="button"
                onClick={() => onViewModeChange('psd-audit')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'psd-audit'
                    ? 'bg-teal-400 text-slate-950 shadow-md font-extrabold ring-1 ring-teal-200'
                    : 'text-teal-300 hover:text-teal-200 hover:bg-slate-700/60'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>PSD Audit</span>
              </button>

              <button
                type="button"
                onClick={() => onViewModeChange('split')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'split'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Columns className="w-3.5 h-3.5" />
                <span>Side-by-Side</span>
              </button>

              <button
                type="button"
                onClick={() => onViewModeChange('before')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'before'
                    ? 'bg-slate-700 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>1. BEFORE</span>
              </button>

              <button
                type="button"
                onClick={() => onViewModeChange('after')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'after'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-200" />
                <span>2. AFTER</span>
              </button>
            </div>

            {/* Lecture Mode Switch */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleLectureMode}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border cursor-pointer ${
                  isLectureMode
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md ring-2 ring-amber-400/40 animate-pulse'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <GraduationCap className={`w-4 h-4 ${isLectureMode ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>Lecture Mode: <strong className={isLectureMode ? 'underline' : ''}>{isLectureMode ? 'ON' : 'OFF'}</strong></span>
              </button>

              {/* Guide Button Desktop */}
              <button
                type="button"
                onClick={onOpenReadmeModal}
                className="hidden md:flex text-xs text-slate-300 hover:text-white items-center gap-1.5 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-xl border border-slate-700 transition-colors cursor-pointer"
                title="View Framework & Psychological Analysis Guide"
              >
                <BookOpen className="w-3.5 h-3.5 text-teal-400" />
                <span>Framework Guide</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
