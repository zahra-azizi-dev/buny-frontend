import { supabase } from "@/lib/supabase";
import Image from "next/image";

export default async function BrandSlider() {
  const { data: brands, error } = await supabase
    .from("brands")
    .select("id, name, image_url")
    .not("image_url", "is", null)
    .order("id");

  if (error || !brands?.length) return null;

  return (
    <section className="my-12 w-full bg-[#f5f5f5] py-12 sm:my-16 sm:py-16">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-10 overflow-x-auto px-6 sm:gap-12 sm:px-10 lg:gap-16 lg:px-12">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="relative flex h-[90px] w-full items-center justify-center overflow-hidden"
          >
            <Image
              src={brand.image_url}
              alt={brand.name}
              width={180}
              height={80}
              className="h-auto max-h-[55px] w-[130px] object-contain transition-transform duration-300 hover:animate-[brand-wiggle_0.4s_ease-in-out_infinite] sm:w-full sm:max-w-[170px]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
