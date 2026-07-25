import React, { useState } from 'react';
import { CartItem } from '../types';
import { PSD_AUDIT_DATA, PsdItem } from '../data/psdData';
import { CartAfter } from './CartAfter';
import { 
  CheckCircle2, 
  ShieldCheck, 
  MessageSquare, 
  Users, 
  Layers, 
  ArrowLeftRight, 
  Sparkles, 
  ChevronRight,
  Info,
  Award
} from 'lucide-react';

interface PsdAuditViewProps {
  item: CartItem;
  onQuantityChange: (qty: number) => void;
  onRemove: () => void;
  onCheckout: () => void;
  onSwitchToPresentation: () => void;
}

export const PsdAuditView: React.FC<PsdAuditViewProps> = ({
  item,
  onQuantityChange,
  onRemove,
  onCheckout,
  onSwitchToPresentation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<PsdItem>(PSD_AUDIT_DATA[0]);

  const categories = [
    { name: 'All', icon: Layers, count: PSD_AUDIT_DATA.length },
    { name: 'Primary Task Support', icon: CheckCircle2, count: 4 },
    { name: 'Dialogue Support', icon: MessageSquare, count: 4 },
    { name: 'System Credibility', icon: ShieldCheck, count: 4 },
    { name: 'Social Support', icon: Users, count: 2 },
  ];

  const filteredItems = selectedCategory === 'All'
    ? PSD_AUDIT_DATA
    : PSD_AUDIT_DATA.filter((i) => i.category === selectedCategory);

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden max-w-7xl mx-auto my-2">
      
      {/* PSD Header Track */}
      <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono font-bold tracking-widest text-teal-400 uppercase flex items-center gap-2">
            <span>PERSUASIVE SYSTEMS DESIGN (PSD) AUDIT MATRIX</span>
            <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded border border-indigo-700">
              Oinas-Kukkonen & Harjumaa (2009)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5 flex items-center gap-2 flex-wrap">
            <span>Haneeza Modest Activewear Website & Cart Audit</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
            Side-by-side evaluation of Haneeza's shopping cart surface against the 4 core Persuasive Systems Design (PSD) categories: Primary Task Support, Dialogue Support, System Credibility, and Social Support.
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchToPresentation}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer border border-amber-300"
        >
          <ArrowLeftRight className="w-4 h-4" />
          <span>Switch to CLOSERS Deck</span>
        </button>
      </div>

      {/* Category Selection Tabs */}
      <div className="px-6 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono font-bold text-slate-400 mr-2 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-teal-400" />
          PSD CATEGORIES:
        </span>

        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-1.5 cursor-pointer border ${
                isSelected
                  ? 'bg-teal-400 text-slate-950 border-teal-200 shadow-md font-black'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.name}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                isSelected ? 'bg-slate-950 text-teal-300' : 'bg-slate-900 text-slate-400'
              }`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* TWO-COLUMN LAYOUT: Live Cart Mockup (Left) + PSD Audit Matrix & Explanation (Right) */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-slate-950/60">
        
        {/* LEFT COLUMN: Live Cart Mockup (5/12) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="text-xs font-mono font-semibold text-teal-400 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>Target Surface: Haneeza Shopping Cart</span>
          </div>

          {/* Device Frame - Fixed Mobile Dimensions (360px x 680px) */}
          <div className="relative w-[360px] max-w-full h-[680px] bg-slate-900 rounded-[2.5rem] p-3 border-4 border-slate-800 shadow-2xl flex flex-col">
            {/* Speaker Notch */}
            <div className="w-24 h-3.5 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center flex-shrink-0">
              <div className="w-3 h-1 bg-slate-700 rounded-full" />
            </div>

            {/* Cart Surface */}
            <div className="relative flex-1 bg-slate-100 text-slate-800 rounded-[1.75rem] overflow-y-auto border border-slate-200 custom-scrollbar">
              <CartAfter
                item={item}
                onQuantityChange={onQuantityChange}
                onRemove={onRemove}
                onCheckout={onCheckout}
              />
            </div>

            {/* Home Bar */}
            <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-2 flex-shrink-0" />
          </div>

          <div className="mt-3 text-center text-xs text-slate-400 font-mono">
            💡 Adjust item quantity or test promo chips live on the screen
          </div>
        </div>

        {/* RIGHT COLUMN: PSD Audit Matrix & Evaluation Details (7/12) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Item Detailed Evaluation Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-teal-950 text-teal-300 border border-teal-700 text-xs font-mono font-black rounded-lg">
                  {activeItem.category}
                </span>
                <span className="text-lg font-black text-white">
                  {activeItem.principle}
                </span>
              </div>

              <span className="bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs font-mono font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                Score: {activeItem.score}
              </span>
            </div>

            {/* Implementation on Haneeza */}
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                HANEEZA WEBSITE IMPLEMENTATION:
              </span>
              <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl font-mono text-xs text-teal-300 font-semibold">
                {activeItem.hneezaImplementation}
              </div>
            </div>

            {/* Evaluation & Explanation */}
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-bold text-teal-400 uppercase tracking-widest">
                PSD EVALUATION & EXPLANATION:
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80">
                {activeItem.evaluationExplanation}
              </p>
            </div>

            {/* Design Recommendation */}
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                BEST PRACTICE RECOMMENDATION:
              </span>
              <div className="bg-indigo-950/40 border border-indigo-900/60 p-3 rounded-xl text-xs text-indigo-200 font-medium">
                {activeItem.designRecommendation}
              </div>
            </div>

          </div>

          {/* List of Principles for Selection */}
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider px-1">
              SELECT A PSD PRINCIPLE TO INSPECT:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredItems.map((item) => {
                const isSelected = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-teal-950/90 border-teal-400 text-white shadow-md ring-1 ring-teal-400/50'
                        : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] font-mono text-teal-400 font-bold uppercase">
                        {item.category}
                      </div>
                      <div className="text-xs font-extrabold text-white mt-0.5">
                        {item.principle}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate max-w-[200px] mt-0.5">
                        {item.hneezaImplementation}
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 flex-shrink-0 ${
                      isSelected ? 'text-teal-400' : 'text-slate-600'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theoretical Framework Reference Note */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
            <div className="flex items-center gap-1.5 font-mono font-bold text-slate-300">
              <Info className="w-4 h-4 text-teal-400" />
              <span>Persuasive Systems Design (PSD) Reference Citation</span>
            </div>
            <p className="leading-relaxed text-[11px]">
              Oinas-Kukkonen, H., & Harjumaa, H. (2009). <em>Persuasive Systems Design: Key issues, process model, and system features.</em> Communications of the Association for Information Systems, 24(1), 28.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
