"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  deadline: string;
  clientName: string;
  clientId: string;
  status: "open" | "assigned" | "completed";
  createdAt: string;
  proposals: number;
};

const categories = [
  "All Tasks",
  "Translation",
  "Academic Writing",
  "Transcription",
  "Data Entry",
  "Content Writing",
  "Research",
  "Technical Writing",
  "Engineering",
  "Graphic Design",
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState("All Tasks");

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser =
      localStorage.getItem(
        "freelanceX_current_user"
      );

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    loadTasks();
  }, []);

  function loadTasks() {
    const saved =
      localStorage.getItem(
        "freelanceX_tasks"
      );

    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      // Demo tasks
      const demoTasks: Task[] = [
        {
          id: "demo-1",
          title:
            "Translate English document to Swahili",
          description:
            "Translate a 5-page business document from English into clear and natural Swahili.",
          category: "Translation",
          budget: 15,
          deadline: "3 days",
          clientName: "Demo Client",
          clientId: "demo-client",
          status: "open",
          createdAt:
            new Date().toISOString(),
          proposals: 3,
        },

        {
          id: "demo-2",
          title:
            "Transcribe 45-minute interview",
          description:
            "Convert an English audio interview into a clean, accurately formatted transcript.",
          category: "Transcription",
          budget: 12,
          deadline: "2 days",
          clientName: "Business Hub",
          clientId: "demo-client-2",
          status: "open",
          createdAt:
            new Date().toISOString(),
          proposals: 5,
        },

        {
          id: "demo-3",
          title:
            "Academic research assistance",
          description:
            "Help organize research sources and prepare a structured literature review.",
          category: "Research",
          budget: 25,
          deadline: "5 days",
          clientName: "Student Researcher",
          clientId: "demo-client-3",
          status: "open",
          createdAt:
            new Date().toISOString(),
          proposals: 2,
        },

        {
          id: "demo-4",
          title:
            "Enter data into Excel",
          description:
            "Transfer approximately 500 records into an Excel spreadsheet and organize the columns.",
          category: "Data Entry",
          budget: 10,
          deadline: "2 days",
          clientName: "Online Store",
          clientId: "demo-client-4",
          status: "open",
          createdAt:
            new Date().toISOString(),
          proposals: 7,
        },
      ];

      localStorage.setItem(
        "freelanceX_tasks",
        JSON.stringify(demoTasks)
      );

      setTasks(demoTasks);
    }
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesCategory =
        category === "All Tasks" ||
        task.category === category;

      const searchText =
        search.toLowerCase();

      const matchesSearch =
        task.title
          .toLowerCase()
          .includes(searchText) ||
        task.description
          .toLowerCase()
          .includes(searchText) ||
        task.category
          .toLowerCase()
          .includes(searchText);

      return (
        matchesCategory &&
        matchesSearch &&
        task.status === "open"
      );
    });
  }, [tasks, category, search]);

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* NAVBAR */}

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070812]/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-black"
          >
            Freelance
            <span className="text-blue-400">
              .X
            </span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">

            <Link
              href="/"
              className="rounded-xl px-4 py-2 text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/tasks"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold"
            >
              Find Tasks
            </Link>

            <Link
              href="/wallet"
              className="rounded-xl px-4 py-2 text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white"
            >
              Wallet
            </Link>

            {user && (
              <Link
                href={
                  user.accountType ===
                  "client"
                    ? "/client"
                    : "/freelancer"
                }
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-black"
              >
                Dashboard
              </Link>
            )}

          </div>

          {!user && (
            <div className="flex gap-2">

              <Link
                href="/login"
                className="rounded-xl px-4 py-2 text-sm font-bold text-gray-400"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-black"
              >
                Join
              </Link>

            </div>
          )}

        </div>

      </nav>

      {/* HERO */}

      <section className="border-b border-white/10 bg-gradient-to-b from-blue-500/[0.07] to-transparent">

        <div className="mx-auto max-w-7xl px-6 py-16">

          <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-400">
            Freelance Marketplace
          </p>

          <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight md:text-6xl">
            Find work.
            <br />
            <span className="text-blue-400">
              Build your future.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            Discover translation, academic
            writing, transcription, research,
            engineering and other freelance
            opportunities.
          </p>

          {/* SEARCH */}

          <div className="mt-10 max-w-3xl">

            <div className="flex items-center rounded-2xl border border-white/10 bg-black/30 p-2">

              <span className="px-4 text-xl">
                🔎
              </span>

              <input
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search tasks..."
                className="flex-1 bg-transparent px-2 py-4 text-white outline-none placeholder:text-gray-700"
              />

            </div>

          </div>

        </div>

      </section>

      {/* MAIN */}

      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">

          {/* FILTERS */}

          <aside>

            <p className="text-xs font-black uppercase tracking-wider text-gray-600">
              Categories
            </p>

            <div className="mt-4 space-y-2">

              {categories.map(
                (item) => (

                  <button
                    key={item}
                    onClick={() =>
                      setCategory(item)
                    }
                    className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition ${
                      category === item
                        ? "bg-blue-600 text-white"
                        : "text-gray-500 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>

                )
              )}

            </div>

          </aside>

          {/* TASKS */}

          <div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>

                <h2 className="text-2xl font-black">
                  Available Tasks
                </h2>

                <p className="mt-1 text-sm text-gray-600">
                  {filteredTasks.length} open{" "}
                  {filteredTasks.length ===
                  1
                    ? "task"
                    : "tasks"}
                </p>

              </div>

              {user?.accountType ===
                "client" && (

                <Link
                  href="/client/post-task"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-black"
                >
                  + Post a Task
                </Link>

              )}

            </div>

            {/* TASK CARDS */}

            <div className="mt-7 space-y-4">

              {filteredTasks.length ===
                0 && (

                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">

                  <div className="text-5xl">
                    🔍
                  </div>

                  <h3 className="mt-5 text-xl font-black">
                    No tasks found
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    Try another search or
                    category.
                  </p>

                </div>

              )}

              {filteredTasks.map(
                (task) => (

                  <Link
                    href={`/tasks/${task.id}`}
                    key={task.id}
                    className="group block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.05]"
                  >

                    <div className="flex flex-col justify-between gap-6 md:flex-row">

                      <div className="flex-1">

                        <div className="flex flex-wrap items-center gap-2">

                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-black text-blue-400">
                            {task.category}
                          </span>

                          <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-bold text-green-400">
                            OPEN
                          </span>

                        </div>

                        <h3 className="mt-4 text-xl font-black transition group-hover:text-blue-400">
                          {task.title}
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                          {task.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-5 text-xs text-gray-600">

                          <span>
                            👤 {task.clientName}
                          </span>

                          <span>
                            ⏱ {task.deadline}
                          </span>

                          <span>
                            💬{" "}
                            {task.proposals}{" "}
                            proposals
                          </span>

                        </div>

                      </div>

                      <div className="flex min-w-[150px] flex-col items-start justify-between md:items-end">

                        <div>

                          <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
                            Budget
                          </p>

                          <p className="mt-1 text-3xl font-black">
                            $
                            {task.budget.toFixed(
                              2
                            )}
                          </p>

                          <p className="text-xs text-gray-600">
                            USD
                          </p>

                        </div>

                        <span className="mt-5 text-sm font-black text-blue-400">
                          View Task →
                        </span>

                      </div>

                    </div>

                  </Link>

                )
              )}

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="mt-20 border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-10 text-center">

          <p className="text-xl font-black">
            Freelance
            <span className="text-blue-400">
              .X
            </span>
          </p>

          <p className="mt-2 text-xs text-gray-700">
            Skills meet opportunity.
          </p>

        </div>

      </footer>

    </main>
  );
}