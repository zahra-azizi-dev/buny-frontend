import { supabase } from "@/lib/supabase";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default async function PagePostes() {
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, image_url, published_at")
    .order("published_at", { ascending: false });

  if (error) {
    return <p>There is problem</p>;
  }

  return (
    <main className="w-full overflow-hidden bg-[#fffdf9]">
      <section className="relative overflow-hidden">
        <div className="absolute -left-16 top-10 h-32 w-32 rounded-full bg-[#f4d9c8]/40 blur-2xl sm:-left-20 sm:h-40 sm:w-40" />
        <div className="absolute -right-16 bottom-0 h-40 w-40 rounded-full bg-[#dce8dc]/50 blur-2xl sm:-right-20 sm:h-52 sm:w-52" />

        <div className="relative mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 md:py-24 lg:px-10 lg:py-28">
          <div className="max-w-[850px]">
            <p className="mb-3 font-[Fredoka] text-xs uppercase tracking-[0.18em] text-[#d47742] sm:mb-4 sm:text-sm">
              Buny Journal
            </p>

            <h1 className="font-[Lato] text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#252522] sm:text-5xl md:text-6xl lg:text-[78px]">
              Little stories,
              <br />
              <span className="font-[Fredoka] text-[#719378]">
                big adventures.
              </span>
            </h1>

            <p className="mt-4 max-w-[650px] text-sm leading-7 text-[#6f6861] sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
              Discover little moments, playful ideas, timeless styles and
              beautiful inspiration for everyday adventures.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="mb-8 flex flex-col gap-3 border-b border-[#e8e0d7] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#999087] sm:text-xs">
              Latest stories
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#292724] sm:text-2xl">
              From the Buny world
            </h2>
          </div>

          <span className="hidden text-sm text-[#999087] sm:block">
            Explore our latest posts
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3 lg:gap-y-14">
          {data.map((val) => (
            <article key={val.id} className="group min-w-0">
              <Link
                href={`/blogs/${val.slug}`}
                className="relative block aspect-[4/3] overflow-hidden bg-[#eee8e1]"
              >
                <Image
                  src={val.image_url}
                  alt={val.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/5" />

                <div className="absolute right-3 top-3 flex size-9 translate-y-2 items-center justify-center bg-white/95 text-[#292724] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:right-5 sm:top-5 sm:size-11">
                  <ArrowUpRight size={19} strokeWidth={1.7} />
                </div>
              </Link>

              <div className="pt-4 sm:pt-5">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[#a19890] sm:text-[11px] sm:tracking-[0.1em]">
                  <CalendarDays size={13} strokeWidth={1.8} />

                  {new Date(val.published_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </div>

                <Link href={`/blogs/${val.slug}`}>
                  <h3 className="mt-2 max-w-[430px] break-words text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-[#292724] transition-colors duration-300 group-hover:text-[#d06f35] sm:mt-3 sm:text-[23px]">
                    {val.title}
                  </h3>
                </Link>

                <Link
                  href={`/blogs/${val.slug}`}
                  className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#719378] transition-all duration-300 hover:gap-3 hover:text-[#d06f35] sm:mt-4 sm:text-[12px] sm:tracking-[0.12em]"
                >
                  Read story
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}