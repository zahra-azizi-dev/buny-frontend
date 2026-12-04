
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import ShopSidebar from "@/components/ShopSidebar";
import ShopHero from "@/components/ShopHero";
export default async function ShopPage({ searchParams }) {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
    *,
    product_categories(categories(name,slug)),
    product_colors(id, color_name, color_hex, image_url, sort_order),
    product_images(image_url, sort_order),
    product_brands(brands(name)),
    product_sizes(sizes(name)),
    product_tags(tags(name))

  `,
    )
    .order("sort_order", { referencedTable: "product_colors" })
    .order("sort_order", { referencedTable: "product_images" });
  if (error) {
    return <p>There is problem</p>;
  }
  const uniqueColors = [
    ...new Map(
      data.flatMap((val) => val.product_colors).map((c) => [c.color_hex, c]),
    ).values(),
  ];
  const params = await searchParams;
  const { data: categories } = await supabase.from("categories").select("*");
  const { data: brands } = await supabase.from("brands").select("*");
  const { data: sizes } = await supabase.from("sizes").select("*");
  const selected = params.color?.split(",").filter(Boolean) ?? [];
  const selecCategory = params.category;
  const selectSize = params.size;
  const prices = data.map((val) => val.price);
  const highestPrice = Math.max(...prices);
  const lowestPrice = Math.min(...prices);
  const minPrice = params.minPrice ? Number(params.minPrice) : 0;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : highestPrice;
  const selectBrand = params.brand;
  const filteredProducts = data.filter((product) => {
    const hasSelectedColor =
      selected.length === 0 ||
      product.product_colors.some((c) =>
        selected.includes(c.color_hex.replace("#", "")),
      );
    const hasSelectedCategory =
      !selecCategory ||
      product.product_categories.some(
        (c) => c.categories.slug === selecCategory,
      );
    const hasPriceInRange =
      product.price >= minPrice && product.price <= maxPrice;
    const hasSelectedBrand =
      !selectBrand ||
      product.product_brands.some((b) => b.brands.name === selectBrand);
    const hasSelectedSize =
      !selectSize ||
      product.product_sizes.some((s) => s.sizes.name === selectSize);
    return (
      hasSelectedColor &&
      hasSelectedCategory &&
      hasPriceInRange &&
      hasSelectedBrand &&
      hasSelectedSize
    );
  });
  return (
    <div className="w-full overflow-hidden">
      <div>
        <ShopHero categories={categories} />
      </div>
      <div className="flex flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 lg:px-10 xl:px-16">
        <ShopSidebar
          colors={uniqueColors}
          categories={categories}
          lowestPrice={lowestPrice}
          highestPrice={highestPrice}
          brands={brands}
          sizes={sizes}
        />
        <main className="min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
