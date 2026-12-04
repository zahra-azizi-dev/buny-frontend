import { supabase } from "@/lib/supabase";
export async function fetchCart() {
  const { data, error } = await supabase
    .from("cart_items")
    .select(
      `
      id,
      quantity,
      color_id,
      size_id,
      products (
        id, name, price, sale_price, stock,
        product_images ( image_url, sort_order )
      ),
      product_colors ( color_name, image_url ),
      sizes ( name )
    `,
    )
    .order("created_at");
  if (error) {
    console.error(error);
    return null;
  }
  return data.map((row) => {
    const images = [...(row.products.product_images ?? [])].sort(
      (a, b) => a.sort_order - b.sort_order,
    );
    return {
      cartItemId: row.id,
      id: row.products.id,
      name: row.products.name,
      price: Number(row.products.sale_price ?? row.products.price),
      colorId: row.color_id ?? undefined,
      colorName: row.product_colors?.color_name,
      sizeId: row.size_id ?? undefined,
      sizeName: row.sizes?.name,
      quantity: row.quantity,
      image: row.product_colors?.image_url ?? images[0]?.image_url,
      stock: row.products.stock,
    };
  });
}
export async function addCartItem(item) {
  let query = supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("product_id", item.id);
  query = item.colorId
    ? query.eq("color_id", item.colorId)
    : query.is("color_id", null);
  query = item.sizeId
    ? query.eq("size_id", item.sizeId)
    : query.is("size_id", null);
  const { data: existing, error: findError } = await query.maybeSingle();
  if (findError) {
    console.error(findError);
    return false;
  }
  const wanted = (existing?.quantity ?? 0) + item.quantity;
  const quantity = Math.min(wanted, item.stock);
  if (quantity < 1) return false;
  const { error } = existing
    ? await supabase
        .from("cart_items")
        .update({ quantity })
        .eq("id", existing.id)
    : await supabase.from("cart_items").insert({
        product_id: item.id,
        color_id: item.colorId ?? null,
        size_id: item.sizeId ?? null,
        quantity,
      });

  if (error) {
    console.error(error);
    return false;
  }
  return true;
}
export async function updateCartItemQuantity(cartItemId, quantity) {
  const { error } = await supabase
    .from("cart_items")
    .update({ quantity })
    .eq("id", cartItemId);

  if (error) {
    console.error(error);
    return false;
  }
  return true;
}
export async function removeCartItem(cartItemId) {
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("id", cartItemId);

  if (error) {
    console.error(error);
    return false;
  }
  return true;
}
export async function clearCartItems(userId) {
  const { data, error } = await supabase
    .from("cart_items")
    .delete()
    .eq("user_id", userId)
    .select();
  return !error;
}
