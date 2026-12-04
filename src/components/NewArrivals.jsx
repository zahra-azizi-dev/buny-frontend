
import { supabase } from "@/lib/supabase";
import ProductCard from "./ProductCard";
import ProductSlider from "./ProductSlider";

export default async function NewArrivals() {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      product_categories(categories(name)),
      product_colors(id, color_name, color_hex, image_url, sort_order),
      product_images(image_url, sort_order),
      product_brands(brands(name)),
      product_sizes(sizes(name)),
      product_tags(tags(name))
    `,
    )
    .order("created_at", { ascending: false })
    .order("sort_order", { referencedTable: "product_colors" })
    .order("sort_order", { referencedTable: "product_images" })
    .limit(7);

  if (error) {
    return <p>There is problem</p>;
  }

  return (
    <section className="px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-16 lg:py-16">
      <div className="text-center">
        <div className="relative inline-block">
          <span className="absolute -top-2 left-[40%] h-12 w-15 rounded-full bg-[#f8dde0]" />

          <h2 className="relative text-xl font-medium text-[#222] font-[family-name:var(--font-fredoka)] sm:text-2xl">
            Recommended For You
          </h2>
        </div>

        <h3 className="mt-3 text-sm text-gray-500 font-[family-name:var(--font-lato)] sm:mt-4 sm:text-base lg:text-lg">
          Fashion Meets Function, On-trend Style
        </h3>
      </div>

      <ProductSlider products={data} />
    </section>
  );
}
