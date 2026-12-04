"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import AuthBear from "./AuthBear";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errormessage, setErrorMessage] = useState("");
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    if (error) {
      setErrorMessage(error.message);
      return;
    }
    router.push("/");
  }
  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);
  if (loading || user) return null;
  return (
    <div className="flex justify-center bg-[#FBF6EF] px-4 pb-16 pt-28 md:pt-36">
      <div className="relative w-full max-w-md">
        <AuthBear />
        <form
          onSubmit={handleSubmit}
          className="relative w-full space-y-4 rounded-3xl bg-white p-6 shadow-lg sm:space-y-5 sm:p-10"
        >
          <h1 className="text-center font-[Fredoka] text-2xl font-bold text-[#C8500F] sm:text-3xl">
            Login
          </h1>
          <p className="text-center font-[Fredoka] text-sm text-gray-500">
            Welcome back to Buny! We missed you.
          </p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Email"
            className="w-full rounded-xl border border-[#A9C4C4] px-4 py-3 text-base outline-none focus:border-[#D9803F]"
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Password"
            className="w-full rounded-xl border border-[#A9C4C4] px-4 py-3 text-base outline-none focus:border-[#D9803F]"
          />

          <p className="min-h-5 text-sm text-red-500">{errormessage}</p>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#C8500F] py-3 text-base font-semibold text-white hover:bg-[#D9803F]"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-500">
            Don’t have an account?{" "}
            <Link href="/signup" className="font-semibold text-[#C8500F]">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}