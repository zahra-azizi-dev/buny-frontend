import { Nunito, Caveat, Fredoka, Lato } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import ShopProvider from "@/context/ShopProvider";
import WishlistModal from "@/components/WishlistModal";
import QuickViewModal from "@/components/QuickViewModal";
import CompareModal from "@/components/CompareModal";
import AuthProvider from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";
import Footer from "@/components/Footer";
import MarqueeText from "@/components/MarqueeText";
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-caveat",
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});
const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
});
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

export const metadata = {
  title: "Buny Shop",
  description: "Kids clothing and baby equipment store",
};
export default async function RootLayout({ children }) {
  const { data: recentPosts } = await supabase
    .from("posts")
    .select("id, title, slug, image_url, published_at")
    .order("published_at", { ascending: false })
    .limit(3);
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug")
    .order("name");

  return (
    <html
      lang="en"
      className={`${nunito.variable} ${caveat.variable} ${fredoka.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-nunito bg-[#f5f0e8]">
        <AuthProvider>
          <ShopProvider>
            <Header recentPosts={recentPosts ?? []} categories={categories ?? []}/>
            {children}
            <WishlistModal />
            <QuickViewModal />
            <CompareModal />
          </ShopProvider>
          <MarqueeText/>
          <Footer/>
        </AuthProvider>
      </body>
    </html>
  );
}
