"use client";
import QuantitySelector from "./QuantitySelector";
import { useProductView } from "@/context/ProductViewProvider";
import React from "react";

export default function ProductQuantity({ stock }) {
  const { selectQuantity, setSelectQuantity } = useProductView();
  return (
    <QuantitySelector
      stock={stock}
      value={selectQuantity}
      onChange={setSelectQuantity}
    />
  );
}
