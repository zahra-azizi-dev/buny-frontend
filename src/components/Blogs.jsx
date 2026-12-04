import { supabase } from "@/lib/supabase";
import Image from "next/image";
import Link from "next/link";
export default async function Blogs() {
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, image_url, published_at")
    .order("published_at", { ascending: false })
    .limit(3);

  if (error) {
    return <p>There is problem</p>;
  }

  return (
    <section className="w-full py-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="relative isolate grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <Image
            src="/icons/heart.png"
            alt="heart"
            width={150}
            height={150}
            className="absolute left-2 top-2 z-40 -rotate-12 object-contain lg:-left-14 lg:-top-14"
          />
          <div className="relative h-[520px] overflow-hidden md:h-[600px]">
            <Image
              src="/icons/banner-3.jpg"
              alt="Our Blog banner"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative flex h-full items-center justify-center px-8 text-center md:px-12">
              <div className="max-w-[560px] text-white">
                <h2 className="mb-7 text-4xl font-medium tracking-tight sm:text-5xl md:text-[52px]">
                  Our Blog
                </h2>
                <p className="text-sm leading-7 sm:text-base sm:leading-8">
                  Discover a wealth of inspiration and knowledge on Our Blog,
                  where we curate engaging content to fuel your passions and
                  pursuits.From in-depth articles to inspiring stories...
                </p>
              </div>
            </div>
          </div>
          <Image
            src="/icons/rainbow.png"
            alt="rainbow"
            width={180}
            height={180}
            className="absolute left-1/2 top-16 -z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          />
          <div className="flex flex-col justify-center">
            {data.map((val) => (
              <Link
              href={`/blogs/${val.slug}`}
                key={val.id}
                className="grid grid-cols-1 gap-6 py-4 md:grid-cols-[260px_1fr] md:gap-8"
              >
                <div className="relative h-[170px] w-full overflow-hidden">
                  <Image
                    src={val.image_url}
                    alt="picture"
                    fill
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="mb-4 flex items-center gap-2 text-sm text-[#719378]">
                    <span className="text-base">◷</span>
                    {new Date(val.published_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      timeZone: "UTC",
                    })}
                  </div>
                  <h3 className="mb-4 text-[18px] font-semibold leading-7 text-[#151515]">
                    {val.title}
                  </h3>
                  <p className="line-clamp-3 text-[15px] leading-7 text-[#777777]">
                    {val.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
