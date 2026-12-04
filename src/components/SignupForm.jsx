
"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import AuthBear from "./AuthBear";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [errormessage, setErrorMessage] = useState("");
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: { data: { username: username } },
    });
    if (error) {
      setErrorMessage(error.message);
      return;
    }
    router.push("/login");
  }

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  if (loading || user) return null;

  return (
    <div className="flex justify-center bg-[#FBF6EF] px-4 pb-10 pt-24 sm:pb-16 sm:pt-32 md:pt-36">
      <div className="relative w-full max-w-md">
        <AuthBear />

        <form
          onSubmit={handleSubmit}
          className="relative w-full space-y-4 rounded-2xl bg-white p-5 shadow-lg sm:space-y-5 sm:rounded-3xl sm:p-8 md:p-10"
        >
          <h1 className="text-center text-2xl font-bold text-[#C8500F] sm:text-3xl">
            Sign up
          </h1>

          <p className="text-center text-xs text-gray-500 sm:text-sm">
            Create your Buny account
          </p>

          <input
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            type="text"
            placeholder="Username"
            className="w-full rounded-xl border border-[#A9C4C4] px-3 py-3 text-sm outline-none focus:border-[#D9803F] sm:px-4 sm:text-base"
          />

          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Email"
            className="w-full rounded-xl border border-[#A9C4C4] px-3 py-3 text-sm outline-none focus:border-[#D9803F] sm:px-4 sm:text-base"
          />

          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Password"
            className="w-full rounded-xl border border-[#A9C4C4] px-3 py-3 text-sm outline-none focus:border-[#D9803F] sm:px-4 sm:text-base"
          />

          <p className="min-h-5 break-words text-xs text-red-500 sm:text-sm">
            {errormessage}
          </p>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#C8500F] py-3 text-sm font-semibold text-white hover:bg-[#D9803F] sm:text-base"
          >
            Sign up
          </button>

          <p className="text-center text-xs text-gray-500 sm:text-sm">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#C8500F]">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
