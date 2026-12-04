
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import FaqList from "@/components/FaqList";

export default function FaqPage() {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="relative h-[240px] w-full overflow-hidden sm:h-[280px] md:h-[400px]">
        <Image
          src="/icons/Cozy Nursery Balloon Banner.png"
          alt="FAQ"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <h1 className="font-[Fredoka] text-3xl font-medium text-gray-800 sm:text-4xl md:text-5xl">
            FAQ
          </h1>
          <nav className="mt-3 flex items-center gap-2 font-[Fredoka] text-xs text-gray-600 sm:mt-4 sm:text-sm">
            <Link href="/" className="transition hover:text-black">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-gray-500">FAQ</span>
          </nav>
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        <h2 className="mb-7 text-center font-[Fredoka] text-2xl font-medium leading-snug text-gray-800 sm:mb-10 sm:text-3xl md:text-4xl">
          Frequently Asked Questions
        </h2>
        <FaqList />
      </div>
    </section>
  );
}
