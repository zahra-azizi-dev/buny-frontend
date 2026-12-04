
"use client";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import Image from "next/image";
import Link from "next/link";

const IMAGES = {
  main: "/icons/lookbook-1.jpg",
  kid: "/icons/banner-video.jpg",
  feather: "/icons/leaves-2.png",
  leaf: "/icons/leaves2.png",
  bear: "/icons/h1-rev-img-1-6.png",
};

const hotspots = [
  { id: 1, productId: 6, top: "32%", left: "34%" },
  { id: 2, productId: 7, top: "35%", left: "67%" },
  { id: 3, productId: 8, top: "55%", left: "89%" },
];

export default function ProductHotspot() {
  const [activeProduct, setActiveProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [isVisible, setisVisible] = useState(false);
  const sectionRef = useRef(null);
  const [activeHotspot, setactiveHotspot] = useState(null);
  const isRightSide = parseFloat(activeHotspot?.left) > 50;

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*, product_images(*)")
      .in("id", [6, 7, 8]);
    if (error) {
      console.log(error);
      return;
    }
    setProducts(data);
    console.log(data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleHotspotClick(hotspot) {
    const findingProduct = products.find(
      (product) => product.id === hotspot.productId,
    );
    if (activeProduct?.id === hotspot.productId) {
      setActiveProduct(null);
      setactiveHotspot(null);
    } else {
      setActiveProduct(findingProduct);
      setactiveHotspot(hotspot);
    }
  }

  useEffect(() => {
    const observ = new IntersectionObserver(
      ([entry]) => {
        console.log(
          "CategorySection intersecting:",
          entry.isIntersecting,
          entry.boundingClientRect.top,
        );
        if (entry.isIntersecting) {
          setisVisible(true);
        }
      },
      { threshold: 0.4 },
    );
    if (sectionRef.current) {
      observ.observe(sectionRef.current);
    }
    return () => observ.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-16 lg:py-16"
    >
      <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-[1fr_2fr] lg:gap-10">
        <div
          className={`flex flex-col gap-6 sm:gap-8 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-20"
          }`}
        >
          <div className="pt-4 sm:pt-8 lg:pt-16">
            <h2 className="text-4xl font-medium text-[#0b0b2b] sm:text-5xl lg:text-6xl">
              Kids
            </h2>
            <h3 className="mt-4 text-xl text-[#0b0b2b] sm:mt-6 sm:text-2xl">
              Clothing, Shoes &amp; Accessories
            </h3>
            <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
              Elevate your child&apos;s wardrobe with our versatile range of
              Kids Clothing, Shoes &amp; Accessories, crafted to reflect the
              latest fashion trends while prioritizing comfort and durability.
            </p>
          </div>

          <div className="relative z-30 mx-auto w-full max-w-md lg:max-w-none">
            <img
              src={IMAGES.feather}
              alt=""
              className="absolute -top-6 left-5 z-10 w-8 sm:-top-8 sm:left-8 sm:w-12"
            />
            <img
              src={IMAGES.kid}
              alt="Kid"
              className="aspect-[4/5] w-full object-cover"
            />
            <img
              src={IMAGES.leaf}
              alt=""
              className="absolute -right-8 bottom-4 -z-10 w-16 sm:-right-16 sm:bottom-6 sm:w-24 lg:-right-24 lg:w-28"
            />
          </div>
        </div>

        <div
          className={`relative mt-4 sm:mt-6 lg:mt-0 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
          }`}
        >
          <img
            src={IMAGES.bear}
            alt=""
            className="absolute -right-5 -top-10 z-20 w-12 sm:-right-8 sm:-top-12 sm:w-16 lg:-right-14 lg:-top-16 lg:w-20"
          />

          <div className="relative z-10 aspect-[4/5] bg-[#f6f4f1] sm:aspect-[6/5]">
            <img
              src={IMAGES.main}
              alt="Kids collection"
              className="h-full w-full object-cover"
            />

            {hotspots.map((hotspot) => (
              <button
                key={hotspot.id}
                onClick={() => handleHotspotClick(hotspot)}
                style={{ top: hotspot.top, left: hotspot.left }}
                className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow-md transition hover:scale-110 sm:h-10 sm:w-10 sm:text-xl md:h-12 md:w-12 md:text-2xl"
              >
                <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-white/70" />
                +
              </button>
            ))}

            {activeProduct && activeHotspot && (
              <div
                style={{ top: activeHotspot.top, left: activeHotspot.left }}
                className={`absolute z-20 w-40 -translate-y-1/2 rounded-lg bg-white p-2.5 shadow-lg sm:w-48 sm:rounded-xl sm:p-3 md:w-56 md:p-4 ${
                  isRightSide ? "-translate-x-full -ml-5 sm:-ml-6 md:-ml-8" : "ml-5 sm:ml-6 md:ml-8"
                }`}
              >
                <Link
                  className="relative block h-28 w-full sm:h-32 md:h-40"
                  href={`/shop/${activeProduct.slug}`}
                >
                  <Image
                    src={activeProduct.product_images[0].image_url}
                    alt={activeProduct.name}
                    fill
                    className="object-cover"
                  />
                </Link>
                <p className="mt-1 text-xs font-medium sm:text-sm md:text-base">
                  {activeProduct.name}
                </p>
                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  <span className="line-through">${activeProduct.price}</span>{" "}
                  <span className="text-green-700">
                    ${activeProduct.sale_price}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
