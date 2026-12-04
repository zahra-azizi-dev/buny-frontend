
"use client";
import Link from "next/link";
import Image from "next/image";

export default function ThankYouPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F7] px-4 py-10 sm:px-5 sm:py-12">
      <div className="w-full max-w-2xl text-center">
        <div className="relative mx-auto mb-5 h-44 w-44 sm:mb-6 sm:h-56 sm:w-56">
          <Image
            src="/icons/Kawaii Mouse Thank You Illustration.png"
            alt="Thank you"
            fill
            className="object-contain"
          />

          <span className="absolute left-3 top-5 text-xl sm:text-2xl">✦</span>
          <span className="absolute right-3 top-10 text-lg sm:text-xl">♡</span>
          <span className="absolute bottom-8 left-0 text-base sm:text-lg">✦</span>
        </div>
        <h1 className="font-[Fredoka] text-3xl font-medium leading-snug text-[#302A26] sm:text-4xl md:text-5xl">
          Thank You for Your Order! ♡
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#80746C] sm:mt-5 md:text-base">
          Your order has been successfully placed!
          <br />
          We’re so happy to have you shop with us.
        </p>

        <p className="mt-3 text-xs leading-6 text-[#719378] sm:text-sm">
          Your little one’s new favorite outfit is on its way!
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#719378] transition hover:bg-[#607F66] sm:mt-8 sm:px-8 sm:py-3.5"
        >
          <span>Continue Shopping</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}
