"use client";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export default function ZoomImage({ src, alt }) {
  const [position, setPosition] = useState({ x: 50, y: 50 }) 
  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
  }
  return (
    <div
      onMouseMove={handleMouseMove}
      className="group relative aspect-[4/5] w-full flex-1 cursor-zoom-in overflow-hidden bg-[#f3f3f3]"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        className="object-cover transition-transform duration-200 group-hover:scale-150"
        style={{ transformOrigin: `${position.x}% ${position.y}%` }}
      />
    </div>
  );
}