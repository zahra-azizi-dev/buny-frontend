import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="relative h-[240px] w-full overflow-hidden sm:h-[280px] md:h-[400px]">
        <Image
          src="/icons/Cozy Nursery Balloon Banner.png"
          alt="Contact"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <h1 className="font-[Fredoka] text-3xl font-medium text-gray-800 sm:text-4xl md:text-5xl">
            Contact
          </h1>

          <nav className="mt-3 flex items-center gap-2 font-[Fredoka] text-xs text-gray-600 sm:mt-4 sm:text-sm">
            <Link href="/" className="transition hover:text-black">
              Home
            </Link>

            <ChevronRight size={14} />

            <span className="text-gray-500">Contact</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="mb-3 font-[Fredoka] text-xs tracking-wide text-[#DB915F] sm:text-sm">
              GET IN TOUCH
            </p>

            <h2 className="font-[Fredoka] text-2xl font-medium text-gray-800 sm:text-3xl md:text-4xl">
              We'd love to hear from you
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:mt-4">
              Have a question about our products or your order? Send us a
              message and we will get back to you soon.
            </p>

            <ContactForm />
          </div>

          <div className="min-w-0 lg:pt-10">
            <div className="space-y-6 sm:space-y-8">
              <div className="flex gap-3 border-b border-gray-200 pb-6 sm:gap-4 sm:pb-7">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C4CDCE]/40 sm:h-10 sm:w-10">
                  <MapPin size={18} className="text-gray-700" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-[Fredoka] text-base text-gray-800 sm:text-lg">
                    Address
                  </h3>

                  <p className="mt-2 break-words text-sm leading-6 text-gray-500">
                    Your address goes here
                  </p>
                </div>
              </div>

              <div className="flex gap-3 border-b border-gray-200 pb-6 sm:gap-4 sm:pb-7">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C4CDCE]/40 sm:h-10 sm:w-10">
                  <Phone size={18} className="text-gray-700" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-[Fredoka] text-base text-gray-800 sm:text-lg">
                    Phone
                  </h3>

                  <p className="mt-2 break-all text-sm text-gray-500">
                    +98 000 000 0000
                  </p>
                </div>
              </div>

              <div className="flex gap-3 border-b border-gray-200 pb-6 sm:gap-4 sm:pb-7">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C4CDCE]/40 sm:h-10 sm:w-10">
                  <Mail size={18} className="text-gray-700" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-[Fredoka] text-base text-gray-800 sm:text-lg">
                    Email
                  </h3>

                  <p className="mt-2 break-all text-sm text-gray-500">
                    hello@buny.com
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-[Fredoka] text-base text-gray-800 sm:text-lg">
                  Opening Time
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Monday - Saturday
                  <br />
                  9:00 AM - 8:00 PM
                </p>
              </div>
            </div>

            <div className="mt-8 sm:mt-10">
              <h3 className="font-[Fredoka] text-base text-gray-800 sm:text-lg">
                Follow Us
              </h3>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-3 text-xs text-gray-500 sm:gap-5 sm:text-sm">
                <span className="cursor-pointer transition hover:text-[#DB915F]">
                  TikTok
                </span>

                <span className="cursor-pointer transition hover:text-[#DB915F]">
                  Instagram
                </span>

                <span className="cursor-pointer transition hover:text-[#DB915F]">
                  Facebook
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-5 pb-12 sm:px-8 sm:pb-16 md:px-10 md:pb-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 text-center sm:mb-8">
            <p className="font-[Fredoka] text-xs tracking-wide text-[#DB915F] sm:text-sm">
              FIND US
            </p>

            <h2 className="mt-2 font-[Fredoka] text-2xl text-gray-800 sm:text-3xl">
              Come visit us
            </h2>
          </div>

          <div className="h-[240px] w-full overflow-hidden bg-[#C4CDCE]/20 sm:h-[300px] md:h-[380px]">
            <iframe
              src="https://maps.google.com/maps?q=London%20Eye%2C%20London%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near"
              title="Map"
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}