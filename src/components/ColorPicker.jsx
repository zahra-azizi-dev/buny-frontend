"use client";
import React from "react";

export default function ColorPicker({ colors, selected, onSelect }) {
  return (
    <div className="mt-1 flex items-center justify-center gap-3">
      {colors.map((color) => (
        <span
          key={color.id}
          title={color.color_name}
          className={`inline-block h-5 w-5 rounded-full border border-gray-300 ${
            selected?.id === color.id ? "ring-2 ring-black" : ""
          }`}
          style={{ backgroundColor: color.color_hex }}
          onClick={() => onSelect(color)}
        />
      ))}
    </div>
  );
}
