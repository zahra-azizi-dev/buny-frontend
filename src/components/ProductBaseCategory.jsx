import { supabase } from "@/lib/supabase";
import ProductCategoryRow from "./ProductCategoryRow";

export default async function ProductBaseCategory() {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      product_categories(categories(name,slug,id)),
      product_colors(id, color_name, color_hex, image_url, sort_order),
      product_images(image_url, sort_order),
      product_brands(brands(name)),
      product_sizes(sizes(name)),
      product_tags(tags(name))
    `,
    )
    .order("created_at", { ascending: false })
    .order("sort_order", { referencedTable: "product_colors" })
    .order("sort_order", { referencedTable: "product_images" });
  if (error) {
    return <p>There is problem</p>;
  }
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug")
    .order("name");

  return <ProductCategoryRow products={data} categories={categories} />;
}
