import React from 'react';
import { PersuasionAnnotation } from '../types';

interface AnnotationBadgeProps {
  annotation: PersuasionAnnotation;
  isActive: boolean;
  onClick: (annotation: PersuasionAnnotation) => void;
  compact?: boolean;
}

export const AnnotationBadge: React.FC<AnnotationBadgeProps> = ({
  annotation,
  isActive,
  onClick,
  compact = false,
}) => {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick(annotation);
      }}
      title={`Lecture Note #${annotation.id}: ${annotation.title}`}
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold font-mono border transition-all transform hover:scale-105 cursor-pointer shadow-sm z-20 ${
        annotation.colorClass
      } ${
        isActive
          ? 'ring-2 ring-offset-2 ring-slate-900 scale-105 font-bold animate-pulse'
          : 'opacity-95 hover:opacity-100'
      }`}
    >
      <span className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center text-[10px] font-extrabold">
        {annotation.id}
      </span>
      <span className="tracking-tight">
        [{annotation.letter}] {compact ? '' : annotation.categoryName}
      </span>
    </button>
  );
};
