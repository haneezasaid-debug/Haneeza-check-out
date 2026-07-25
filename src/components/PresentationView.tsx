import React, { useState } from 'react';
import { CartItem, PersuasionAnnotation } from '../types';
import { CLOSERS_ANNOTATIONS } from '../data/annotations';
import { CartAfter } from './CartAfter';
import { GaverGridCard } from './GaverGridCard';
import { ChevronLeft, ChevronRight, Sparkles, BookOpen, Layers, ArrowLeftRight, Grid2X2 } from 'lucide-react';

interface PresentationViewProps {
  item: CartItem;
  onQuantityChange: (qty: number) => void;
  onRemove: () => void;
  onCheckout: () => void;
  activePointId: number;
  onSelectPoint: (id: number) => void;
  onSwitchToCartView: () => void;
}

export const PresentationView: React.FC<PresentationViewProps> = ({
  item,
  onQuantityChange,
  onRemove,
  onCheckout,
  activePointId,
  onSelectPoint,
  onSwitchToCartView,
}) => {
  const [showGaverGridModal, setShowGaverGridModal] = useState<boolean>(false);

  const activeAnnotation: PersuasionAnnotation =
    CLOSERS_ANNOTATIONS.find((a) => a.id === activePointId) || CLOSERS_ANNOTATIONS[0];

  const handlePrev = () => {
    const nextId = activePointId > 1 ? activePointId - 1 : CLOSERS_ANNOTATIONS.length;
    onSelectPoint(nextId);
  };

  const handleNext = () => {
    const nextId = activePointId < CLOSERS_ANNOTATIONS.length ? activePointId + 1 : 1;
    onSelectPoint(nextId);
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden max-w-7xl mx-auto my-2">
      
      {/* Top Header Track (Matching Screenshot Header) */}
      <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono font-bold tracking-widest text-teal-400 uppercase flex items-center gap-2">
            <span>E-COMMERCE RETAIL • SHOPPING CART LANE • PERSUASIVE SURFACE ANALYSIS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5 flex items-center gap-2 flex-wrap">
            <span>Haneeza Modest Activewear</span>
            <span className="text-xs bg-teal-950 text-teal-300 font-bold px-2.5 py-1 rounded-full border border-teal-700/80 font-mono shadow-sm">
              CLOSERS Framework + Affordance Principles
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
            Not every persuasive surface is a complex application; an e-commerce cart is a high-intent decision surface where subtle micro-framing and visual affordances dramatically alter conversion momentum, trust, and final checkout commitment.
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchToCartView}
          className="px-4 py-2 bg-[#21B8C9] hover:bg-teal-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer border border-teal-300"
        >
          <ArrowLeftRight className="w-4 h-4" />
          <span>Switch to Interactive Split Cart</span>
        </button>
      </div>

      {/* CLICK POINTS SELECTION BAR (Matching Screenshot "CLICK POINTS, SELECT TO UNFOLD") */}
      <div className="px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-300 tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>CLICK POINTS, SELECT TO UNFOLD:</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {CLOSERS_ANNOTATIONS.map((point) => {
            const isSelected = point.id === activePointId;
            const isAffordance = point.letter === 'A';
            return (
              <button
                key={point.id}
                type="button"
                onClick={() => onSelectPoint(point.id)}
                className={`px-2.5 h-9 sm:h-10 rounded-xl font-bold font-mono text-xs sm:text-sm flex items-center justify-center gap-1 transition-all cursor-pointer border ${
                  isSelected
                    ? isAffordance
                      ? 'bg-teal-400 text-slate-950 border-teal-200 shadow-lg scale-105 ring-2 ring-teal-300 font-black'
                      : 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg scale-105 ring-2 ring-amber-400/50 font-black'
                    : isAffordance
                    ? 'bg-teal-950/80 hover:bg-teal-900 text-teal-300 border-teal-700/80'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                }`}
                title={`Point ${point.id}: [${point.letter}] ${point.title}`}
              >
                <span>{point.id}</span>
                <span className="text-[10px] opacity-80">[{point.letter}]</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN TWO-COLUMN PRESENTATION SURFACE (Left Mockup + Right Analysis Slide) */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-slate-950/60">
        
        {/* LEFT COLUMN: Phone Frame with Hotspot Badges (5/12) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="text-xs font-mono font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-teal-400" />
            <span>Persuasive Surface Canvas (Haneeza Cart)</span>
          </div>

          {/* Device Mockup Shell - Fixed Mobile Dimensions (360px x 680px) */}
          <div className="relative w-[360px] max-w-full h-[680px] bg-slate-900 rounded-[2.5rem] p-3 border-4 border-slate-800 shadow-2xl flex flex-col">
            {/* Phone Notch / Speaker */}
            <div className="w-24 h-3.5 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center flex-shrink-0">
              <div className="w-3 h-1 bg-slate-700 rounded-full" />
            </div>

            {/* Rendered Cart Surface */}
            <div className="relative flex-1 bg-slate-100 text-slate-800 rounded-[1.75rem] overflow-y-auto border border-slate-200 custom-scrollbar">
              <CartAfter
                item={item}
                onQuantityChange={onQuantityChange}
                onRemove={onRemove}
                onCheckout={onCheckout}
                isLectureMode={true}
                activeAnnotationId={activePointId}
                onSelectAnnotation={(ann) => onSelectPoint(ann.id)}
              />
            </div>

            {/* Bottom Home Indicator */}
            <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-2 flex-shrink-0" />
          </div>
        </div>

        {/* RIGHT COLUMN: Slide Analysis Panel (7/12) */}
        <div className="lg:col-span-7 space-y-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative">
          
          {/* Active Point Number Header & Tags */}
          <div className="space-y-3 border-b border-slate-800 pb-5">
            {activeAnnotation.letter === 'A' && (
              <div className="bg-gradient-to-r from-teal-950 via-teal-900 to-slate-900 border border-teal-500/80 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-teal-200 font-medium shadow-md">
                <span className="p-1 bg-teal-400 text-slate-950 rounded-lg font-black font-mono text-xs flex-shrink-0 mt-0.5">
                  AFFORDANCE
                </span>
                <div className="space-y-1">
                  <p className="font-bold text-teal-100">
                    Affordance Principle (Point 8): Visible Promo Code & Primary CTA Signifiers
                  </p>
                  <p className="text-[11px] text-teal-300/90 leading-normal">
                    Having the promo code field and 1-tap chip ("HANEEZA10") directly visible and available converts a traditionally <em>Hidden Affordance</em> (buried behind collapsed accordion links) into a <em>Perceptible Affordance</em> under Gaver's 1991 Grid (Available + Signified).
                  </p>
                </div>
              </div>
            )}

            {activeAnnotation.id === 9 && (
              <div className="bg-gradient-to-r from-amber-950 via-amber-900 to-slate-900 border border-amber-500/80 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-amber-200 font-medium shadow-md">
                <span className="p-1 bg-amber-400 text-slate-950 rounded-lg font-black font-mono text-xs flex-shrink-0 mt-0.5">
                  ETHICS
                </span>
                <div className="space-y-1">
                  <p className="font-bold text-amber-100">
                    Ethics & Legal Implications (Point 9): Transparent Persuasion vs. Manipulative Dark Patterns
                  </p>
                  <p className="text-[11px] text-amber-200/90 leading-normal">
                    Evaluates the legal boundary between persuasive choice architecture and unlawful manipulation under FTC Dark Pattern Policy (2022) and EU Digital Services Act (DSA Art. 25).
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg font-mono shadow-md ${
                activeAnnotation.letter === 'A'
                  ? 'bg-teal-400 text-slate-950 ring-2 ring-teal-200'
                  : 'bg-amber-500 text-slate-950'
              }`}>
                {activeAnnotation.id}
              </span>
              
              {/* System Tag */}
              <span className="bg-red-950/90 text-red-300 border border-red-800/80 text-xs font-mono font-bold px-2.5 py-1 rounded-lg">
                {activeAnnotation.systemTag}
              </span>

              {/* Framing Tag */}
              <span className="bg-amber-950/80 text-amber-300 border border-amber-800/80 text-xs font-mono font-medium px-2.5 py-1 rounded-lg">
                {activeAnnotation.framingTag}
              </span>

              {/* CLOSERS Letter Tag */}
              <span className="bg-teal-950/90 text-teal-300 border border-teal-800/80 text-xs font-mono font-bold px-2.5 py-1 rounded-lg">
                [{activeAnnotation.letter}] {activeAnnotation.categoryName}
              </span>
            </div>

            <h2 className="text-2xl font-black text-white leading-tight tracking-tight">
              {activeAnnotation.title}
            </h2>
          </div>

          {/* Section 1: ON SCREEN */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono font-extrabold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
              <span>ON SCREEN:</span>
            </div>
            <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl font-mono text-xs sm:text-sm text-teal-300 font-semibold shadow-inner">
              {activeAnnotation.onScreenText}
            </div>
          </div>

          {/* Section 2: WHY IT WORKS */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono font-extrabold text-teal-400 uppercase tracking-widest flex items-center gap-1.5">
              <span>WHY IT WORKS:</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-normal bg-slate-950/40 p-4 rounded-xl border border-slate-800/60">
              {activeAnnotation.whyItWorks}
            </p>
          </div>

          {/* Section 3: EVIDENCE & BEHAVIORAL THEORY */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono font-extrabold text-indigo-400 uppercase tracking-widest flex items-center justify-between">
              <span>EVIDENCE & BEHAVIORAL THEORY:</span>
              <button
                type="button"
                onClick={() => setShowGaverGridModal(!showGaverGridModal)}
                className="text-[10px] bg-teal-950 text-teal-300 border border-teal-700/80 px-2 py-0.5 rounded font-mono hover:bg-teal-900 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Grid2X2 className="w-3 h-3 text-teal-400" />
                <span>{showGaverGridModal ? 'Hide Gaver Matrix' : 'View Gaver 2x2 Matrix'}</span>
              </button>
            </div>
            <div className="bg-indigo-950/40 border border-indigo-900/60 p-4 rounded-xl text-xs sm:text-sm text-indigo-200 leading-relaxed font-normal">
              {activeAnnotation.evidenceText}
            </div>
          </div>

          {/* Render Gaver's 1991 Grid 2x2 Matrix Card directly when Point 8 is active or toggled */}
          {(activeAnnotation.letter === 'A' || activeAnnotation.id === 8 || showGaverGridModal) && (
            <div className="pt-2">
              <GaverGridCard />
            </div>
          )}

          {/* Point Step Navigation Bar (Matching Screenshot Bottom Navigation) */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-slate-700"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Point</span>
            </button>

            <span className="text-xs font-mono font-semibold text-slate-400">
              Point {activeAnnotation.id} of {CLOSERS_ANNOTATIONS.length}
            </span>

            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-slate-700"
            >
              <span>Next Point</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Footer Surface Bar */}
      <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
        <span>← Prev surface (Cart Baseline)</span>
        <span className="text-teal-400 font-bold">Haneeza Persuasive Deck View</span>
        <span>Next surface (Checkout Step) →</span>
      </div>

    </div>
  );
};
