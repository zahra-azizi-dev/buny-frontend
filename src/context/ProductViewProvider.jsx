"use client";
import { createContext, useContext, useState } from "react";

const ProductViewContext = createContext(null);

export default function ProductViewProvider({ children }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectQuantity, setSelectQuantity] = useState(1);
  const [selectSize, setSelectSize] = useState(null);
  const [selectColor,setSelectColor]=useState(null)

  return (
    <ProductViewContext.Provider
      value={{
        selectedIndex,
        setSelectedIndex,
        selectQuantity,
        setSelectQuantity,
        selectSize,
        setSelectSize,
        selectColor,setSelectColor
      }}
    >
      {children}
    </ProductViewContext.Provider>
  );
}
export function useProductView() {
  return useContext(ProductViewContext);
}
