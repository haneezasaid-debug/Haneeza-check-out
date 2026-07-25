import React from 'react';
import { CartItem } from '../types';
import { ProductRow } from './ProductRow';

interface CartBeforeProps {
  item: CartItem;
  onQuantityChange: (qty: number) => void;
  onRemove: () => void;
  onCheckout: () => void;
}

export const CartBefore: React.FC<CartBeforeProps> = ({
  item,
  onQuantityChange,
  onRemove,
  onCheckout,
}) => {
  const subtotal = item.price * item.quantity;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs max-w-md mx-auto overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50">
        <h2 className="text-lg font-bold text-slate-900">Your Shopping Cart</h2>
      </div>

      {/* Cart Content */}
      <div className="p-4 sm:p-5 space-y-4">
        <ProductRow
          item={item}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
          isAfterState={false}
          isLectureMode={false}
        />

        {/* Order Summary - Bare Bones */}
        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="flex justify-between text-sm font-semibold text-slate-800">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          
          <p className="text-xs text-slate-500">
            Taxes and shipping calculated at checkout.
          </p>

          {/* Single Flat Continue to Checkout Button */}
          <button
            type="button"
            onClick={onCheckout}
            className="w-full bg-slate-900 text-white font-medium text-sm py-3 px-4 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Continue to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
