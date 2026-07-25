import React, { useState } from 'react';
import { INITIAL_PRODUCT } from './data/product';
import { CartItem, PersuasionAnnotation, ViewMode } from './types';
import { CLOSERS_ANNOTATIONS } from './data/annotations';
import { HeaderNav } from './components/HeaderNav';
import { CartBefore } from './components/CartBefore';
import { CartAfter } from './components/CartAfter';
import { PresentationView } from './components/PresentationView';
import { PsdAuditView } from './components/PsdAuditView';
import { LectureSidebar } from './components/LectureSidebar';
import { ReadmeModal } from './components/ReadmeModal';
import { GraduationCap, ArrowRight, RefreshCw, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';

export default function App() {
  const [cartItem, setCartItem] = useState<CartItem>(INITIAL_PRODUCT);
  const [viewMode, setViewMode] = useState<ViewMode>('presentation');
  const [isLectureMode, setIsLectureMode] = useState<boolean>(true);
  const [activeAnnotation, setActiveAnnotation] = useState<PersuasionAnnotation | null>(
    CLOSERS_ANNOTATIONS[0]
  );
  const [isReadmeModalOpen, setIsReadmeModalOpen] = useState<boolean>(false);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  // Handlers
  const handleQuantityChange = (newQty: number) => {
    setCartItem((prev) => ({ ...prev, quantity: newQty }));
  };

  const handleRemove = () => {
    alert('In this prototype, the single cart item cannot be deleted as it serves as the baseline for persuasion analysis.');
  };

  const handleResetItem = () => {
    setCartItem(INITIAL_PRODUCT);
  };

  const handleCheckout = (mode: 'before' | 'after') => {
    setCheckoutNotice(
      mode === 'after'
        ? 'Proceeding to Secure Checkout with FREE Shipping & 72 Haneeza Points!'
        : 'Proceeding to Standard Checkout...'
    );
    setTimeout(() => setCheckoutNotice(null), 3500);
  };

  const toggleLectureMode = () => {
    setIsLectureMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col antialiased">
      {/* Header Navigation */}
      <HeaderNav
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        isLectureMode={isLectureMode}
        onToggleLectureMode={toggleLectureMode}
        onOpenReadmeModal={() => setIsReadmeModalOpen(true)}
      />

      {/* Main Analysis Stage */}
      <main className={`flex-1 p-3 sm:p-6 max-w-7xl mx-auto w-full transition-all duration-300 ${
        isLectureMode && viewMode !== 'presentation' ? 'pr-0 lg:pr-96' : ''
      }`}>
        
        {/* Checkout Simulation Toast */}
        {checkoutNotice && (
          <div className="mb-6 p-4 bg-teal-900 text-white rounded-2xl shadow-xl border border-teal-700 flex items-center justify-between animate-bounce">
            <div className="flex items-center gap-2.5 text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5 text-teal-400" />
              <span>{checkoutNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setCheckoutNotice(null)}
              className="text-xs text-teal-300 hover:text-white underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Interactive Quantity Control Toolbar for Prototype Testing */}
        {viewMode !== 'presentation' && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900">Current Cart Item:</span>
              <span className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-medium border border-slate-200">
                Hera Dress Top (XS) • ${cartItem.price.toFixed(2)} × {cartItem.quantity} = ${(cartItem.price * cartItem.quantity).toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-slate-500">Test free shipping progress by adjusting quantity:</span>
              <div className="flex items-center gap-1 font-bold text-slate-900">
                <button
                  type="button"
                  onClick={() => handleQuantityChange(1)}
                  className={`px-2 py-1 rounded border ${cartItem.quantity === 1 ? 'bg-teal-100 border-teal-300 text-teal-900' : 'bg-slate-50 border-slate-200'}`}
                >
                  1 ($72)
                </button>
                <button
                  type="button"
                  onClick={() => handleQuantityChange(2)}
                  className={`px-2 py-1 rounded border ${cartItem.quantity === 2 ? 'bg-teal-100 border-teal-300 text-teal-900' : 'bg-slate-50 border-slate-200'}`}
                >
                  2 ($144)
                </button>
                <button
                  type="button"
                  onClick={() => handleQuantityChange(3)}
                  className={`px-2 py-1 rounded border ${cartItem.quantity === 3 ? 'bg-teal-100 border-teal-300 text-teal-900' : 'bg-slate-50 border-slate-200'}`}
                >
                  3 ($216 - Free Shipping!)
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetItem}
                className="text-slate-400 hover:text-slate-700 flex items-center gap-1 ml-2 cursor-pointer"
                title="Reset quantity to 1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        )}

        {/* View Mode 1: Presentation Slide Deck Mode (Matching attached image) */}
        {viewMode === 'presentation' && (
          <PresentationView
            item={cartItem}
            onQuantityChange={handleQuantityChange}
            onRemove={handleRemove}
            onCheckout={() => handleCheckout('after')}
            activePointId={activeAnnotation?.id || 1}
            onSelectPoint={(id) => {
              const found = CLOSERS_ANNOTATIONS.find((a) => a.id === id);
              if (found) setActiveAnnotation(found);
            }}
            onSwitchToCartView={() => setViewMode('split')}
          />
        )}

        {/* View Mode 1.5: Persuasive Systems Design (PSD) Audit Matrix */}
        {viewMode === 'psd-audit' && (
          <PsdAuditView
            item={cartItem}
            onQuantityChange={handleQuantityChange}
            onRemove={handleRemove}
            onCheckout={() => handleCheckout('after')}
            onSwitchToPresentation={() => setViewMode('presentation')}
          />
        )}

        {/* View Mode 2: Side-by-Side Split View */}
        {viewMode === 'split' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            {/* BEFORE CART COLUMN */}
            <div className="space-y-3 flex flex-col items-center">
              <div className="w-full flex items-center justify-between px-1 max-w-[360px]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-400"></span>
                  <h3 className="font-extrabold text-slate-100 text-base">
                    1. BEFORE State <span className="font-normal text-slate-400 text-xs">(Default)</span>
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-medium bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
                  Control
                </span>
              </div>

              {/* Fixed Dimension Mobile View (360px x 680px) */}
              <div className="relative w-[360px] max-w-full h-[680px] bg-slate-900 rounded-[2.5rem] p-3 border-4 border-slate-800 shadow-2xl flex flex-col">
                <div className="w-24 h-3.5 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-1 bg-slate-700 rounded-full" />
                </div>
                <div className="relative flex-1 bg-slate-100 text-slate-800 rounded-[1.75rem] overflow-y-auto border border-slate-200 custom-scrollbar">
                  <CartBefore
                    item={cartItem}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                    onCheckout={() => handleCheckout('before')}
                  />
                </div>
                <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-2 flex-shrink-0" />
              </div>
            </div>

            {/* AFTER CART COLUMN */}
            <div className="space-y-3 flex flex-col items-center">
              <div className="w-full flex items-center justify-between px-1 max-w-[360px]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#21B8C9]"></span>
                  <h3 className="font-extrabold text-slate-100 text-base flex items-center gap-1.5">
                    <span>2. AFTER State</span>
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </h3>
                </div>
                <span className="text-xs text-teal-200 font-extrabold bg-teal-900/80 px-2.5 py-0.5 rounded-full border border-teal-700">
                  CLOSERS & Affordance
                </span>
              </div>

              {/* Fixed Dimension Mobile View (360px x 680px) */}
              <div className="relative w-[360px] max-w-full h-[680px] bg-slate-900 rounded-[2.5rem] p-3 border-4 border-slate-800 shadow-2xl flex flex-col">
                <div className="w-24 h-3.5 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-1 bg-slate-700 rounded-full" />
                </div>
                <div className="relative flex-1 bg-slate-100 text-slate-800 rounded-[1.75rem] overflow-y-auto border border-slate-200 custom-scrollbar">
                  <CartAfter
                    item={cartItem}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                    onCheckout={() => handleCheckout('after')}
                    isLectureMode={isLectureMode}
                    activeAnnotationId={activeAnnotation?.id}
                    onSelectAnnotation={(ann) => setActiveAnnotation(ann)}
                  />
                </div>
                <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-2 flex-shrink-0" />
              </div>
            </div>

          </div>
        )}

        {/* View Mode 3: BEFORE State Only */}
        {viewMode === 'before' && (
          <div className="flex flex-col items-center space-y-4 py-4">
            <div className="text-center space-y-1 max-w-md">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Bare-Bones Default Cart
              </span>
              <h2 className="text-xl font-bold text-white">1. BEFORE State</h2>
              <p className="text-xs text-slate-400">
                Standard unoptimized cart page with flat styling, no social proof, and no dynamic loss avoidance.
              </p>
            </div>

            {/* Fixed Dimension Mobile View (360px x 680px) */}
            <div className="relative w-[360px] max-w-full h-[680px] bg-slate-900 rounded-[2.5rem] p-3 border-4 border-slate-800 shadow-2xl flex flex-col">
              <div className="w-24 h-3.5 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center flex-shrink-0">
                <div className="w-3 h-1 bg-slate-700 rounded-full" />
              </div>
              <div className="relative flex-1 bg-slate-100 text-slate-800 rounded-[1.75rem] overflow-y-auto border border-slate-200 custom-scrollbar">
                <CartBefore
                  item={cartItem}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                  onCheckout={() => handleCheckout('before')}
                />
              </div>
              <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-2 flex-shrink-0" />
            </div>
          </div>
        )}

        {/* View Mode 4: AFTER State Only */}
        {viewMode === 'after' && (
          <div className="flex flex-col items-center space-y-4 py-4">
            <div className="text-center space-y-1 max-w-md">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                Persuasive Technology Redesign
              </span>
              <h2 className="text-xl font-extrabold text-white flex items-center justify-center gap-2">
                <span>2. AFTER State</span>
                <Sparkles className="w-5 h-5 text-amber-400" />
              </h2>
              <p className="text-xs text-slate-400">
                Redesigned using Convenience, Loss Avoidance, Own Identity, Status, Emotion, Recognition, Stickiness, and Affordance principles.
              </p>
            </div>

            {/* Fixed Dimension Mobile View (360px x 680px) */}
            <div className="relative w-[360px] max-w-full h-[680px] bg-slate-900 rounded-[2.5rem] p-3 border-4 border-slate-800 shadow-2xl flex flex-col">
              <div className="w-24 h-3.5 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center flex-shrink-0">
                <div className="w-3 h-1 bg-slate-700 rounded-full" />
              </div>
              <div className="relative flex-1 bg-slate-100 text-slate-800 rounded-[1.75rem] overflow-y-auto border border-slate-200 custom-scrollbar">
                <CartAfter
                  item={cartItem}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                  onCheckout={() => handleCheckout('after')}
                  isLectureMode={isLectureMode}
                  activeAnnotationId={activeAnnotation?.id}
                  onSelectAnnotation={(ann) => setActiveAnnotation(ann)}
                />
              </div>
              <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-2 flex-shrink-0" />
            </div>
          </div>
        )}

      </main>

      {/* Lecture Sidebar Drawer (Shown when Lecture Mode is ON and not in full presentation mode) */}
      {viewMode !== 'presentation' && (
        <LectureSidebar
          activeAnnotation={activeAnnotation}
          onSelectAnnotation={(ann) => setActiveAnnotation(ann)}
          isOpen={isLectureMode}
          onClose={() => setIsLectureMode(false)}
        />
      )}

      {/* Framework Readme & Case Study Modal */}
      <ReadmeModal
        isOpen={isReadmeModalOpen}
        onClose={() => setIsReadmeModalOpen(false)}
      />

      {/* Page Footer */}
      <footer className="mt-12 py-6 border-t border-slate-800 bg-slate-950 text-center text-xs text-slate-400 space-y-1">
        <p className="font-semibold text-slate-300">
          Haneeza Modest Activewear • CLOSERS & Affordance Persuasive Technology Case Study Presentation
        </p>
        <p className="text-[11px] text-slate-500">
          Single-screen persuasive UX deep dive with interactive slide deck, hotspot annotations, and live cart simulation.
        </p>
      </footer>
    </div>
  );
}
