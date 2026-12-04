import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import ProductGallery from "@/components/ProductGallery";
import ColorSelector from "@/components/ColorSelector";
import ProductViewProvider from "@/context/ProductViewProvider";
import ProductQuantity from "@/components/ProductQuantity";
import ProductSize from "@/components/ProductSize";
import AddToCartButton from "@/components/AddToCartButton";
import Price from "@/components/Price";
import ProductExtras from "@/components/ProductExtras";
import ProductMeta from "@/components/ProductMeta";
import ProductTabs from "@/components/ProductTabs";
import RelatedProducts from "@/components/RelatedProducts";

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const { data: product, error } = await supabase
    .from("products")
    .select(
      `
      *,
    product_categories(category_id, categories(name)),
      product_colors(id, color_name, color_hex, image_url, sort_order),
      product_images(image_url, sort_order),
      product_brands(brands(name)),
      product_sizes(sizes(id,name)),
      product_tags(tags(name))
    `,
    )
    .eq("slug", slug)
    .order("sort_order", { referencedTable: "product_colors" })
    .order("sort_order", { referencedTable: "product_images" })
    .single();
  if (!product) notFound();

  const hasDiscount = product.sale_price < product.price;
  const category = product.product_categories[0]?.categories.name;
  const colorImages = product.product_colors.filter((val) => val.image_url);
  const galleryImages = [
    ...new Map(
      [...product.product_images, ...colorImages].map((img) => [
        img.image_url,
        img,
      ]),
    ).values(),
  ];
  const sizes = product.product_sizes.map((item) => item.sizes);
  const categories = product.product_categories.map((item) => item.categories);
  const tags = product.product_tags.map((item) => item.tags.name);
  const brands = product.product_brands.map((item) => item.brands);
  const categoryIds = product.product_categories.map(
    (item) => item.category_id,
  );
  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 xl:px-16">
      <nav className="flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm">
        <Link href="/" className="hover:text-black ">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link href="/shop" className="hover:text-black ">
          Shop
        </Link>
        <ChevronRight size={14} />
        <span>{category}</span>
        <ChevronRight size={14} />
        <span className="break-words text-black">{product.name}</span>
      </nav>
      <ProductViewProvider>
        <div className="mt-6 grid grid-cols-1 gap-7 sm:mt-8 sm:gap-10 lg:grid-cols-[3fr_2fr]">
          <div className="min-w-0">
            <ProductGallery images={galleryImages} name={product.name} />
          </div>
          <div className="min-w-0 space-y-3">
            <h1 className="text-2xl leading-snug sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>
            <Price product={product} />
            <p className="mt-4 line-clamp-2 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base">
              {product.description}
            </p>{" "}
            <ColorSelector
              colors={product.product_colors}
              images={galleryImages}
            />
            <ProductSize sizes={sizes} />
            <div className="mt-5 flex flex-col items-stretch gap-4 sm:mt-6 sm:flex-row sm:items-center sm:gap-5">
              <ProductQuantity stock={product.stock} />
              <AddToCartButton product={product} />
            </div>
            <ProductExtras />
            <ProductMeta
              sku={product.sku}
              categories={categories}
              brands={brands}
              tags={tags}
            />
          </div>
        </div>
      </ProductViewProvider>
      <ProductTabs description={product.description} productId={product.id} />
      <RelatedProducts productId={product.id} categoryIds={categoryIds} />
    </div>
  );
}
