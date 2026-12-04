"use client";
import { createContext, useContext, useState } from "react";
const ShopContext = createContext(null);

export default function  ShopProvider({ children }) {
  const [isWishlistOpen, setIsWishlistOpen]=useState(false)
  const [quickViewProduct, setQuickViewProduct]=useState(null)
  const [isCompareOpen,setIsCompareOpen]=useState(false)
  const [isSearchPanelOpen,setIsSearchPanelOpen]=useState(false)

 return(
    <ShopContext.Provider value={{isWishlistOpen,setIsWishlistOpen,quickViewProduct, setQuickViewProduct,isCompareOpen,setIsCompareOpen,isSearchPanelOpen,setIsSearchPanelOpen}}>
        {children}
    </ShopContext.Provider>
 )
}
export function useShop(){
      return useContext(ShopContext);
}