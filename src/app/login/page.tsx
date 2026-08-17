"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const savedUsers =
      localStorage.getItem("freelanceX_users");

    const users = savedUsers
      ? JSON.parse(savedUsers)
      : [];

    const user = users.find(
      (item: any) =>
        item.email.toLowerCase() ===
          email.toLowerCase() &&
        item.password === password
    );

    if (!user) {
      alert("Incorrect email or password.");
      setLoading(false);
      return;
    }

    localStorage.setItem(
      "freelanceX_current_user",
      JSON.stringify(user)
    );

    localStorage.setItem(
      "freelanceX_signup",
      JSON.stringify({
        name: user.name,
        email: user.email,
        accountType: user.accountType,
      })
    );

    setTimeout(() => {
      if (user.accountType === "client") {
        router.push("/client");
      } else {
        router.push("/freelancer");
      }
    }, 400);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070812] px-6 py-10 text-white">

      <div className="w-full max-w-md">

        {/* LOGO */}

        <div className="text-center">

          <Link
            href="/"
            className="text-3xl font-black"
          >
            Freelance
            <span className="text-blue-400">.X</span>
          </Link>

          <p className="mt-3 text-sm text-gray-600">
            Welcome back.
          </p>

        </div>

        {/* LOGIN CARD */}

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">

          <h1 className="text-3xl font-black">
            Log in
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Access your Freelance.X account.
          </p>

          <form
            onSubmit={handleLogin}
            className="mt-8"
          >

            {/* EMAIL */}

            <div>

              <label className="text-sm font-bold">
                Email address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="you@example.com"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

            {/* PASSWORD */}

            <div className="mt-5">

              <label className="text-sm font-bold">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Your password"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-4 font-black transition hover:scale-[1.01] disabled:opacity-50"
            >
              {loading
                ? "Logging in..."
                : "Log In →"}
            </button>

          </form>

          {/* SIGNUP */}

          <div className="mt-7 text-center">

            <p className="text-sm text-gray-600">
              Don't have an account?
            </p>

            <Link
              href="/signup"
              className="mt-2 inline-block text-sm font-black text-blue-400"
            >
              Create an account →
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}