"use client";
import React from "react";
import { useProductView } from "@/context/ProductViewProvider";

export default function ColorSelector({ colors, images }) {
const {selectColor,setSelectColor}=useProductView()
  const { setSelectedIndex } = useProductView();
  function handleColorClick(color) {
    setSelectColor(color);
    const index = images.findIndex((img) => img.image_url ===color.image_url );
    if (index !== -1) setSelectedIndex(index);
  }
  if (colors.length === 0) return null;
  return (
    <div className="mt-6">
      <p className="text-gray-500">
        Color: <span className="text-black">{selectColor?.color_name}</span>
      </p>

      <div className="mt-3 flex gap-3">
        {colors.map((color) => (
          <button
            key={color.id}
            title={color.color_name}
            onClick={() => handleColorClick(color)}
            style={{ backgroundColor: color.color_hex }}
            className={`h-8 w-8 rounded-full border border-gray-300 ${
              selectColor?.id === color.id
                ? "ring-2 ring-black ring-offset-2"
                : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
}
