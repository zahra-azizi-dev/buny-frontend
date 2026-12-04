"use client";
import Image from "next/image";
import { X } from "lucide-react";
import { useShop } from "@/context/ShopProvider";
import { useCompareStore } from "@/store/useCompareStore";
import Price from "./Price";

export default function CompareModal() {
  const { isCompareOpen, setIsCompareOpen } = useShop();
  const compare = useCompareStore((state) => state.compareList);
  const removeFromCompareList = useCompareStore(
    (state) => state.removeFromCompareList,
  );
  if (!isCompareOpen) return null;
  const closeModal = () => setIsCompareOpen(false);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[1400px] bg-white shadow-xl">
        <button
          onClick={closeModal}
          className="absolute right-0 top-0 z-20 flex h-14 w-14 items-center justify-center bg-[#f7f7f7] text-gray-700 transition-colors hover:bg-[rgb(198,84,18)] hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="max-h-[90vh] overflow-auto">
          <table className="w-full min-w-[700px] table-fixed border-collapse text-left">
            <thead className="bg-[#f7f7f7]">
              <tr>
                <th className="w-48 p-5 align-top text-base font-semibold uppercase leading-tight text-black">
                  Settings
                </th>

                {compare.map((product, index) => (
                  <th
                    key={product.id}
                    className={`border-l border-gray-200 p-5 align-top ${
                      index === compare.length - 1 ? "pr-16" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-base font-semibold uppercase leading-tight text-black">
                        {product.name}
                      </span>
                      <button
                        onClick={() => removeFromCompareList(product.id)}
                        className="shrink-0 text-sm font-normal normal-case leading-tight text-gray-600 underline hover:text-[rgb(198,84,18)]"
                      >
                        remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr className="border-t border-gray-200">
                <td className="bg-[#f7f7f7] p-5 text-gray-700">Image</td>
                {compare.map((product) => (
                  <td key={product.id} className="border-l border-gray-200 p-5">
                    <div className="relative mx-auto aspect-square w-full max-w-[300px] bg-[#f3f3f3]">
                      {product.product_images[0]?.image_url ? (
                        <Image
                          src={product.product_images[0]?.image_url}
                          alt={product.name}
                          className="object-contain p-4"
                          fill
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-400">
                          No Image
                        </div>
                      )}
                    </div>
                  </td>
                ))}
              </tr>

              <tr className="border-t border-gray-200">
                <td className="bg-[#f7f7f7] p-5 text-gray-700">SKU</td>
                {compare.map((product) => (
                  <td
                    key={product.id}
                    className="border-l border-gray-200 p-5 text-gray-600"
                  >
                    {product.sku}
                  </td>
                ))}
              </tr>

              <tr className="border-t border-gray-200">
                <td className="bg-[#f7f7f7] p-5 text-gray-700">Price</td>
                {compare.map((product) => (
                  <td
                    key={product.id}
                    className="border-l border-gray-200 p-5 text-xl text-[#719378]"
                  >
                    <Price product={product} />
                  </td>
                ))}
              </tr>

              <tr className="border-t border-gray-200">
                <td className="bg-[#f7f7f7] p-5 text-gray-700">Stock</td>
                {compare.map((product) => (
                  <td
                    key={product.id}
                    className="border-l border-gray-200 p-5 text-gray-600"
                  >
                    {product.stock > 0
                      ? `${product.stock} in stock`
                      : "Out of stock"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
