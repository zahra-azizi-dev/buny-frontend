"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { supabase } from "@/lib/supabase";
import { useShop } from "@/context/ShopProvider";
import SearchPanel from "./SearchPanel";
const pageLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];
export default function Header({ recentPosts, categories }) {
  const pathName = usePathname();
  const isHome = pathName === "/";
  const [isScroll, setIsScroll] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const router = useRouter();
  const showCloud = isHome && !isScroll;
  const isAbout = pathName === "/about";
  const isTransparent = isAbout && !isScroll;
  const { setIsSearchPanelOpen } = useShop();
  function handleScroll() {
    const scrollheader = window.scrollY;
    if (scrollheader > 10) {
      setIsScroll(true);
    } else {
      setIsScroll(false);
    }
  }
  const wishlist = useWishlistStore((state) => state.wishlist);
  const cartStore = useCartStore((state) => state.cartStore);
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [pathName]);
  async function logout() {
    await supabase.auth.signOut();
    router.push("/");
  }
  const username = user?.user_metadata?.username
    ? user.user_metadata.username.charAt(0).toUpperCase() +
      user.user_metadata.username.slice(1)
    : "Account";

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        showCloud
          ? "h-24 bg-[url('/icons/bg-header.png')] bg-cover bg-center sm:h-28 lg:h-32"
          : isTransparent
            ? "h-[68px] bg-transparent sm:h-[72px] lg:h-[78px]"
            : "h-[68px] bg-white shadow-sm sm:h-[72px] lg:h-[78px]"
      }`}
    >
      <div
        className={`mx-auto grid h-full w-full max-w-[1600px] grid-cols-3 items-center px-5 sm:px-7 lg:px-10 ${
          showCloud ? "lg:-mt-3" : ""
        }`}
      >
        <div className="flex items-center justify-start lg:hidden">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-start"
          >
            <span className="relative block h-[18px] w-[23px]">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-[23px] bg-[#333] transition-all duration-300 ${
                  isMobileMenuOpen ? "top-[8px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[8px] h-[1.5px] w-[23px] bg-[#333] transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[16px] h-[1.5px] w-[23px] bg-[#333] transition-all duration-300 ${
                  isMobileMenuOpen ? "top-[8px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
        <div className="flex items-center justify-center gap-4 lg:justify-start lg:gap-5">
          <Link
            href="/"
            className="shrink-0 transition-transform duration-200 hover:scale-[1.02]"
          >
            <Image
              src="/icons/logo.png"
              alt="Buny"
              width={120}
              height={40}
              priority
              className="w-[82px] sm:w-[95px] lg:w-[108px]"
            />
          </Link>
          <div className="hidden lg:block">
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen((prev) => !prev)}
                  aria-expanded={isUserMenuOpen}
                  className="group flex items-center gap-1.5 rounded-full px-1 py-1 transition-colors hover:bg-[#faf7f3]"
                >
                  <Image
                    src="/icons/star.png"
                    alt="Account"
                    width={45}
                    height={45}
                    className="h-[32px] w-[32px] object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                  <span className="max-w-[75px] font-[Fredoka] truncate text-[13px] font-medium text-[#333] transition-colors group-hover:text-[#c65412]">
                    {username}
                  </span>
                </button>

                {isUserMenuOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="fixed inset-0 z-40 cursor-default"
                      onClick={() => setIsUserMenuOpen(false)}
                    />

                    <div className="absolute left-0 top-full z-50 mt-3 w-48 border border-[#e9e4dd] bg-white py-2 shadow-[0_10px_30px_rgba(0,0,0,0.09)]">
                      <div className="border-b border-[#eeeae5] px-4 py-3">
                        <p className="text-[11px] text-[#999]">Signed in as</p>

                        <p className="mt-1 truncate text-sm font-medium text-[#333]">
                          {username}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logout();
                        }}
                        className="flex w-full font-[Fredoka] items-center gap-3 px-4 py-3 text-sm text-[#555] transition-colors hover:bg-[#faf7f3] hover:text-[#c65412]"
                      >
                        <Image
                          src="/icons/h1-rev-img-1-5 (1).png"
                          alt=""
                          width={26}
                          height={26}
                          className="h-6 w-6 object-contain"
                        />
                        Log out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                aria-label="Login"
                className="group flex items-center gap-1.5 rounded-full px-1 py-1"
              >
                <Image
                  src="/icons/star.png"
                  alt="Login"
                  width={45}
                  height={45}
                  className="h-[32px] w-[32px] object-contain transition-transform duration-200 group-hover:scale-105"
                />
                <span className="text-[16px] font-[Fredoka] font-medium text-[#333] transition-colors group-hover:text-[#c65412]">
                  {loading ? "" : "Login"}
                </span>
              </Link>
            )}
          </div>
        </div>
        <nav className="hidden items-center justify-center lg:flex">
          <ul className="flex items-center gap-8 xl:gap-10">
            <li>
              <Link
                href="/"
                className="text-[14px] font-medium tracking-[-0.01em] text-[#333] transition-colors hover:text-[#c65412]"
              >
                Home
              </Link>
            </li>
            <li className="group relative">
              <Link
                href="/shop"
                className="text-[14px] font-medium tracking-[-0.01em] text-[#333] transition-colors hover:text-[#c65412]"
              >
                Shop
              </Link>

              <div className="invisible absolute left-1/2 top-full z-50 w-[760px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="border border-[#e9e4dd] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.09)]">
                  <div className="grid grid-cols-[1fr_1.15fr]">
                    <div className="border-r border-[#e9e4dd] px-9 py-8">
                      <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#719378]">
                        Explore
                      </span>

                      <h3 className="font-[Fredoka] text-[25px] font-medium leading-tight text-[#292929]">
                        Little styles,
                        <br />
                        big adventures.
                      </h3>

                      <p className="mt-4 max-w-[250px] text-[13px] leading-6 text-[#777]">
                        Discover playful collections made for little ones and
                        their everyday adventures.
                      </p>
                    </div>

                    <div className="px-9 py-8">
                      <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#999]">
                        Discover
                      </span>

                      <h3 className="mb-4 font-[Fredoka] text-xl font-medium text-[#292929]">
                        Best categories
                      </h3>

                      <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                        {categories.map((val) => (
                          <Link
                            key={val.id}
                            href={`/shop?category=${val.slug}`}
                            className="group/category flex items-center justify-between border-b border-[#eeeae5] py-3 transition-colors hover:border-[#d5c7b9]"
                          >
                            <span className="text-[14px] font-medium text-[#555] transition-colors group-hover/category:text-[#c65412]">
                              {val.name}
                            </span>

                            <span className="text-[#aaa29b] opacity-0 transition-all group-hover/category:translate-x-1 group-hover/category:opacity-100 group-hover/category:text-[#c65412]">
                              →
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#e9e4dd] bg-[#faf8f5] px-9 py-3">
                    <p className="text-[11px] text-[#888078]">
                      Made for little moments & big smiles.
                    </p>
                  </div>
                </div>
              </div>
            </li>
            <li className="group relative">
              <Link
                href="/blogs"
                className="text-[14px] font-medium tracking-[-0.01em] text-[#333] transition-colors hover:text-[#c65412]"
              >
                Blog
              </Link>

              <div className="invisible absolute left-1/2 top-full z-50 w-[760px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="border border-[#e9e4dd] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.09)]">
                  <div className="grid grid-cols-[1fr_1.15fr]">
                    <div className="border-r border-[#e9e4dd] px-9 py-8">
                      <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#719378]">
                        Buny Journal
                      </span>

                      <h3 className="font-[Fredoka] text-[25px] font-medium leading-tight text-[#292929]">
                        Little stories,
                        <br />
                        big adventures.
                      </h3>

                      <p className="mt-4 max-w-[250px] text-[13px] leading-6 text-[#777]">
                        Little stories, playful ideas and inspiration for
                        everyday adventures.
                      </p>

                      <Link
                        href="/blogs"
                        className="mt-6 inline-flex items-center text-[12px] font-semibold uppercase tracking-[0.1em] text-[#719378] transition-colors hover:text-[#c65412]"
                      >
                        All posts <span className="ml-2">→</span>
                      </Link>
                    </div>

                    <div className="px-9 py-8">
                      <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#999]">
                        From our journal
                      </span>

                      <h3 className="mb-4 font-[Fredoka] text-xl font-medium text-[#292929]">
                        Recent posts
                      </h3>

                      <div className="flex flex-col gap-4">
                        {recentPosts.map((val) => (
                          <Link
                            key={val.id}
                            href={`/blogs/${val.slug}`}
                            className="group/post flex items-center gap-4"
                          >
                            <div className="relative h-16 w-24 shrink-0 overflow-hidden bg-[#f1f1f1]">
                              <Image
                                src={val.image_url}
                                alt={val.title}
                                fill
                                sizes="96px"
                                className="object-cover transition-transform duration-300 group-hover/post:scale-105"
                              />
                            </div>

                            <div>
                              <p className="text-[11px] text-[#719378]">
                                {new Date(val.published_at).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                    timeZone: "UTC",
                                  },
                                )}
                              </p>

                              <h4 className="mt-1 text-[14px] font-medium leading-5 text-[#333] transition-colors group-hover/post:text-[#c65412]">
                                {val.title}
                              </h4>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-[#e9e4dd] bg-[#faf8f5] px-9 py-3">
                    <p className="text-[11px] text-[#888078]">
                      Stories and inspiration for little ones.
                    </p>
                  </div>
                </div>
              </div>
            </li>
            <li className="group relative">
              <Link
                href="/about"
                className="text-[14px] font-medium tracking-[-0.01em] text-[#333] transition-colors hover:text-[#c65412]"
              >
                Page
              </Link>

              <div className="invisible absolute left-1/2 top-full z-50 w-[760px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="border border-[#e9e4dd] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.09)]">
                  <div className="grid grid-cols-[1fr_1.15fr]">
                    <div className="border-r border-[#e9e4dd] px-9 py-8">
                      <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#719378]">
                        Get to know us
                      </span>

                      <h3 className="font-[Fredoka] text-[25px] font-medium leading-tight text-[#292929]">
                        More about
                        <br />
                        Buny.
                      </h3>

                      <p className="mt-4 max-w-[250px] text-[13px] leading-6 text-[#777]">
                        Everything you need to know about us, our services and
                        how to get in touch.
                      </p>

                      <Link
                        href="/about"
                        className="mt-6 inline-flex items-center text-[12px] font-semibold uppercase tracking-[0.1em] text-[#719378] transition-colors hover:text-[#c65412]"
                      >
                        About us <span className="ml-2">→</span>
                      </Link>
                    </div>

                    <div className="px-9 py-8">
                      <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#999]">
                        Information
                      </span>

                      <h3 className="mb-4 font-[Fredoka] text-xl font-medium text-[#292929]">
                        Explore our pages
                      </h3>

                      <div className="flex flex-col">
                        {pageLinks.map((val) => (
                          <Link
                            key={val.label}
                            href={val.href}
                            className="group/page flex items-center justify-between border-b border-[#eeeae5] py-3 text-[14px] font-medium text-[#555] transition-colors hover:border-[#d5c7b9] hover:text-[#c65412]"
                          >
                            {val.label}

                            <span className="text-[#aaa29b] opacity-0 transition-all group-hover/page:translate-x-1 group-hover/page:opacity-100 group-hover/page:text-[#c65412]">
                              →
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#e9e4dd] bg-[#faf8f5] px-9 py-3">
                    <p className="text-[11px] text-[#888078]">
                      We are always happy to help.
                    </p>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>
        <div className="hidden items-center justify-end lg:flex">
          <button
            onClick={() => setIsSearchPanelOpen(true)}
            type="button"
            aria-label="Search"
            className="group flex h-10 w-10 shrink-0 items-center justify-center overflow-visible"
          >
            <Image
              src="/icons/SearchIcon.png"
              alt="Search"
              width={120}
              height={120}
              className="h-[60px] w-[60px] shrink-0 object-contain scale-[1.5] transition-transform duration-200 group-hover:scale-[1.6]"
            />
          </button>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="group relative ml-2 flex h-10 w-10 items-center justify-center"
          >
            <Image
              src="/icons/hearth.png"
              alt="Wishlist"
              width={45}
              height={45}
              className="h-[34px] w-[34px] object-contain transition-transform duration-200 group-hover:scale-105"
            />

            <span className="absolute -right-1 -top-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#c65412] px-1 text-[9px] font-semibold text-white">
              {wishlist.length}
            </span>
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="group relative ml-2 flex h-10 w-10 items-center justify-center"
          >
            <Image
              src={
                cartStore.length === 0
                  ? "/icons/cart-empty-large.png"
                  : "/icons/cart-full-large.png"
              }
              alt="Cart"
              width={45}
              height={45}
              className="h-[34px] w-[34px] object-contain transition-transform duration-200 group-hover:scale-105"
            />

            <span className="absolute -right-1 -top-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#c65412] px-1 text-[9px] font-semibold text-white">
              {cartStore.length}
            </span>
          </Link>
        </div>
        <div className="flex items-center justify-end lg:hidden">
          <Link
            href="/cart"
            aria-label="Cart"
            className="group relative flex h-10 w-10 items-center justify-center"
          >
            <Image
              src={
                cartStore.length === 0
                  ? "/icons/cart-empty-large.png"
                  : "/icons/cart-full-large.png"
              }
              alt="Cart"
              width={45}
              height={45}
              className="h-[34px] w-[34px] object-contain transition-transform duration-200 group-hover:scale-105"
            />

            <span className="absolute -right-1 -top-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#c65412] px-1 text-[9px] font-semibold text-white">
              {cartStore.length}
            </span>
          </Link>
        </div>
      </div>
      <div
        className={`absolute left-0 top-full z-50 w-full overflow-hidden bg-white shadow-[0_12px_25px_rgba(0,0,0,0.08)] transition-all duration-300 lg:hidden ${
          isMobileMenuOpen
            ? "visible max-h-[calc(100dvh-72px)] overflow-y-auto opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-7 pt-4 sm:px-8">
          <div className="flex flex-col">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b border-[#eeeae5] py-3.5 text-[15px] font-medium text-[#333] transition-colors hover:text-[#c65412]"
            >
              Home
            </Link>
            <div className="border-b border-[#eeeae5] py-3.5">
              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[15px] font-medium text-[#333] transition-colors hover:text-[#c65412]"
              >
                Shop
              </Link>

              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 pl-3">
                {categories.map((val) => (
                  <Link
                    key={val.id}
                    href={`/shop?category=${val.slug}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[13px] text-[#777] transition-colors hover:text-[#c65412]"
                  >
                    {val.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/blogs"
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b border-[#eeeae5] py-3.5 text-[15px] font-medium text-[#333] transition-colors hover:text-[#c65412]"
            >
              Blog
            </Link>
            <div className="border-b border-[#eeeae5] py-3.5">
              <Link
                href="/page"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[15px] font-medium text-[#333] transition-colors hover:text-[#c65412]"
              >
                Page
              </Link>

              <div className="mt-3 flex flex-col gap-3 pl-3">
                {pageLinks.map((val) => (
                  <Link
                    key={val.label}
                    href={val.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[13px] text-[#777] transition-colors hover:text-[#c65412]"
                  >
                    {val.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 border-t border-[#eeeae5] pt-3">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchPanelOpen(true);
              }}
              className="flex w-full items-center gap-3 py-3 text-left text-[14px] font-medium text-[#444] transition-colors hover:text-[#c65412]"
            >
              <Image
                src="/icons/SearchIcon.png"
                alt=""
                width={30}
                height={30}
                className="h-6 w-6 object-contain"
              />
              Search
            </button>

            {user ? (
              <>
                <div className="flex items-center gap-3 py-3">
                  <Image
                    src="/icons/star.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-7 w-7 object-contain"
                  />

                  <span className="text-[14px] font-medium text-[#444]">
                    {username}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    logout();
                  }}
                  className="flex w-full items-center gap-3 py-3 text-left text-[14px] font-medium text-[#777] transition-colors hover:text-[#c65412]"
                >
                  <Image
                    src="/icons/h1-rev-img-1-5 (1).png"
                    alt=""
                    width={30}
                    height={30}
                    className="h-6 w-6 object-contain"
                  />
                  Log out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 py-3 text-[14px] font-medium text-[#444] transition-colors hover:text-[#c65412]"
              >
                <Image
                  src="/icons/star.png"
                  alt=""
                  width={30}
                  height={30}
                  className="h-6 w-6 object-contain"
                />
                Login
              </Link>
            )}

            <Link
              href="/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-[14px] font-medium text-[#444] transition-colors hover:text-[#c65412]"
            >
              <Image
                src="/icons/hearth.png"
                alt=""
                width={30}
                height={30}
                className="h-6 w-6 object-contain"
              />
              Wishlist
              <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c65412] px-1 text-[10px] text-white">
                {wishlist.length}
              </span>
            </Link>

            <Link
              href="/cart"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-[14px] font-medium text-[#444] transition-colors hover:text-[#c65412]"
            >
              <Image
                src={
                  cartStore.length === 0
                    ? "/icons/cart-empty-large.png"
                    : "/icons/cart-full-large.png"
                }
                alt=""
                width={30}
                height={30}
                className="h-6 w-6 object-contain"
              />
              Cart
              <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c65412] px-1 text-[10px] text-white">
                {cartStore.length}
              </span>
            </Link>
          </div>

          <div className="mt-4 border-t border-[#eeeae5] pt-4">
            <p className="text-center text-[11px] text-[#999]">
              Made for little moments & big smiles.
            </p>
          </div>
        </div>
      </div>
      <SearchPanel />
    </header>
  );
}
