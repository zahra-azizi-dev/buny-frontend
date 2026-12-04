"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaBehance,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTiktok,
  FaTwitter,
} from "react-icons/fa";

const CLOUD_IMG = "/icons/footer-1.png";
const EMAIL_BOX_IMG = "/icons/ellipse-3.png";

const socials = [
  { label: "TikTok", icon: FaTiktok },
  { label: "Twitter", icon: FaTwitter },
  { label: "Facebook", icon: FaFacebookF },
  { label: "Behance", icon: FaBehance },
];

const decorations = [
  {
    src: "/icons/teddy-3.png",
    size: 140,
    position: "bottom-0 left-0 w-[90px] md:w-[130px]",
    hidden: "-translate-x-20",
    delay: 400,
  },
  {
    src: "/icons/balloon.png",
    size: 100,
    position: "left-[6%] top-[52%] hidden w-[55px] md:block",
    hidden: "translate-y-20",
    delay: 600,
  },
  {
    src: "/icons/leaves-2.png",
    size: 80,
    position: "right-[10%] top-[38%] hidden w-[70px] md:block",
    hidden: "translate-y-20",
    delay: 800,
  },
  {
    src: "/icons/dragonfly.png",
    size: 60,
    position: "bottom-8 right-[8%] w-[28px] md:w-[38px]",
    hidden: "translate-x-20",
    delay: 1000,
  },
];

export default function Footer() {
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="relative w-full overflow-hidden">
      <div
        style={{ backgroundImage: `url("${CLOUD_IMG}")` }}
        className={`relative min-h-[640px] bg-cover bg-top bg-no-repeat px-6 pb-8 pt-40 text-center transition-all duration-1000 ease-out md:min-h-[720px] md:pt-56 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
      >
        {decorations.map((val) => (
          <Image
            key={val.src}
            src={val.src}
            alt=""
            width={val.size}
            height={val.size}
            style={{ transitionDelay: `${val.delay}ms` }}
            className={`absolute h-auto transition-all duration-1000 ease-out ${val.position} ${
              isVisible
                ? "translate-x-0 translate-y-0 opacity-100"
                : `opacity-0 ${val.hidden}`
            }`}
          />
        ))}
        <div
          style={{ transitionDelay: "300ms" }}
          className={`relative z-10 mx-auto max-w-2xl transition-all duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <Link href="/" className="inline-block">
            <Image
              src="/icons/logo.png"
              alt="Buny"
              width={120}
              height={40}
              className="w-[110px]"
            />
          </Link>

          <div className="mt-6 space-y-3 text-sm leading-6 text-gray-600 md:text-base">
            <p>
              Your address line 1
              <br />
              Your address line 2
            </p>
            <p>Call us now: +98 000 000 0000</p>
            <p>Email: hello@buny.com</p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-5">
            {socials.map((val) => {
              const Icon = val.icon;
              return (
                <span
                  key={val.label}
                  aria-label={val.label}
                  className="cursor-pointer text-[#719378] transition-colors hover:text-[#c65412]"
                >
                  <Icon size={16} />
                </span>
              );
            })}
          </div>
          <form
            style={{ backgroundImage: `url("${EMAIL_BOX_IMG}")` }}
            className="mx-auto mt-10 flex h-[84px] max-w-xl items-center bg-[length:100%_100%] bg-no-repeat px-8 md:h-[96px] md:px-14"
          >
            <input
              type="email"
              placeholder="Email..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              className="shrink-0 pl-4 font-[Fredoka] text-sm text-gray-800 transition-colors hover:text-[#c65412] md:text-base"
            >
              Subscribe
            </button>
          </form>
          <div className="mt-10 flex flex-col items-center gap-4 text-xs text-gray-500 md:text-sm">
            <p>
              © 2026 <span className="font-medium text-gray-800">Buny</span>.
              All rights reserved.
            </p>

            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-white/70 py-1 pl-1 pr-4 transition hover:bg-white"
              >
                <Image
                  src="/icons/zar.jpg"
                  alt="Zahra"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="font-[Fredoka] text-xs text-gray-700">
                  Built by Zahra
                </span>
              </button>

              <div className="invisible absolute bottom-full left-1/2 z-20 mb-3 w-64 -translate-x-1/2 translate-y-2 rounded-2xl bg-white p-4 text-left opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="flex items-center gap-3">
                  <Image
                    src="/icons/zar.jpg"
                    alt="Zahra"
                    width={100}
                    height={100}
                    className="h-40 w-32 rounded-2xl object-cover"
                  />
                  <div>
                    <p className="font-[Fredoka] text-base text-gray-800">
                      Zahra
                    </p>
                    <p className="text-xs text-[#719378]">
                      Front-end Developer
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-5 text-gray-500">
                  I designed and built this store with Next.js, Tailwind and
                  Supabase.
                </p>

                <div className="mt-3 flex gap-3 text-gray-500">
                  <a
                    href="https://github.com/zahra-azizi-dev"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="transition-colors hover:text-[#c65412]"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href="https://linkedin.com/in/zahra azizi"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-[#c65412]"
                  >
                    <FaLinkedinIn size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
