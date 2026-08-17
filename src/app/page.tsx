"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Category = {
  icon: string;
  name: string;
};

type Task = {
  id: string;
  category: string;
  title: string;
  description: string;
  budget: number;
  deadline: string;
  proposals: number;
  status?: string;
  clientName?: string;
  clientId?: string;
  createdAt?: string;
};

const categories: Category[] = [
  { icon: "🌍", name: "Translation" },
  { icon: "🎧", name: "Transcription" },
  { icon: "✍️", name: "Academic Writing" },
  { icon: "📊", name: "Data Entry" },
  { icon: "🎨", name: "Graphic Design" },
  { icon: "💻", name: "Programming" },
  { icon: "🏗️", name: "Engineering" },
  { icon: "🔬", name: "Research" },
];

const sampleTasks: Task[] = [
  {
    id: "demo-translation",
    category: "Translation",
    title: "Translate English document to Swahili",
    description:
      "Looking for a fluent English–Swahili translator for a professional document.",
    budget: 15,
    deadline: "2 days",
    proposals: 8,
    status: "open",
  },
  {
    id: "demo-transcription",
    category: "Transcription",
    title: "Transcribe a 45-minute interview",
    description:
      "Accurate transcription required with speaker identification and timestamps.",
    budget: 12,
    deadline: "24 hrs",
    proposals: 14,
    status: "open",
  },
  {
    id: "demo-design",
    category: "Graphic Design",
    title: "Create a modern business logo",
    description:
      "Need a clean, memorable logo for a growing technology company.",
    budget: 30,
    deadline: "3 days",
    proposals: 21,
    status: "open",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [realTasks, setRealTasks] = useState<Task[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Load logged-in user
    const savedUser = localStorage.getItem(
      "freelanceX_current_user"
    );

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        setUser(null);
      }
    }

    // Load real tasks
    const savedTasks = localStorage.getItem(
      "freelanceX_tasks"
    );

    if (savedTasks) {
      try {
        const parsed = JSON.parse(savedTasks);

        if (Array.isArray(parsed)) {
          setRealTasks(parsed);
        }
      } catch {
        setRealTasks([]);
      }
    }
  }, []);

  /*
   * Real tasks are shown first.
   * Demo tasks remain available when there
   * aren't enough real tasks yet.
   */
  const allTasks = useMemo(() => {
    const combined = [...realTasks];

    for (const demo of sampleTasks) {
      const exists = combined.some(
        (task) => task.id === demo.id
      );

      if (!exists) {
        combined.push(demo);
      }
    }

    return combined;
  }, [realTasks]);

  const filteredTasks = allTasks
    .filter((task) => {
      const text = `
        ${task.title}
        ${task.category}
        ${task.description}
      `.toLowerCase();

      return text.includes(search.toLowerCase());
    })
    .slice(0, 6);

  function getDashboardLink() {
    if (!user) return "/login";

    if (user.accountType === "client") {
      return "/client";
    }

    return "/freelancer";
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#070812] text-white">

      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute left-[-200px] top-[-200px] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />

        <div className="absolute right-[-150px] top-[250px] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />

        <div className="absolute bottom-[-200px] left-[30%] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      {/* ==============================
          NAVIGATION
      =============================== */}

      <nav className="relative z-20 border-b border-white/10 bg-[#070812]/70 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          {/* LOGO */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-lg font-black shadow-lg shadow-blue-500/20">
              X
            </div>

            <span className="text-2xl font-black tracking-tight">
              Freelance
              <span className="text-blue-400">
                .X
              </span>
            </span>
          </Link>

          {/* NAV LINKS */}

          <div className="hidden items-center gap-7 text-sm text-gray-300 md:flex">

            <Link
              href="/tasks"
              className="transition hover:text-white"
            >
              Find Tasks
            </Link>

            <Link
              href="/signup"
              className="transition hover:text-white"
            >
              Freelancers
            </Link>

            <a
              href="#categories"
              className="transition hover:text-white"
            >
              Categories
            </a>

            <a
              href="#how-it-works"
              className="transition hover:text-white"
            >
              How it Works
            </a>

          </div>

          {/* ACCOUNT */}

          <div className="flex items-center gap-3">

            <Link
              href={
                user
                  ? getDashboardLink()
                  : "/login"
              }
              className="hidden px-4 py-2 text-sm text-gray-300 transition hover:text-white sm:block"
            >
              {user ? "Dashboard" : "Log in"}
            </Link>

            <Link
              href="/signup"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition hover:scale-105"
            >
              {user
                ? "Switch / Join"
                : "Join Freelance.X"}
            </Link>

          </div>

        </div>

      </nav>

      {/* ==============================
          HERO
      =============================== */}

      <section className="relative z-10 px-6 pb-28 pt-24">

        <div className="mx-auto max-w-6xl text-center">

          {/* BADGE */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 backdrop-blur">

            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />

            The new way to freelance

          </div>

          {/* TITLE */}

          <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">

            Your skills.

            <br />

            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
              Your opportunity.
            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            Find people who need your skills,
            complete meaningful tasks, or hire
            talented people to get your work done.
          </p>

          {/* SEARCH */}

          <div className="mx-auto mt-12 flex max-w-3xl flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-2 shadow-2xl shadow-blue-950/30 backdrop-blur-xl sm:flex-row">

            <div className="flex flex-1 items-center px-5">

              <span className="mr-3 text-xl text-gray-500">
                ⌕
              </span>

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    window.location.href =
                      `/tasks?search=${encodeURIComponent(
                        search
                      )}`;
                  }
                }}
                placeholder="Search tasks, skills or services..."
                className="w-full bg-transparent py-4 text-white outline-none placeholder:text-gray-500"
              />

            </div>

            <Link
              href={
                search.trim()
                  ? `/tasks?search=${encodeURIComponent(
                      search
                    )}`
                  : "/tasks"
              }
              className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 font-bold text-center transition hover:scale-[1.02]"
            >
              Search
            </Link>

          </div>

          {/* ACTION BUTTONS */}

          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/tasks"
              className="group rounded-xl bg-white px-8 py-4 font-bold text-black transition hover:-translate-y-1"
            >
              Find a Task

              <span className="ml-2 transition group-hover:ml-4">
                →
              </span>
            </Link>

            <Link
              href="/client/post-task"
              className="rounded-xl border border-white/15 bg-white/5 px-8 py-4 font-bold backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
            >
              Post a Task
            </Link>

          </div>

          {/* FLOATING CARDS */}

          <div className="mx-auto mt-20 hidden max-w-6xl items-center justify-center gap-5 lg:flex">

            <div className="w-64 -rotate-3 rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl">

              <div className="text-xs text-gray-500">
                NEW TASK
              </div>

              <div className="mt-3 font-bold">
                Swahili Translation
              </div>

              <div className="mt-5 flex justify-between text-sm">

                <span className="text-gray-400">
                  Budget
                </span>

                <span className="font-bold text-cyan-400">
                  $15
                </span>

              </div>

            </div>

            <div className="w-72 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-6 shadow-2xl shadow-blue-900/30 backdrop-blur-xl">

              <div className="flex items-center justify-between">

                <span className="text-xs text-blue-300">
                  POPULAR
                </span>

                <span>
                  ⭐ 4.9
                </span>

              </div>

              <div className="mt-4 text-xl font-bold">
                Professional Designer
              </div>

              <div className="mt-4 text-sm text-gray-400">
                127 completed tasks
              </div>

            </div>

            <div className="w-64 rotate-3 rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl">

              <div className="text-xs text-gray-500">
                EARNED
              </div>

              <div className="mt-3 text-3xl font-black">
                $1,240
              </div>

              <div className="mt-2 text-sm text-green-400">
                ↑ 18.4% this month
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          CATEGORIES
      =============================== */}

      <section
        id="categories"
        className="relative z-10 border-y border-white/10 bg-white/[0.02] px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex items-end justify-between">

            <div>

              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
                Explore
              </p>

              <h2 className="text-4xl font-black">
                Find your category.
              </h2>

            </div>

            <Link
              href="/tasks"
              className="hidden text-sm font-bold text-gray-400 hover:text-white sm:block"
            >
              View all →
            </Link>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {categories.map(
              (category) => (
                <Link
                  href={`/tasks?category=${encodeURIComponent(
                    category.name
                  )}`}
                  key={category.name}
                  className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.08]"
                >

                  <div className="text-3xl">
                    {category.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Explore available tasks
                  </p>

                  <div className="mt-5 text-blue-400 opacity-0 transition group-hover:opacity-100">
                    Explore →
                  </div>

                </Link>
              )
            )}

          </div>

        </div>

      </section>

      {/* ==============================
          LATEST TASKS
      =============================== */}

      <section className="relative z-10 px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>

              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
                Opportunities
              </p>

              <h2 className="text-4xl font-black">
                Latest tasks.
              </h2>

              <p className="mt-3 text-gray-500">
                Real work. Real people. Real opportunities.
              </p>

            </div>

            <Link
              href="/tasks"
              className="font-bold text-blue-400 hover:text-blue-300"
            >
              Browse all tasks →
            </Link>

          </div>

          {/* SEARCH RESULT MESSAGE */}

          {search && (
            <div className="mb-6 rounded-xl border border-blue-500/20 bg-blue-500/5 px-5 py-4 text-sm text-gray-400">
              Showing tasks matching{" "}
              <span className="font-bold text-white">
                "{search}"
              </span>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-3">

            {filteredTasks.map(
              (task) => {

                const isRealTask =
                  !task.id.startsWith(
                    "demo-"
                  );

                return (
                  <div
                    key={task.id}
                    className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/30 hover:bg-white/[0.07]"
                  >

                    <div className="flex items-center justify-between">

                      <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-300">
                        {task.category}
                      </span>

                      <span className="text-sm text-gray-500">
                        {task.proposals || 0} proposals
                      </span>

                    </div>

                    <h3 className="mt-6 text-xl font-bold">
                      {task.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">
                      {task.description}
                    </p>

                    <div className="mt-7 flex items-end justify-between border-t border-white/10 pt-6">

                      <div>

                        <div className="text-xs text-gray-500">
                          BUDGET
                        </div>

                        <div className="mt-1 text-lg font-black text-cyan-400">
                          $
                          {Number(
                            task.budget
                          ).toFixed(2)}
                        </div>

                      </div>

                      <div className="text-right">

                        <div className="text-xs text-gray-500">
                          DEADLINE
                        </div>

                        <div className="mt-1 text-sm font-bold">
                          {task.deadline}
                        </div>

                      </div>

                    </div>

                    <Link
                      href={
                        isRealTask
                          ? `/tasks/${task.id}`
                          : "/tasks"
                      }
                      className="mt-6 block w-full rounded-xl border border-white/10 bg-white/5 py-3 text-center font-bold transition hover:bg-white hover:text-black"
                    >
                      View Task →
                    </Link>

                  </div>
                );
              }
            )}

          </div>

          {filteredTasks.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">

              <div className="text-5xl">
                🔎
              </div>

              <h3 className="mt-5 text-2xl font-black">
                No tasks found
              </h3>

              <p className="mt-3 text-gray-500">
                Try another search or browse all available tasks.
              </p>

              <Link
                href="/tasks"
                className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold"
              >
                Browse Tasks
              </Link>

            </div>
          )}

        </div>

      </section>

      {/* ==============================
          HOW IT WORKS
      =============================== */}

      <section
        id="how-it-works"
        className="relative z-10 border-y border-white/10 bg-white/[0.02] px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
              Simple
            </p>

            <h2 className="mt-3 text-4xl font-black">
              How Freelance.X works
            </h2>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-xl font-black text-blue-400">
                01
              </div>

              <h3 className="mt-6 text-xl font-black">
                Find or post work
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Freelancers discover tasks that
                match their skills. Clients describe
                what they need and publish a task.
              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-xl font-black text-purple-400">
                02
              </div>

              <h3 className="mt-6 text-xl font-black">
                Connect
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Freelancers submit proposals while
                clients compare offers, delivery
                times and experience.
              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10 text-xl font-black text-green-400">
                03
              </div>

              <h3 className="mt-6 text-xl font-black">
                Get it done
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Work together, deliver the task and
                build your reputation on Freelance.X.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          REFERRAL
      =============================== */}

      <section className="relative z-10 px-6 py-24">

        <div className="mx-auto max-w-6xl rounded-[2rem] border border-green-400/10 bg-gradient-to-br from-green-500/10 via-blue-500/5 to-transparent p-10 md:p-14">

          <div className="grid items-center gap-10 md:grid-cols-2">

            <div>

              <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-400">
                Referral Program
              </p>

              <h2 className="mt-4 text-4xl font-black">
                Invite people.
                <br />
                Earn rewards.
              </h2>

              <p className="mt-5 leading-7 text-gray-500">
                Share Freelance.X with your
                network and earn referral rewards
                when eligible users join.
              </p>

              <Link
                href="/signup"
                className="mt-7 inline-block rounded-xl bg-white px-7 py-4 font-black text-black transition hover:scale-105"
              >
                Start Earning →
              </Link>

            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-8">

              <div className="text-sm text-gray-500">
                EXAMPLE REWARD
              </div>

              <div className="mt-3 text-5xl font-black">
                $1.50
              </div>

              <p className="mt-3 text-sm text-gray-500">
                Example referral reward from a
                qualifying $3 package.
              </p>

              <div className="mt-6 h-px bg-white/10" />

              <p className="mt-5 text-xs leading-6 text-gray-600">
                Referral terms and eligibility
                will be applied according to the
                package and program rules.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          FINAL CTA
      =============================== */}

      <section className="relative z-10 px-6 py-24">

        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent p-12 text-center backdrop-blur-xl md:p-20">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            Freelance.X
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-6xl">
            Your next opportunity
            <br />
            is waiting.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-gray-400">
            Whether you're looking for work or
            looking for talent, Freelance.X connects
            the right people.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/signup"
              className="rounded-xl bg-white px-8 py-4 font-bold text-black transition hover:scale-105"
            >
              Start Freelancing
            </Link>

            <Link
              href="/client/post-task"
              className="rounded-xl border border-white/20 bg-white/5 px-8 py-4 font-bold transition hover:bg-white/10"
            >
              Hire Talent
            </Link>

          </div>

        </div>

      </section>

      {/* ==============================
          FOOTER
      =============================== */}

      <footer className="relative z-10 border-t border-white/10 px-6 py-10">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">

          <div>

            <Link
              href="/"
              className="text-xl font-black"
            >
              Freelance
              <span className="text-blue-400">
                .X
              </span>
            </Link>

            <p className="mt-2 text-sm text-gray-600">
              Skills meet opportunity.
            </p>

          </div>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500">

            <Link
              href="/tasks"
              className="hover:text-white"
            >
              Tasks
            </Link>

            <Link
              href="/signup"
              className="hover:text-white"
            >
              Join
            </Link>

            <Link
              href="/login"
              className="hover:text-white"
            >
              Login
            </Link>

            <a
              href="#how-it-works"
              className="hover:text-white"
            >
              How it works
            </a>

            <a
              href="#categories"
              className="hover:text-white"
            >
              Categories
            </a>

          </div>

        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 pt-6 text-center text-xs text-gray-700">
          © {new Date().getFullYear()} Freelance.X. All rights reserved.
        </div>

      </footer>

    </main>
  );
}