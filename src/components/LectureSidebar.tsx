import React from 'react';
import { BookOpen, CheckCircle, HelpCircle, ArrowRight, X, Sparkles } from 'lucide-react';
import { PersuasionAnnotation } from '../types';
import { CLOSERS_ANNOTATIONS } from '../data/annotations';

interface LectureSidebarProps {
  activeAnnotation: PersuasionAnnotation | null;
  onSelectAnnotation: (annotation: PersuasionAnnotation | null) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const LectureSidebar: React.FC<LectureSidebarProps> = ({
  activeAnnotation,
  onSelectAnnotation,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white border-l border-slate-200 shadow-2xl z-50 flex flex-col transition-all duration-300">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-400" />
          <div>
            <h3 className="font-bold text-base">Lecture Mode: CLOSERS & Affordance</h3>
            <p className="text-xs text-slate-300">Persuasive Technology Case Study Analysis</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        
        {/* Selected Annotation Focused View */}
        {activeAnnotation ? (
          <div className="bg-white rounded-xl p-4 border-2 border-teal-500 shadow-sm space-y-3 relative">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold ${activeAnnotation.colorClass}`}>
                  {activeAnnotation.id}
                </span>
                <div>
                  <span className="text-xs font-mono font-bold text-teal-700 tracking-wider uppercase">
                    [{activeAnnotation.letter}] {activeAnnotation.categoryName}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 leading-tight">
                    {activeAnnotation.title}
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectAnnotation(null)}
                className="text-xs text-slate-400 hover:text-slate-600 underline"
              >
                View All
              </button>
            </div>

            {/* Target Element */}
            <div className="text-xs bg-slate-100 p-2 rounded-lg text-slate-700 font-medium">
              📍 <strong>Applied Element:</strong> {activeAnnotation.targetElement}
            </div>

            {/* Before vs After Comparison */}
            <div className="grid grid-cols-1 gap-2 pt-1 text-xs">
              <div className="bg-red-50 border border-red-200 p-2.5 rounded-lg text-red-950">
                <span className="font-bold text-red-700 block mb-1">❌ BEFORE (Default Cart):</span>
                <p>{activeAnnotation.beforeText}</p>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-emerald-950">
                <span className="font-bold text-emerald-800 block mb-1">✅ AFTER (CLOSERS Redesign):</span>
                <p>{activeAnnotation.afterText}</p>
              </div>
            </div>

            {/* Psychological Mechanism */}
            <div className="bg-teal-50 border border-teal-200 p-3 rounded-lg space-y-1">
              <div className="flex items-center gap-1.5 text-teal-900 font-bold text-xs">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>Psychological Mechanism:</span>
              </div>
              <p className="text-xs text-teal-950 leading-relaxed font-normal">
                {activeAnnotation.psychologicalMechanism}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-teal-600 flex-shrink-0" />
            <span>Click any numbered badge on the cart preview to inspect its psychological mechanism.</span>
          </div>
        )}

        {/* List of All 8 Principles */}
        <div className="space-y-2">
          <h4 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
            All 9 Persuasive & Ethics Annotations
          </h4>

          <div className="space-y-2">
            {CLOSERS_ANNOTATIONS.map((ann) => {
              const isSelected = activeAnnotation?.id === ann.id;
              return (
                <button
                  key={ann.id}
                  type="button"
                  onClick={() => onSelectAnnotation(ann)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-teal-50 border-teal-500 ring-1 ring-teal-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 mt-0.5 ${ann.colorClass}`}>
                    {ann.id}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold font-mono text-teal-700">
                        [{ann.letter}] {ann.categoryName}
                      </span>
                      {isSelected && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
                    </div>
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {ann.targetElement}
                    </p>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {ann.afterText}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-200 bg-white text-center">
        <p className="text-[11px] text-slate-500">
          Haneeza Persuasive E-Commerce Case Study • CLOSERS Framework
        </p>
      </div>
    </div>
  );
};
