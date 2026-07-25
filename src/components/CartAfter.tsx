import React, { useState } from 'react';
import { Truck, Sparkles, Tag, ShieldCheck, Lock, Gift, Star, HeartHandshake, Check } from 'lucide-react';
import { CartItem, PersuasionAnnotation } from '../types';
import { ProductRow } from './ProductRow';
import { AnnotationBadge } from './AnnotationBadge';
import { CLOSERS_ANNOTATIONS } from '../data/annotations';
import { FREE_SHIPPING_THRESHOLD } from '../data/product';

interface CartAfterProps {
  item: CartItem;
  onQuantityChange: (qty: number) => void;
  onRemove: () => void;
  onCheckout: () => void;
  isLectureMode: boolean;
  activeAnnotationId?: number;
  onSelectAnnotation: (annotation: PersuasionAnnotation) => void;
}

export const CartAfter: React.FC<CartAfterProps> = ({
  item,
  onQuantityChange,
  onRemove,
  onCheckout,
  isLectureMode,
  activeAnnotationId,
  onSelectAnnotation,
}) => {
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [promoCode, setPromoCode] = useState<string>('HANEEZA10');

  // Calculate pricing
  const rawSubtotal = item.price * item.quantity;
  const discount = promoApplied ? rawSubtotal * 0.10 : 0;
  const subtotal = rawSubtotal - discount;

  // Free shipping calculations
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const isFreeShippingUnlocked = remainingForFreeShipping === 0;

  // Loyalty points (1 point per dollar)
  const earnedPoints = Math.round(subtotal);

  // Helper to find annotation by letter/code
  const getAnnotation = (letter: string, id: number) => {
    return CLOSERS_ANNOTATIONS.find((a) => a.id === id) || CLOSERS_ANNOTATIONS[0];
  };

  const annotationLossAvoidance = getAnnotation('L', 1);
  const annotationOwnIdentity = getAnnotation('O', 2);
  const annotationRecognition = getAnnotation('R', 3);
  const annotationStatus = getAnnotation('S', 4);
  const annotationStickiness = getAnnotation('S', 5);
  const annotationEmotion = getAnnotation('E', 6);
  const annotationConvenience = getAnnotation('C', 7);
  const annotationAffordance = getAnnotation('A', 8);

  return (
    <div className="bg-white rounded-2xl border border-teal-100 shadow-md max-w-md mx-auto overflow-hidden transition-all duration-300">
      {/* Brand & Identity Header */}
      <div className="p-4 sm:p-5 border-b border-teal-100/80 bg-gradient-to-b from-teal-50/60 to-white relative">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-tight text-xl text-teal-900">HANEEZA</span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">
                Cart
              </span>
            </div>

            {/* OWN IDENTITY (O) Line */}
            <p className="text-xs font-medium text-slate-600 mt-1 flex items-center gap-1.5">
              <span>Join 1,000+ women moving in faith and comfort</span>
            </p>
          </div>

          {/* Identity Annotation Badge in Lecture Mode */}
          {isLectureMode && (
            <div className="relative">
              <AnnotationBadge
                annotation={annotationOwnIdentity}
                isActive={activeAnnotationId === annotationOwnIdentity.id}
                onClick={onSelectAnnotation}
              />
            </div>
          )}
        </div>

        {/* RECOGNITION (R) Trust Strip */}
        <div className="mt-3 pt-2.5 border-t border-teal-100/60 flex items-center justify-between text-[11px] text-teal-800 font-medium">
          <div className="flex items-center gap-1.5">
            <span className="flex text-amber-400 text-xs">★★★★★</span>
            <span className="font-semibold text-slate-800">Loved by 1,000+ students & active women</span>
          </div>

          {/* Recognition Annotation Badge */}
          {isLectureMode && (
            <AnnotationBadge
              annotation={annotationRecognition}
              isActive={activeAnnotationId === annotationRecognition.id}
              onClick={onSelectAnnotation}
              compact
            />
          )}
        </div>
      </div>

      {/* Cart Content Area */}
      <div className="p-4 sm:p-5 space-y-4">

        {/* LOSS AVOIDANCE (L) Progress Bar */}
        <div className="relative bg-teal-50/70 border border-teal-200/80 p-3.5 rounded-xl transition-all">
          <div className="flex items-center justify-between text-xs font-bold text-teal-950 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Truck className={`w-4 h-4 ${isFreeShippingUnlocked ? 'text-emerald-600' : 'text-teal-600'}`} />
              {isFreeShippingUnlocked ? (
                <span className="text-emerald-800 font-extrabold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> You've unlocked FREE Express Shipping!
                </span>
              ) : (
                <span>
                  Add <strong className="text-teal-700 font-extrabold">${remainingForFreeShipping.toFixed(2)}</strong> more for FREE shipping
                </span>
              )}
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              ${subtotal.toFixed(2)} / ${FREE_SHIPPING_THRESHOLD.toFixed(2)}
            </span>
          </div>

          {/* Animated Progress Bar */}
          <div className="w-full bg-slate-200/80 h-2.5 rounded-full overflow-hidden p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                isFreeShippingUnlocked
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                  : 'bg-gradient-to-r from-teal-400 to-[#21B8C9]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Loss Avoidance Annotation Badge */}
          {isLectureMode && (
            <div className="mt-2 flex justify-end">
              <AnnotationBadge
                annotation={annotationLossAvoidance}
                isActive={activeAnnotationId === annotationLossAvoidance.id}
                onClick={onSelectAnnotation}
              />
            </div>
          )}
        </div>

        {/* Product Row Component */}
        <ProductRow
          item={item}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
          isAfterState={true}
          isLectureMode={isLectureMode}
          activeAnnotationId={activeAnnotationId}
          onSelectAnnotation={onSelectAnnotation}
          convenienceAnnotation={annotationConvenience}
          affordanceAnnotation={annotationAffordance}
        />

        {/* CONVENIENCE (C) & PROMO CODE */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
              <Tag className="w-3.5 h-3.5 text-teal-600" />
              <span>Promo Code:</span>
            </div>

            {promoApplied ? (
              <div className="flex items-center gap-2">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                  HANEEZA10 (-10%)
                </span>
                <button
                  type="button"
                  onClick={() => setPromoApplied(false)}
                  className="text-xs text-slate-400 hover:text-slate-600 underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPromoApplied(true)}
                className="text-xs bg-white hover:bg-teal-50 text-teal-800 border border-teal-300 font-semibold px-2.5 py-1 rounded-md transition-all shadow-2xs hover:border-teal-400 cursor-pointer flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-teal-600" /> Apply "HANEEZA10" (10% Off)
              </button>
            )}
          </div>
        </div>

        {/* STATUS (S) Loyalty Rewards Circle */}
        <div className="p-3 bg-purple-50/60 border border-purple-200/60 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-purple-900 font-medium">
            <Gift className="w-4 h-4 text-purple-600 flex-shrink-0" />
            <div>
              <span className="font-bold text-purple-950">VIP Activewear Circle</span>
              <p className="text-[11px] text-purple-700">
                Earn <strong className="font-extrabold text-purple-900">{earnedPoints} Haneeza Points</strong> on this order
              </p>
            </div>
          </div>

          {/* Status Annotation Badge */}
          {isLectureMode && (
            <AnnotationBadge
              annotation={annotationStatus}
              isActive={activeAnnotationId === annotationStatus.id}
              onClick={onSelectAnnotation}
              compact
            />
          )}
        </div>

        {/* Order Summary & Pricing Breakdown */}
        <div className="pt-3 border-t border-slate-200 space-y-2 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Item Subtotal</span>
            <span className="font-medium text-slate-800">${rawSubtotal.toFixed(2)}</span>
          </div>

          {promoApplied && (
            <div className="flex justify-between text-emerald-700 font-medium text-xs">
              <span>Welcome Discount (10%)</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-slate-600 text-xs">
            <span>Estimated Shipping</span>
            <span>
              {isFreeShippingUnlocked ? (
                <span className="text-emerald-700 font-bold uppercase">FREE</span>
              ) : (
                <span>$8.00 (Standard)</span>
              )}
            </span>
          </div>

          <div className="flex justify-between font-bold text-base text-slate-900 pt-2 border-t border-slate-100">
            <span>Total</span>
            <span className="text-teal-900 text-lg">${(subtotal + (isFreeShippingUnlocked ? 0 : 8.00)).toFixed(2)}</span>
          </div>
        </div>

        {/* STICKINESS (S) Referral Hook Note */}
        <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <HeartHandshake className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-950">Refer & Earn Store Credit</span>
              <p className="text-[11px] text-amber-800 mt-0.5">
                Refer a friend right after this order and earn $15 store credit for your next workout set.
              </p>
            </div>
          </div>

          {/* Stickiness Annotation Badge */}
          {isLectureMode && (
            <AnnotationBadge
              annotation={annotationStickiness}
              isActive={activeAnnotationId === annotationStickiness.id}
              onClick={onSelectAnnotation}
              compact
            />
          )}
        </div>

        {/* EMOTION (E) Warm Micro-line */}
        <div className="relative pt-1">
          <div className="text-center py-1">
            <p className="text-xs font-semibold text-teal-800 italic flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>"You're going to love this one."</span>
            </p>
            <p className="text-[10px] text-slate-500">
              Crafted with buttery-soft performance stretch & quick-dry breathability.
            </p>
          </div>

          {/* Emotion Annotation Badge */}
          {isLectureMode && (
            <div className="flex justify-center mt-1">
              <AnnotationBadge
                annotation={annotationEmotion}
                isActive={activeAnnotationId === annotationEmotion.id}
                onClick={onSelectAnnotation}
              />
            </div>
          )}
        </div>

        {/* AFFORDANCE (A) Visually Dominant Primary Call to Action */}
        <div className="space-y-2 relative pt-1">
          <button
            type="button"
            onClick={onCheckout}
            className="w-full bg-[#21B8C9] hover:bg-[#1CA5B5] active:bg-[#1891A0] text-white font-bold text-base py-3.5 px-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
          >
            <Lock className="w-4 h-4 text-teal-100" />
            <span>Continue to Checkout</span>
          </button>

          {/* Trust Guarantees */}
          <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" /> 30-Day Easy Returns
            </span>
            <span>•</span>
            <span>Secure 256-Bit SSL</span>
          </div>

          {/* Affordance Annotation Badge */}
          {isLectureMode && (
            <div className="flex justify-center mt-1">
              <AnnotationBadge
                annotation={annotationAffordance}
                isActive={activeAnnotationId === annotationAffordance.id}
                onClick={onSelectAnnotation}
              />
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
