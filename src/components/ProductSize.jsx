'use client'
import { useProductView } from "@/context/ProductViewProvider";
import SizeSelector from "./SizeSelector";
import React from 'react'

export default function ProductSize({sizes}) {
    const{selectSize,setSelectSize}=useProductView()
  return (
<SizeSelector  sizes={sizes} selected={selectSize} onSelect={setSelectSize}/>
)
}
