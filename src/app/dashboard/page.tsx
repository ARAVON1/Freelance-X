"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const tasks = [
  {
    id: 1,
    title: "English to Swahili Translation",
    category: "Translation",
    level: "Standard",
    budget: 18,
    time: "2 days",
    proposals: 7,
    icon: "🌍",
  },
  {
    id: 2,
    title: "Audio Transcription — 45 Minutes",
    category: "Transcription",
    level: "Starter",
    budget: 12,
    time: "24 hours",
    proposals: 11,
    icon: "🎧",
  },
  {
    id: 3,
    title: "Academic Research Paper",
    category: "Academic Writing",
    level: "Standard",
    budget: 35,
    time: "4 days",
    proposals: 5,
    icon: "📚",
  },
  {
    id: 4,
    title: "Build a React Landing Page",
    category: "Programming",
    level: "Professional",
    budget: 80,
    time: "5 days",
    proposals: 9,
    icon: "💻",
  },
  {
    id: 5,
    title: "Structural Engineering Calculations",
    category: "Engineering",
    level: "Professional",
    budget: 120,
    time: "7 days",
    proposals: 4,
    icon: "🏗️",
  },
  {
    id: 6,
    title: "Excel Data Entry",
    category: "Data Entry",
    level: "Starter",
    budget: 10,
    time: "1 day",
    proposals: 14,
    icon: "📊",
  },
];

export default function DashboardPage() {
  const [name, setName] = useState("Freelancer");
  const [packageName, setPackageName] = useState("Starter");
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("freelanceX_signup");

    if (saved) {
      const data = JSON.parse(saved);

      setName(data.name || "Freelancer");
      setPackageName(data.package || "Starter");
    }

    const savedBalance = localStorage.getItem("freelanceX_balance");

    if (savedBalance) {
      setBalance(Number(savedBalance));
    }
  }, []);

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* NAVBAR */}

      <nav className="border-b border-white/10 bg-[#070812]/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-black"
          >
            Freelance<span className="text-blue-400">.X</span>
          </Link>

          <div className="flex items-center gap-4">

            <Link
              href="/rewards"
              className="hidden text-sm text-gray-400 hover:text-white md:block"
            >
              🎁 Rewards
            </Link>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 font-black">
              {name.charAt(0).toUpperCase()}
            </div>

          </div>

        </div>

      </nav>

      {/* MAIN */}

      <section className="mx-auto max-w-7xl px-6 py-10">

        {/* WELCOME */}

        <div>

          <p className="text-sm text-gray-500">
            Freelancer Dashboard
          </p>

          <h1 className="mt-2 text-4xl font-black md:text-5xl">
            Welcome back, {name.split(" ")[0]} 👋
          </h1>

          <p className="mt-3 text-gray-500">
            Find your next opportunity and start earning.
          </p>

        </div>

        {/* STATS */}

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

            <p className="text-sm text-gray-500">
              Available balance
            </p>

            <p className="mt-3 text-3xl font-black">
              ${balance.toFixed(2)}
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Ready to withdraw
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

            <p className="text-sm text-gray-500">
              Active tasks
            </p>

            <p className="mt-3 text-3xl font-black">
              0
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Currently working
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

            <p className="text-sm text-gray-500">
              Completed
            </p>

            <p className="mt-3 text-3xl font-black">
              0
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Tasks completed
            </p>

          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.05] p-6">

            <p className="text-sm text-gray-500">
              Access package
            </p>

            <p className="mt-3 text-2xl font-black text-blue-400">
              {packageName}
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Active task access
            </p>

          </div>

        </div>

        {/* QUICK ACTIONS */}

        <div className="mt-10 grid gap-4 md:grid-cols-3">

          <Link
            href="/tasks"
            className="group rounded-2xl border border-blue-500/20 bg-blue-500/[0.05] p-6 transition hover:-translate-y-1"
          >

            <div className="text-3xl">
              🔎
            </div>

            <h2 className="mt-4 text-xl font-black">
              Find Tasks
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Browse tasks available to your package.
            </p>

            <p className="mt-5 text-sm font-bold text-blue-400">
              Browse tasks →
            </p>

          </Link>

          <Link
            href="/rewards"
            className="group rounded-2xl border border-purple-500/20 bg-purple-500/[0.05] p-6 transition hover:-translate-y-1"
          >

            <div className="text-3xl">
              🎁
            </div>

            <h2 className="mt-4 text-xl font-black">
              Earn with Referrals
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Refer users and earn 50% of their package fee.
            </p>

            <p className="mt-5 text-sm font-bold text-purple-400">
              View rewards →
            </p>

          </Link>

          <Link
            href="/profile"
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1"
          >

            <div className="text-3xl">
              ⚙️
            </div>

            <h2 className="mt-4 text-xl font-black">
              Profile
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Manage your profile and freelancer information.
            </p>

            <p className="mt-5 text-sm font-bold text-gray-300">
              Manage profile →
            </p>

          </Link>

        </div>

        {/* TASKS */}

        <div className="mt-14">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-sm text-gray-500">
                Opportunities
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Recommended Tasks
              </h2>

            </div>

            <Link
              href="/tasks"
              className="hidden text-sm font-bold text-blue-400 hover:text-blue-300 sm:block"
            >
              View all →
            </Link>

          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-2">

            {tasks.slice(0, 4).map((task) => (

              <Link
                href={`/tasks/${task.id}`}
                key={task.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-blue-500/30"
              >

                <div className="flex items-start justify-between">

                  <div className="flex gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-2xl">
                      {task.icon}
                    </div>

                    <div>

                      <h3 className="font-bold group-hover:text-blue-400">
                        {task.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-600">
                        {task.category} · {task.level}
                      </p>

                    </div>

                  </div>

                  <span className="text-xl font-black">
                    ${task.budget}
                  </span>

                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-gray-600">

                  <span>
                    ⏱ {task.time}
                  </span>

                  <span>
                    {task.proposals} proposals
                  </span>

                </div>

              </Link>

            ))}

          </div>

        </div>

        {/* PACKAGE NOTICE */}

        <div className="mt-10 rounded-2xl border border-yellow-500/20 bg-yellow-500/[0.04] p-6">

          <div className="flex gap-4">

            <div className="text-2xl">
              💡
            </div>

            <div>

              <h3 className="font-bold">
                Your {packageName} package
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                You can access tasks included in your current
                package. Upgrade your package anytime to unlock
                additional categories.
              </p>

              <Link
                href="/packages"
                className="mt-4 inline-block text-sm font-bold text-yellow-400"
              >
                View packages →
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="mt-10 border-t border-white/10 px-6 py-10">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">

          <div>

            <p className="text-xl font-black">
              Freelance<span className="text-blue-400">.X</span>
            </p>

            <p className="mt-2 text-sm text-gray-600">
              Skills meet opportunity.
            </p>

          </div>

          <p className="text-sm text-gray-600">
            © 2026 Freelance.X
          </p>

        </div>

      </footer>

    </main>
  );
}