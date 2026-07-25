import React from 'react';
import { Minus, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { CartItem, PersuasionAnnotation } from '../types';
import { AnnotationBadge } from './AnnotationBadge';

interface ProductRowProps {
  item: CartItem;
  onQuantityChange: (newQty: number) => void;
  onRemove: () => void;
  isAfterState: boolean;
  isLectureMode: boolean;
  activeAnnotationId?: number;
  onSelectAnnotation?: (annotation: PersuasionAnnotation) => void;
  convenienceAnnotation?: PersuasionAnnotation;
  affordanceAnnotation?: PersuasionAnnotation;
}

export const ProductRow: React.FC<ProductRowProps> = ({
  item,
  onQuantityChange,
  onRemove,
  isAfterState,
  isLectureMode,
  activeAnnotationId,
  onSelectAnnotation,
  convenienceAnnotation,
  affordanceAnnotation,
}) => {
  return (
    <div className={`relative p-4 rounded-xl transition-all duration-200 border ${
      isAfterState
        ? 'bg-white border-slate-200 shadow-sm hover:border-teal-200'
        : 'bg-white border-slate-200'
    }`}>
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Product Image */}
        <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {isAfterState && (
            <span className="absolute top-1 left-1 bg-teal-800/90 text-white text-[10px] px-1.5 py-0.5 rounded font-medium backdrop-blur-xs flex items-center gap-0.5">
              <CheckCircle2 className="w-2.5 h-2.5" /> In Stock
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className={`font-semibold text-slate-900 truncate ${isAfterState ? 'text-base font-bold' : 'text-sm font-medium'}`}>
                {item.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Size: <span className="font-medium text-slate-700">{item.size}</span>
                {isAfterState && (
                  <span className="ml-2 text-slate-400">• Color: {item.color}</span>
                )}
              </p>
            </div>
            <div className="text-right">
              <span className={`block font-bold text-slate-900 ${isAfterState ? 'text-base text-teal-900' : 'text-sm'}`}>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              {item.quantity > 1 && (
                <span className="text-[11px] text-slate-500 block">
                  (${item.price.toFixed(2)} each)
                </span>
              )}
            </div>
          </div>

          {/* Stepper and Remove Action */}
          <div className="flex items-center justify-between mt-4">
            {/* Quantity Controls */}
            <div className="relative flex items-center">
              <div className={`flex items-center rounded-lg border ${
                isAfterState 
                  ? 'border-slate-300 bg-slate-50/80 p-0.5' 
                  : 'border-slate-300 bg-white'
              }`}>
                <button
                  type="button"
                  onClick={() => onQuantityChange(Math.max(1, item.quantity - 1))}
                  disabled={item.quantity <= 1}
                  className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-semibold text-slate-800">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onQuantityChange(item.quantity + 1)}
                  className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Convenience Annotation Badge in Lecture Mode */}
              {isAfterState && isLectureMode && convenienceAnnotation && onSelectAnnotation && (
                <div className="ml-2">
                  <AnnotationBadge
                    annotation={convenienceAnnotation}
                    isActive={activeAnnotationId === convenienceAnnotation.id}
                    onClick={onSelectAnnotation}
                    compact
                  />
                </div>
              )}
            </div>

            {/* Remove Button */}
            <div className="relative flex items-center gap-1.5">
              {isAfterState ? (
                /* Muted Affordance Remove Link */
                <button
                  type="button"
                  onClick={onRemove}
                  className="text-xs text-slate-400 hover:text-red-600 font-normal transition-colors flex items-center gap-1 px-2 py-1 rounded hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-red-500" />
                  <span>Remove</span>
                </button>
              ) : (
                /* Plain Remove Icon in Before mode */
                <button
                  type="button"
                  onClick={onRemove}
                  className="p-1.5 text-slate-500 hover:text-slate-800 transition-colors"
                  title="Remove item"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}

              {/* Affordance Annotation Badge in Lecture Mode */}
              {isAfterState && isLectureMode && affordanceAnnotation && onSelectAnnotation && (
                <AnnotationBadge
                  annotation={affordanceAnnotation}
                  isActive={activeAnnotationId === affordanceAnnotation.id}
                  onClick={onSelectAnnotation}
                  compact
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
