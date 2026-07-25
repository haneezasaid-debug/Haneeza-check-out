import React from 'react';
import { X, BookOpen, CheckCircle, Sparkles, HelpCircle, Grid2X2 } from 'lucide-react';
import { CLOSERS_ANNOTATIONS } from '../data/annotations';
import { GaverGridCard } from './GaverGridCard';

interface ReadmeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReadmeModal: React.FC<ReadmeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-[#21B8C9]" />
            <div>
              <h2 className="text-lg font-bold">CLOSERS & Affordance Persuasion Framework</h2>
              <p className="text-xs text-slate-300">Case Study Documentation & Gaver's 1991 Affordance Grid</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-800 text-sm">
          
          {/* Executive Overview */}
          <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-teal-950 flex items-center gap-2 text-base">
              <Sparkles className="w-4 h-4 text-teal-600" /> Case Study Executive Summary
            </h3>
            <p className="text-xs text-teal-900 leading-relaxed">
              This prototype analyzes a single e-commerce checkout step — the <strong>Shopping Cart Page</strong> for <strong>Haneeza</strong> (a modest swimwear and activewear brand). By contrasting a default bare-bones cart ("BEFORE") against a persuasive cart ("AFTER"), we demonstrate how the <strong>CLOSERS</strong> framework and <strong>Gaver's 1991 Affordance Grid</strong> transform friction into conversion momentum.
            </p>
          </div>

          {/* Gaver's 1991 Grid Highlight */}
          <div className="space-y-3">
            <h3 className="font-extrabold text-slate-900 text-base uppercase tracking-wider flex items-center gap-2">
              <Grid2X2 className="w-5 h-5 text-teal-600" />
              <span>Gaver's 1991 Affordance Grid (Gaver 1991, CHI '91)</span>
            </h3>
            <GaverGridCard />
          </div>

          {/* CLOSERS Breakdown Matrix */}
          <div className="space-y-4 pt-2">
            <h3 className="font-extrabold text-slate-900 text-base uppercase tracking-wider border-b pb-2">
              The CLOSERS Points & Psychological Annotations
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CLOSERS_ANNOTATIONS.map((item) => (
                <div key={item.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${item.colorClass}`}>
                      {item.id}
                    </span>
                    <span className="font-extrabold text-slate-900">
                      [{item.letter}] {item.categoryName}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-teal-900">
                    📍 {item.targetElement}
                  </p>

                  <p className="text-xs text-slate-600 leading-normal">
                    {item.psychologicalMechanism}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic & Design Notes */}
          <div className="bg-slate-900 text-slate-200 p-4 rounded-xl space-y-2 text-xs">
            <h4 className="font-bold text-white text-sm">Academic Citations & Design Notes</h4>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>Gaver (1991, CHI '91, Figure 2):</strong> Separates the physical/systemic affordance from perceptual information (signifier) into Perceptible, Hidden, False, and Correct Rejection.</li>
              <li><strong>Gray et al. (2018, CHI Paper 534):</strong> Cites Gaver explicitly when defining interface interference and dark pattern taxonomies.</li>
              <li><strong>Brand Palette:</strong> Haneeza Teal (<code className="text-teal-300">#21B8C9</code>), Soft Cream/Teal tint, and Crisp Slate.</li>
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Close & Return to Interactive Presentation
          </button>
        </div>

      </div>
    </div>
  );
};
