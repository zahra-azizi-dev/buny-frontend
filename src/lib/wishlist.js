import { supabase } from "@/lib/supabase";
export async function fetchWishlist() {
  const { data, error } = await supabase
    .from("wishlist_items")
    .select(
      `
      id,
      products (
        id, name, slug, price, sale_price, stock,
        product_images ( image_url, sort_order )
      )
    `,
    )
    .order("created_at");
  if (error) {
    console.error(error);
    return null;
  }
  return data
    .filter((row) => row.products)
    .map((row) => ({
      ...row.products,
      product_images: [...(row.products.product_images ?? [])].sort(
        (a, b) => a.sort_order - b.sort_order,
      ),
    }));
}
export async function addWishlistItem(productId) {
  const { error } = await supabase
    .from("wishlist_items")
    .insert({ product_id: productId });
  if (error) {
    console.error(error);
    return false;
  }
  return true;
}

export async function removeWishlistItem(productId) {
  const { error } = await supabase
    .from("wishlist_items")
    .delete()
    .eq("product_id", productId);

  if (error) {
    console.error(error);
    return false;
  }
  return true;
}