"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function FreelancerRegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referral, setReferral] = useState("");

  function handleContinue(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Please fill in your name, email and password.");
      return;
    }

    const signupData = {
      name: name.trim(),
      email: email.trim(),
      password,
      referral: referral.trim().toUpperCase(),
      role: "freelancer",
    };

    localStorage.setItem(
      "freelanceX_signup",
      JSON.stringify(signupData)
    );

    router.push("/packages");
  }

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="text-2xl font-black">
            Freelance<span className="text-blue-400">.X</span>
          </Link>

          <Link
            href="/login"
            className="text-sm text-gray-400 hover:text-white"
          >
            Already have an account?
            <span className="ml-1 text-blue-400">
              Log in
            </span>
          </Link>

        </div>
      </nav>

      <section className="px-6 py-14">

        <div className="mx-auto max-w-xl">

          <div className="mb-10 flex items-center justify-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-bold">
              1
            </div>

            <div className="h-px w-16 bg-blue-600" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-gray-500">
              2
            </div>

            <div className="h-px w-16 bg-white/10" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-gray-500">
              3
            </div>

          </div>

          <div className="text-center">

            <div className="text-5xl">
              👨‍💻
            </div>

            <h1 className="mt-5 text-4xl font-black">
              Create your freelancer account
            </h1>

            <p className="mt-3 text-gray-500">
              Create your account before selecting your task package.
            </p>

          </div>

          <form
            onSubmit={handleContinue}
            className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:p-9"
          >

            <label className="text-sm font-semibold">
              Full name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              autoComplete="name"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 outline-none placeholder:text-gray-600 focus:border-blue-500"
            />

            <label className="mt-6 block text-sm font-semibold">
              Email address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 outline-none placeholder:text-gray-600 focus:border-blue-500"
            />

            <label className="mt-6 block text-sm font-semibold">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              autoComplete="new-password"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 outline-none placeholder:text-gray-600 focus:border-blue-500"
            />

            <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-500/[0.05] p-5">

              <div className="flex gap-3">

                <span className="text-2xl">
                  🎁
                </span>

                <div>
                  <h3 className="font-bold">
                    Referral code
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Optional. Enter the code of the person who referred you.
                  </p>
                </div>

              </div>

              <input
                type="text"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
                placeholder="FX-12345"
                className="mt-4 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 uppercase outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

            <label className="mt-6 flex gap-3 text-xs leading-5 text-gray-500">

              <input
                type="checkbox"
                required
                className="mt-1 h-4 w-4 shrink-0 accent-blue-500"
              />

              <span>
                I agree to the Freelance.X Terms of Service and
                Privacy Policy.
              </span>

            </label>

            <button
              type="submit"
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-4 font-black transition hover:scale-[1.02]"
            >
              Continue to Packages →
            </button>

          </form>

        </div>

      </section>

    </main>
  );
}