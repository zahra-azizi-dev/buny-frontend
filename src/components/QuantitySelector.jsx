
"use client";
import { Minus, Plus } from "lucide-react";
import React from "react";

export default function QuantitySelector({ stock, value, onChange }) {
  function increase() {
    if (stock > value) {
      onChange(value + 1);
    }
  }

  function decrease() {
    if (value > 1) {
      onChange(value - 1);
    }
  }

  const isOutOfStock = stock === 0;
  const isMaxReached = value >= stock;

  return isOutOfStock ? (
    <p className="text-sm text-red-500 sm:text-base">OUT OF STOCK</p>
  ) : (
    <div>
      <div className="inline-flex h-11 items-center rounded-full border border-gray-300 px-1.5 sm:h-12 sm:px-2">
        <button
          onClick={decrease}
          className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:text-black sm:h-10 sm:w-10"
        >
          <Minus size={18} />
        </button>

        <span className="w-10 text-center text-base font-medium sm:w-12 sm:text-lg">
          {value}
        </span>

        <button
          onClick={increase}
          disabled={isMaxReached}
          className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:text-black disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
        >
          <Plus size={18} />
        </button>
      </div>

      {isMaxReached && (
        <p className="mt-2 text-xs text-red-500 sm:text-sm">
          Only {stock} items available
        </p>
      )}
    </div>
  );
}
