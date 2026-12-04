import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";

export default async function RelatedProducts({ productId, categoryIds }) {
  if (!categoryIds?.length) return null;
  const { data: relations, error } = await supabase
    .from("product_categories")
    .select("product_id")
    .in("category_id", categoryIds)
    .neq("product_id", productId);
  if (error || !relations?.length) return null;
  const relatedIds = [...new Set(relations.map((item) => item.product_id))];
  const { data: products, error: productsError } = await supabase
    .from("products")
    .select(
      `
      *,
product_categories(category_id, categories(name)),
      product_colors(id, color_name, color_hex, image_url, sort_order),
      product_images(image_url, sort_order),
      product_brands(brands(name)),
      product_sizes(sizes(name)),
      product_tags(tags(name))
    `,
    )
    .in("id", relatedIds)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(4);

  if (productsError || !products?.length) return null;

  return (
    <section className="mt-12 px-4 sm:mt-16 sm:px-6 lg:px-0">
      <h2 className="mb-6 text-center font-[Fredoka] text-2xl font-medium text-gray-800 sm:mb-8 sm:text-3xl">
        Related Products
      </h2>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
