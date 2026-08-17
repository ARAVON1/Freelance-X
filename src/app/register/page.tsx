"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [role, setRole] = useState<"freelancer" | "client" | null>(null);

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed left-[-200px] top-[-200px] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none fixed bottom-[-200px] right-[-200px] h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[140px]" />

      {/* Navbar */}
      <nav className="relative border-b border-white/10">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="text-2xl font-black">
            Freelance<span className="text-blue-400">.X</span>
          </Link>

          <Link
            href="/login"
            className="text-sm text-gray-400 hover:text-white"
          >
            Already have an account? <span className="text-blue-400">Log in</span>
          </Link>

        </div>

      </nav>

      {/* Content */}
      <section className="relative px-6 py-16">

        <div className="mx-auto max-w-4xl">

          <div className="text-center">

            <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-400">
              Join Freelance.X
            </p>

            <h1 className="mt-5 text-4xl font-black md:text-6xl">
              What brings you here?
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-gray-500">
              Choose how you want to use Freelance.X.
              You can change your account preferences later.
            </p>

          </div>

          {/* Account types */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* Freelancer */}
            <button
              onClick={() => setRole("freelancer")}
              className={`group rounded-3xl border p-8 text-left transition hover:-translate-y-1 ${
                role === "freelancer"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-white/10 bg-white/[0.03] hover:border-blue-500/40"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl">
                  👨‍💻
                </div>

                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                    role === "freelancer"
                      ? "border-blue-400 bg-blue-500"
                      : "border-gray-600"
                  }`}
                >
                  {role === "freelancer" && "✓"}
                </div>

              </div>

              <h2 className="mt-7 text-2xl font-black">
                I want to do tasks
              </h2>

              <p className="mt-3 leading-7 text-gray-500">
                Find freelance tasks, submit proposals, complete work
                and earn money.
              </p>

              <div className="mt-6 space-y-3 text-sm text-gray-400">

                <p>✓ Access freelance tasks</p>
                <p>✓ Choose your task package</p>
                <p>✓ Earn from completed work</p>
                <p>✓ Earn referral rewards</p>

              </div>

            </button>

            {/* Client */}
            <button
              onClick={() => setRole("client")}
              className={`group rounded-3xl border p-8 text-left transition hover:-translate-y-1 ${
                role === "client"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-white/10 bg-white/[0.03] hover:border-purple-500/40"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 text-3xl">
                  💼
                </div>

                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                    role === "client"
                      ? "border-purple-400 bg-purple-500"
                      : "border-gray-600"
                  }`}
                >
                  {role === "client" && "✓"}
                </div>

              </div>

              <h2 className="mt-7 text-2xl font-black">
                I want to hire
              </h2>

              <p className="mt-3 leading-7 text-gray-500">
                Post tasks, receive proposals and hire skilled
                freelancers.
              </p>

              <div className="mt-6 space-y-3 text-sm text-gray-400">

                <p>✓ Post freelance tasks</p>
                <p>✓ Receive proposals</p>
                <p>✓ Find skilled freelancers</p>
                <p>✓ Manage your projects</p>

              </div>

            </button>

          </div>

          {/* Continue */}
          {role && (

            <div className="mt-10 text-center">

              <Link
                href={
                  role === "freelancer"
                    ? "/packages"
                    : "/register/client"
                }
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-12 py-4 font-black transition hover:scale-105"
              >
                Continue →
              </Link>

            </div>

          )}

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-600">
        © 2026 Freelance.X · Skills meet opportunity.
      </footer>

    </main>
  );
}