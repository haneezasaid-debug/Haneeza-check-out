import React from 'react';
import { CheckCircle2, EyeOff, AlertTriangle, XCircle, Info } from 'lucide-react';

interface GaverGridCardProps {
  interactive?: boolean;
}

export const GaverGridCard: React.FC<GaverGridCardProps> = () => {
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 text-slate-100 shadow-2xl">
      {/* Title & Citation Header */}
      <div className="space-y-1 border-b border-slate-800 pb-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-teal-400 text-slate-950 text-xs font-mono font-black">
              GAVER'S 1991 GRID
            </span>
            <span>Affordance vs. Perceptual Information</span>
          </h3>
          <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
            Gaver (1991, CHI '91) • Gray et al. (2018, CHI Paper 534)
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed pt-1">
          Gaver pulls the <strong>actual affordance</strong> (is the action physically/systemically possible?) apart from the <strong>perceptual information</strong> (is there a signifier available to perceive it?), crossing the two into a 2×2 decision matrix.
        </p>
      </div>

      {/* 2x2 Matrix Grid */}
      <div className="relative">
        {/* Top/Side Axis Labels */}
        <div className="text-center font-mono text-[11px] font-bold text-teal-400 tracking-wider uppercase mb-2">
          ← PERCEPTUAL INFORMATION (SIGNIFIERS) →
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Quadrant 1: PERCEPTIBLE AFFORDANCE (Available + Signified) */}
          <div className="bg-emerald-950/40 border-2 border-emerald-500/80 rounded-xl p-4 space-y-2 relative shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                PERCEPTIBLE AFFORDANCE
              </span>
              <span className="text-[10px] font-mono font-bold bg-emerald-900/80 text-emerald-200 px-2 py-0.5 rounded border border-emerald-700">
                Available + Signified
              </span>
            </div>
            <div className="text-xs font-bold text-emerald-200 uppercase font-mono">
              [DESIGN WORKING]
            </div>
            <p className="text-xs text-slate-200 leading-normal">
              Action exists and is clearly communicated.
            </p>
            <div className="pt-2 border-t border-emerald-900/60 text-[11px] text-emerald-300 font-medium bg-emerald-950/60 p-2.5 rounded-lg">
              <strong>Haneeza Cart Example:</strong> High-contrast Teal CTA button with elevation shadow & lock icon, dynamic shipping progress bar, and 1-tap quantity steppers.
            </div>
          </div>

          {/* Quadrant 2: HIDDEN AFFORDANCE (Available + Not Signified) */}
          <div className="bg-amber-950/30 border-2 border-amber-500/60 rounded-xl p-4 space-y-2 relative shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                <EyeOff className="w-4 h-4 text-amber-400" />
                HIDDEN AFFORDANCE
              </span>
              <span className="text-[10px] font-mono font-bold bg-amber-900/80 text-amber-200 px-2 py-0.5 rounded border border-amber-700">
                Available + Not Signified
              </span>
            </div>
            <div className="text-xs font-bold text-amber-300 uppercase font-mono">
              [BURIED CANCEL / UNINTENDED FRICTION]
            </div>
            <p className="text-xs text-slate-200 leading-normal">
              Action is possible in system, but nothing signifies it to the user.
            </p>
            <div className="pt-2 border-t border-amber-900/60 text-[11px] text-amber-200/90 font-medium bg-amber-950/50 p-2.5 rounded-lg">
              <strong>Standard Cart Flaw:</strong> Free shipping discounts or coupon inputs exist in backend, but buried behind tiny 9px text or un-signified steps.
            </div>
          </div>

          {/* Quadrant 3: FALSE AFFORDANCE (Not Available + Signified) */}
          <div className="bg-rose-950/30 border-2 border-rose-500/60 rounded-xl p-4 space-y-2 relative shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-black uppercase text-rose-400 tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                FALSE AFFORDANCE
              </span>
              <span className="text-[10px] font-mono font-bold bg-rose-900/80 text-rose-200 px-2 py-0.5 rounded border border-rose-700">
                Signified + Not Available
              </span>
            </div>
            <div className="text-xs font-bold text-rose-300 uppercase font-mono">
              [DECOY CONTROL / DARK PATTERN]
            </div>
            <p className="text-xs text-slate-200 leading-normal">
              Visual signifier claims an action exists, but it does not (or is deceptive).
            </p>
            <div className="pt-2 border-t border-rose-900/60 text-[11px] text-rose-200/90 font-medium bg-rose-950/50 p-2.5 rounded-lg">
              <strong>Dark Pattern Threat:</strong> Fabricated viewer counters ("14 people viewing this cart right now!") or dead decoy buttons that trick users.
            </div>
          </div>

          {/* Quadrant 4: CORRECT REJECTION (Not Available + Not Signified) */}
          <div className="bg-slate-900/80 border-2 border-slate-700/80 rounded-xl p-4 space-y-2 relative shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-black uppercase text-slate-300 tracking-wider flex items-center gap-1.5">
                <XCircle className="w-4 h-4 text-slate-400" />
                CORRECT REJECTION
              </span>
              <span className="text-[10px] font-mono font-bold bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                Not Available + Not Signified
              </span>
            </div>
            <div className="text-xs font-bold text-slate-400 uppercase font-mono">
              [CLEAN NON-ACTION]
            </div>
            <p className="text-xs text-slate-300 leading-normal">
              Action is neither present nor claimed, preventing cognitive confusion.
            </p>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-medium bg-slate-950 p-2.5 rounded-lg">
              <strong>Clean Interface Rule:</strong> Suppressing irrelevant clutter or non-functional secondary elements so user focus stays entirely on checkout intent.
            </div>
          </div>

        </div>
      </div>

      {/* Principle Quote Box (Matching uploaded image yellow box) */}
      <div className="bg-amber-400 text-slate-950 p-4 rounded-xl border border-amber-300 space-y-1 shadow-md">
        <div className="flex items-center gap-2 font-black font-mono text-xs uppercase tracking-wider text-slate-900">
          <Info className="w-4 h-4 text-slate-950" />
          <span>Principle: Citable Behavioral Science, Not A Vibe</span>
        </div>
        <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-950">
          <strong>Gray et al. (2018, CHI Paper 534)</strong> define interface interference in dark pattern taxonomies with an explicit <em>"c.f. false or hidden affordances,"</em> directly citing <strong>Gaver (1991, CHI '91, Figure 2)</strong>. The signifier half of the bridge is the module's own reading.
        </p>
      </div>
    </div>
  );
};
