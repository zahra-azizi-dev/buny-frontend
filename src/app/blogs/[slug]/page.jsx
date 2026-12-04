import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default async function Blog({ params }) {
  const { slug } = await params;

  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, title, slug, excerpt, image_url, published_at, content, content_2, quote, gallery_image_2",
    )
    .eq("slug", slug)
    .single();

  if (error) {
    return (notFound());
  }

  const { data: recent } = await supabase
    .from("posts")
    .select("id, title, slug, image_url, published_at")
    .neq("id", data.id)
    .order("published_at", { ascending: false })
    .limit(3);

  return (
    <main className="w-full overflow-hidden bg-[#fffdfb]">
      <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 sm:pt-8 lg:px-10">
        <div className="flex min-w-0 items-center gap-1.5 overflow-hidden text-xs text-[#817970] sm:gap-2 sm:text-[13px]">
          <Link
            href="/"
            className="shrink-0 transition-colors hover:text-[#c95f1a]"
          >
            Home
          </Link>

          <ChevronRight size={14} className="shrink-0" />

          <Link
            href="/blogs"
            className="shrink-0 transition-colors hover:text-[#c95f1a]"
          >
            Blog
          </Link>

          <ChevronRight size={14} className="shrink-0" />

          <span className="min-w-0 truncate text-[#c95f1a]">
            {data.title}
          </span>
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-[1440px] px-4 sm:mt-8 sm:px-6 lg:px-10">
        <div className="relative h-[240px] w-full overflow-hidden sm:h-[350px] md:h-[460px] lg:h-[620px]">
          <Image
            src={data.image_url}
            alt={data.title}
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-16">

          <article className="min-w-0">

            <div className="max-w-[900px]">
              <h1 className="break-words font-[Lato] text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#20201e] sm:text-4xl md:text-5xl lg:text-[60px]">
                {data.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[#9a7762] sm:mt-4 sm:text-[12px]">
                <span className="text-[#d96f2f]">●</span>

                {new Date(data.published_at).toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  },
                )}
              </div>
            </div>

            <div className="mt-6 max-w-[820px] border-l-[3px] border-[#d96f2f] pl-4 sm:mt-7 sm:pl-5 md:pl-6">
              <p className="text-[15px] font-medium leading-[1.7] text-[#4e4944] sm:text-[17px] md:text-[19px]">
                {data.excerpt}
              </p>
            </div>

            <div className="mt-6 max-w-[780px] break-words text-[15px] leading-[1.8] text-[#4f4a45] sm:mt-7 sm:text-[16px] md:text-[17px]">
              {data.content.split("\n").map((paragraph, index) => {

                if (!paragraph.trim()) return null;

                const isHeading =
                  paragraph.trim().length < 45 &&
                  !paragraph.includes(".") &&
                  !paragraph.includes(",");

                return isHeading ? (

                  <h2
                    key={index}
                    className="mb-3 mt-6 text-lg font-semibold leading-tight text-[#292724] sm:mt-7 sm:text-[21px]"
                  >
                    {paragraph.trim()}
                  </h2>

                ) : (

                  <p
                    key={index}
                    className="mb-4"
                  >
                    {paragraph.trim()}
                  </p>

                );
              })}
            </div>

            <blockquote className="my-8 max-w-[820px] border-l-[4px] border-[#719378] bg-[#eef3ee] px-4 py-5 sm:my-10 sm:px-6 sm:py-6 md:px-8 md:py-7">
              <p className="font-[Lato] text-base font-medium leading-[1.6] text-[#354138] sm:text-[19px] md:text-[22px]">
                “{data.quote}”
              </p>
            </blockquote>

            <div className="relative mt-8 aspect-[16/10] w-full max-w-[900px] overflow-hidden sm:mt-10">
              <Image
                src={data.gallery_image_2}
                alt={data.title}
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="mt-6 max-w-[780px] break-words text-[15px] leading-[1.8] text-[#4f4a45] sm:mt-8 sm:text-[16px] md:text-[17px]">
              {data.content_2
                ?.split("\n")
                .map((paragraph, index) => {

                  if (!paragraph.trim()) return null;

                  const isHeading =
                    paragraph.trim().length < 45 &&
                    !paragraph.includes(".") &&
                    !paragraph.includes(",");

                  return isHeading ? (

                    <h2
                      key={index}
                      className="mb-3 mt-6 text-lg font-semibold leading-tight text-[#292724] sm:mt-7 sm:text-[21px]"
                    >
                      {paragraph.trim()}
                    </h2>

                  ) : (

                    <p
                      key={index}
                      className="mb-4"
                    >
                      {paragraph.trim()}
                    </p>

                  );
                })}
            </div>
          </article>

          <aside className="min-w-0 lg:pt-1">
            <div className="lg:sticky lg:top-8">

              <div className="border-t-2 border-[#719378] pt-4">
                <h2 className="font-[Lato] text-[17px] font-semibold text-[#252522] sm:text-[18px]">
                  About Buny
                </h2>

                <p className="mt-3 text-[13px] leading-[1.8] text-[#706b65] sm:text-[14px]">
                  Little styles, big adventures. Discover simple and beautiful
                  ideas for dressing little ones.
                </p>
              </div>

              <div className="mt-7 border-t border-[#e8e1da] pt-4 sm:mt-8">
                <h2 className="font-[Lato] text-[17px] font-semibold text-[#252522] sm:text-[18px]">
                  Recent Posts
                </h2>

                <div className="mt-4 flex flex-col gap-4 sm:mt-5 sm:gap-5">
                  {recent.map((val) => (

                    <div
                      key={val.id}
                      className="group flex gap-3"
                    >
                      <Link
                        href={`/blogs/${val.slug}`}
                        className="relative h-[68px] w-[78px] shrink-0 overflow-hidden sm:h-[72px] sm:w-[86px]"
                      >
                        <Image
                          src={val.image_url}
                          alt={val.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      <div className="min-w-0">
                        <Link href={`/blogs/${val.slug}`}>
                          <h3 className="break-words text-xs font-semibold leading-[1.45] text-[#292724] transition-colors group-hover:text-[#c95f1a] sm:text-[13px]">
                            {val.title}
                          </h3>
                        </Link>

                        <p className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.05em] text-[#a49a91] sm:text-[10px]">
                          {new Date(
                            val.published_at,
                          ).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              timeZone: "UTC",
                            },
                          )}
                        </p>
                      </div>
                    </div>

                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-[#e8e1da] pt-4 sm:mt-8">
                <h2 className="font-[Lato] text-[17px] font-semibold text-[#252522] sm:text-[18px]">
                  Follow Us
                </h2>

                <div className="mt-4 flex items-center gap-2.5">
                  {["f", "p", "◎", "x"].map((icon) => (

                    <Link
                      key={icon}
                      href="#"
                      className="flex size-8 items-center justify-center bg-[#f1f4ef] text-[12px] font-medium text-[#56675a] transition-all duration-300 hover:bg-[#719378] hover:text-white sm:size-9"
                    >
                      {icon}
                    </Link>

                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}