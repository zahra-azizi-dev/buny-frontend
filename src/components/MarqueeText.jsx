
export default function MarqueeText() {
  const message = "Beautiful things for small people with big personalities";

  return (
    <section className="w-full overflow-hidden border-y border-gray-100 bg-white py-5 sm:py-7">
      <div className="marquee-track flex w-max items-center">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            aria-hidden={item !== 1}
            className="flex shrink-0 items-center gap-6 px-5 sm:gap-8 sm:px-8"
          >
            <span className="whitespace-nowrap font-[Nunito] text-2xl font-medium text-gray-800 sm:text-3xl lg:text-4xl">
              {message}
            </span>

            <span className="text-3xl text-[#DB915F] sm:text-4xl">
              ♥
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
