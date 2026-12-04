import Image from "next/image";
import Link from "next/link";
import Blogs from "@/components/Blogs";
import BrandSlider from "@/components/BrandSlider";

const features = [
  {
    image: "/icons/shipping.png",
    title: "Free Shipping",
    text: "Orders over $500 ship for free.",
  },
  {
    image: "/icons/payments.png",
    title: "Secure Payments",
    text: "Pay safely when your order arrives.",
  },
  {
    image: "/icons/returns.png",
    title: "14-Day Returns",
    text: "Not happy? Return it within 14 days.",
  },
];

export default function AboutPage() {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="relative -mt-[68px] h-[420px] w-full overflow-hidden sm:-mt-[72px] sm:h-[480px] md:h-[600px] lg:-mt-[78px] lg:h-[760px]">
        <Image
          src="/icons/bg-about.jpg"
          alt="Smiling baby"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 px-5 pb-8 sm:gap-5 sm:px-8 sm:pb-10 md:flex-row md:items-end md:justify-between md:px-10 md:pb-16 lg:px-16 lg:pb-24">
          <h1 className="font-[Fredoka] text-4xl font-medium text-gray-800 sm:text-5xl md:text-6xl lg:text-7xl">
            About Us
          </h1>
          <p className="max-w-sm text-xs leading-6 text-gray-700 sm:text-sm sm:leading-7 md:text-base">
            Buny is a kids store made for playful days and cozy nights. We pick
            soft, safe and colorful pieces for little ones.
          </p>
        </div>
      </div>

      <div className="bg-[#C4CDCE]/20 px-5 py-14 sm:px-8 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-[Fredoka] text-xs tracking-wide text-[#DB915F] sm:text-sm">
            OUR COLLECTION
          </p>
          <h2 className="font-[Fredoka] text-2xl font-medium text-gray-800 sm:text-3xl md:text-5xl">
            Baby Outfits & Sets
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:mt-5 sm:leading-7 md:text-base">
            From everyday basics to special occasion looks, every piece is
            chosen to be gentle on skin and easy for parents to love.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-[#DB915F] px-8 py-3 font-[Fredoka] text-sm text-white transition duration-200 hover:-translate-y-0.5 hover:opacity-90 sm:mt-8 sm:px-9"
          >
            Shop Now
          </Link>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1760px] px-4 pt-12 sm:px-6 sm:pt-16 md:px-10 md:pt-28">
        <div className="relative h-[320px] w-full overflow-hidden bg-[url('/icons/bg-paralax.jpg')] bg-cover bg-center sm:h-[400px] md:h-[480px] md:bg-fixed lg:h-[550px]">
          <div className="absolute inset-0 bg-black/10" />

          <div className="absolute inset-0 z-10 flex flex-col justify-center px-5 sm:px-8 md:px-12 lg:px-24">
            <div className="relative w-fit">
              <span className="absolute -right-3 -top-3 z-0 h-10 w-10 rounded-full bg-[#E8A0B4]/70 sm:h-14 sm:w-14 md:h-20 md:w-20" />
              <h2 className="relative z-10 max-w-[300px] font-[Fredoka] text-3xl font-medium text-white sm:max-w-none sm:text-4xl md:text-5xl lg:text-6xl">
                Kids Clothes Lookbook
              </h2>
            </div>
            <p className="mt-4 max-w-md text-xs leading-6 text-white sm:mt-6 sm:text-sm sm:leading-7 md:text-base">
              Playful colors, soft fabrics and styles that grow with your little
              one, all in one place.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1760px] px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-12">
          {features.map((item) => (
            <div key={item.title} className="text-center">
              <Image
                src={item.image}
                alt={item.title}
                width={80}
                height={80}
                className="mx-auto h-14 w-14 object-contain sm:h-16 sm:w-16 md:mx-0"
              />
              <h3 className="mt-4 font-[Fredoka] text-lg text-gray-800 sm:mt-6 sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Blogs />

      <div className="mx-auto w-full max-w-[1760px] px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-24">
        <div className="mb-8 flex justify-center sm:mb-10">
          <div className="relative w-fit">
            <span className="absolute left-1/2 top-1/2 z-0 h-12 w-12 -translate-x-1/2 -translate-y-[35%] rounded-full bg-[#F4D6DF]/80 sm:h-14 sm:w-14 md:h-20 md:w-20" />
            <h2 className="relative z-10 text-center font-[Fredoka] text-2xl font-medium text-gray-800 sm:text-3xl md:text-4xl">
              Find us in
            </h2>
          </div>
        </div>
        <BrandSlider/>
      </div>
    </section>
  );
}