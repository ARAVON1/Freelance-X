"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const packages = [
  {
    name: "Starter",
    price: 3,
    icon: "🟢",
    description: "Simple tasks for beginners.",
    tasks: ["Data Entry", "Basic Transcription", "Typing", "Simple Tasks"],
  },
  {
    name: "Standard",
    price: 7,
    icon: "🔵",
    description: "More opportunities for skilled freelancers.",
    tasks: [
      "Translation",
      "Academic Writing",
      "Transcription",
      "Research",
      "Content Writing",
    ],
    popular: true,
  },
  {
    name: "Professional",
    price: 15,
    icon: "🟣",
    description: "Advanced professional opportunities.",
    tasks: [
      "Programming",
      "Graphic Design",
      "Engineering",
      "Advanced Research",
      "Technical Writing",
    ],
  },
  {
    name: "All Access",
    price: 25,
    icon: "🟡",
    description: "Access every task category.",
    tasks: [
      "All Starter Tasks",
      "All Standard Tasks",
      "All Professional Tasks",
      "Future Categories",
      "Priority Opportunities",
    ],
    best: true,
  },
];

export default function PackagesPage() {
  const [referral, setReferral] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("freelanceX_signup");

    if (saved) {
      const data = JSON.parse(saved);

      setName(data.name || "");
      setReferral(data.referral || "");
    }
  }, []);

  function choosePackage(packageName: string, price: number) {
    const saved = localStorage.getItem("freelanceX_signup");

    if (!saved) {
      window.location.href = "/register";
      return;
    }

    const data = JSON.parse(saved);

    localStorage.setItem(
      "freelanceX_signup",
      JSON.stringify({
        ...data,
        package: packageName,
        price,
        referral,
      })
    );

    window.location.href = `/payment?package=${encodeURIComponent(
      packageName
    )}&price=${price}`;
  }

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* NAVBAR */}

      <nav className="border-b border-white/10 bg-[#070812]/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="text-2xl font-black">
            Freelance<span className="text-blue-400">.X</span>
          </Link>

          <div className="text-sm text-gray-500">
            {name ? `Welcome, ${name}` : "Freelancer Access"}
          </div>

        </div>

      </nav>

      {/* HEADER */}

      <section className="px-6 pb-8 pt-16 text-center">

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-400">
          Step 2 of 3
        </p>

        <h1 className="mt-5 text-4xl font-black md:text-6xl">
          Choose your task access
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-gray-500">
          Pay once to unlock access to the task categories included
          in your package.
        </p>

        {referral && (
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-5 py-2 text-sm text-green-300">
            🎁 Referral code applied: {referral}
          </div>
        )}

      </section>

      {/* PACKAGES */}

      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid gap-6 lg:grid-cols-4">

          {packages.map((item) => {

            const reward = item.price * 0.5;

            return (
              <div
                key={item.name}
                className={`relative flex flex-col rounded-3xl border p-7 transition hover:-translate-y-2 ${
                  item.popular
                    ? "border-blue-500/50 bg-blue-500/[0.07]"
                    : item.best
                      ? "border-yellow-500/30 bg-yellow-500/[0.04]"
                      : "border-white/10 bg-white/[0.03]"
                }`}
              >

                {item.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-black">
                    MOST POPULAR
                  </div>
                )}

                {item.best && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-yellow-500 px-4 py-1.5 text-xs font-black text-black">
                    BEST VALUE
                  </div>
                )}

                <div className="text-4xl">
                  {item.icon}
                </div>

                <h2 className="mt-6 text-2xl font-black">
                  {item.name}
                </h2>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

                <div className="mt-7">

                  <span className="text-5xl font-black">
                    ${item.price}
                  </span>

                  <span className="ml-2 text-sm text-gray-500">
                    one time
                  </span>

                </div>

                <div className="my-7 h-px bg-white/10" />

                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Task access
                </p>

                <div className="mt-5 flex-1 space-y-4">

                  {item.tasks.map((task) => (
                    <div
                      key={task}
                      className="flex gap-3 text-sm text-gray-300"
                    >
                      <span className="text-green-400">✓</span>
                      {task}
                    </div>
                  ))}

                </div>

                {/* REFERRAL INFORMATION */}

                <div className="mt-7 rounded-2xl border border-green-500/10 bg-green-500/[0.04] p-4">

                  <p className="text-xs text-gray-500">
                    REFERRAL REWARD
                  </p>

                  <p className="mt-1 font-bold text-green-400">
                    ${reward.toFixed(2)}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    50% of this package can be earned by the
                    successful referrer.
                  </p>

                </div>

                <button
                  onClick={() =>
                    choosePackage(item.name, item.price)
                  }
                  className={`mt-6 w-full rounded-xl py-4 font-black transition hover:scale-[1.02] ${
                    item.popular
                      ? "bg-blue-600 hover:bg-blue-500"
                      : item.best
                        ? "bg-yellow-500 text-black hover:bg-yellow-400"
                        : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  Choose {item.name} →
                </button>

              </div>
            );
          })}

        </div>

      </section>

      {/* REFERRAL EXPLANATION */}

      <section className="mx-auto max-w-4xl px-6 py-16">

        <div className="rounded-3xl border border-blue-500/20 bg-blue-500/[0.04] p-8 text-center">

          <div className="text-4xl">
            🎁
          </div>

          <h2 className="mt-4 text-2xl font-black">
            Freelance.X Referral Rewards
          </h2>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-500">
            Refer someone to Freelance.X and earn 50% of their
            successful package payment.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-4">

            {packages.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-black/20 p-4"
              >
                <p className="text-xs text-gray-600">
                  {item.name}
                </p>

                <p className="mt-2 text-xl font-black text-green-400">
                  ${(item.price * 0.5).toFixed(2)}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 px-6 py-10 text-center">

        <p className="text-sm text-gray-600">
          © 2026 Freelance.X · Skills meet opportunity.
        </p>

      </footer>

    </main>
  );
}