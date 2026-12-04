
"use client";
import React from "react";

export default function SizeSelector({ sizes, selected, onSelect }) {
  if (sizes.length === 0) return null;

  return (
    <div className="mt-4 sm:mt-6">
      <p className="text-sm text-gray-500 sm:text-base">
        Size: <span className="text-black">{selected?.name}</span>
      </p>

      <div className="mt-2 flex flex-wrap gap-2 sm:mt-3 sm:gap-3">
        {sizes.map((size) => (
          <button
            key={size.name}
            onClick={() => onSelect(size)}
            className={`rounded-full border px-3 py-1.5 text-xs transition sm:px-4 sm:py-2 sm:text-sm ${
              selected?.name === size.name
                ? "border-black text-black"
                : "border-gray-300 text-gray-600 hover:border-black"
            }`}
          >
            {size.name}
          </button>
        ))}
      </div>
    </div>
  );
}
