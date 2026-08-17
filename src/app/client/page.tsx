"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Task = {
  id: string;
  title: string;
  category: string;
  description: string;
  budget: number;
  deadline: string;
  skills: string[];
  status: string;
  createdAt: string;
  assignedFreelancer?: string;
};

type Proposal = {
  id: number;
  taskId: string;
  taskTitle: string;
  proposal: string;
  status: string;
  submittedAt: string;
};

export default function ClientDashboard() {
  const [name, setName] = useState("Client");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  function loadDashboard() {
    // Load client name
    const savedUser = localStorage.getItem("freelanceX_signup");

    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setName(user.name || "Client");
      } catch {
        setName("Client");
      }
    }

    // Load client tasks
    const savedTasks = localStorage.getItem(
      "freelanceX_client_tasks"
    );

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch {
        setTasks([]);
      }
    }

    // Load proposals
    const savedProposals = localStorage.getItem(
      "freelanceX_proposals"
    );

    if (savedProposals) {
      try {
        setProposals(JSON.parse(savedProposals));
      } catch {
        setProposals([]);
      }
    }
  }

  function getProposalCount(taskId: string) {
    return proposals.filter(
      (proposal) => proposal.taskId === taskId
    ).length;
  }

  function getTaskStatus(task: Task) {
    if (task.status === "Assigned") {
      return {
        text: "Assigned",
        className:
          "bg-green-500/10 text-green-400 border-green-500/20",
      };
    }

    return {
      text: "Published",
      className:
        "bg-blue-500/10 text-blue-400 border-blue-500/20",
    };
  }

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* ================= NAVBAR ================= */}

      <nav className="border-b border-white/10 bg-[#070812]/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-black tracking-tight"
          >
            Freelance
            <span className="text-blue-400">.X</span>
          </Link>

          <div className="flex items-center gap-3">

            <Link
              href="/tasks"
              className="hidden rounded-xl px-4 py-2 text-sm font-bold text-gray-400 transition hover:bg-white/5 hover:text-white sm:block"
            >
              Browse Tasks
            </Link>

            <Link
              href="/client/post"
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-black transition hover:bg-blue-500"
            >
              + Post a Task
            </Link>

          </div>

        </div>

      </nav>

      {/* ================= MAIN ================= */}

      <section className="mx-auto max-w-7xl px-6 py-12">

        {/* HEADER */}

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>

            <p className="text-sm font-black uppercase tracking-[0.3em] text-blue-400">
              Client Dashboard
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              Welcome, {name.split(" ")[0]} 👋
            </h1>

            <p className="mt-4 max-w-2xl text-gray-500">
              Manage your projects, find talented freelancers
              and get your work completed.
            </p>

          </div>

          <Link
            href="/client/post"
            className="w-fit rounded-xl bg-white px-6 py-3 font-black text-black transition hover:scale-105"
          >
            Create New Task →
          </Link>

        </div>

        {/* ================= STATS ================= */}

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* TASKS */}

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/30">

            <div className="flex items-center justify-between">

              <p className="text-sm font-semibold text-gray-500">
                Posted Tasks
              </p>

              <span className="text-xl">
                📋
              </span>

            </div>

            <p className="mt-4 text-4xl font-black">
              {tasks.length}
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Total tasks created
            </p>

          </div>

          {/* ACTIVE */}

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-purple-500/30">

            <div className="flex items-center justify-between">

              <p className="text-sm font-semibold text-gray-500">
                Active Projects
              </p>

              <span className="text-xl">
                🚀
              </span>

            </div>

            <p className="mt-4 text-4xl font-black">
              {
                tasks.filter(
                  (task) => task.status === "Assigned"
                ).length
              }
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Tasks with freelancers
            </p>

          </div>

          {/* PROPOSALS */}

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-yellow-500/30">

            <div className="flex items-center justify-between">

              <p className="text-sm font-semibold text-gray-500">
                Proposals
              </p>

              <span className="text-xl">
                💬
              </span>

            </div>

            <p className="mt-4 text-4xl font-black">
              {proposals.length}
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Freelancer applications
            </p>

          </div>

          {/* ACCOUNT */}

          <div className="rounded-2xl border border-green-500/20 bg-green-500/[0.04] p-6">

            <div className="flex items-center justify-between">

              <p className="text-sm font-semibold text-gray-500">
                Account
              </p>

              <span className="text-xl">
                🛡️
              </span>

            </div>

            <p className="mt-4 text-2xl font-black text-green-400">
              Active
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Freelance.X client
            </p>

          </div>

        </div>

        {/* ================= HERO ACTION ================= */}

        <div className="relative mt-10 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.12] via-purple-500/[0.08] to-transparent p-8 md:p-10">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
                Need work done?
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Find the right freelancer.
              </h2>

              <p className="mt-3 max-w-xl leading-7 text-gray-500">
                Post your task, set your USD budget and receive
                proposals from freelancers with the skills you need.
              </p>

            </div>

            <Link
              href="/client/post"
              className="relative rounded-xl bg-white px-7 py-4 text-center font-black text-black transition hover:scale-105"
            >
              Post a Task →
            </Link>

          </div>

        </div>

        {/* ================= POSTED TASKS ================= */}

        <div className="mt-14">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>

              <p className="text-sm font-semibold text-gray-600">
                PROJECT MANAGEMENT
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Your Posted Tasks
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Click a task to manage proposals and freelancers.
              </p>

            </div>

            <Link
              href="/client/post"
              className="text-sm font-black text-blue-400 hover:text-blue-300"
            >
              + New Task
            </Link>

          </div>

          {/* EMPTY STATE */}

          {tasks.length === 0 && (

            <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-20 text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white/[0.04] text-4xl">
                📋
              </div>

              <h3 className="mt-6 text-2xl font-black">
                No tasks yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-600">
                You haven't posted any tasks yet. Create your
                first task and start receiving freelancer proposals.
              </p>

              <Link
                href="/client/post"
                className="mt-7 inline-block rounded-xl bg-blue-600 px-7 py-4 font-black transition hover:bg-blue-500"
              >
                Post Your First Task
              </Link>

            </div>

          )}

          {/* TASK LIST */}

          {tasks.length > 0 && (

            <div className="mt-7 space-y-4">

              {tasks.map((task) => {

                const status = getTaskStatus(task);
                const proposalCount = getProposalCount(task.id);

                return (
                  <Link
                    key={task.id}
                    href={`/client/tasks/${task.id}`}
                    className="group block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 hover:border-blue-500/30 hover:bg-white/[0.045]"
                  >

                    <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">

                      {/* LEFT */}

                      <div className="min-w-0">

                        <div className="flex flex-wrap items-center gap-2">

                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-400">
                            {task.category}
                          </span>

                          <span
                            className={`rounded-full border px-3 py-1 text-xs font-bold ${status.className}`}
                          >
                            {status.text}
                          </span>

                        </div>

                        <h3 className="mt-4 truncate text-xl font-black transition group-hover:text-blue-400">
                          {task.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 max-w-3xl text-sm leading-6 text-gray-500">
                          {task.description}
                        </p>

                        {/* SKILLS */}

                        {task.skills &&
                          task.skills.length > 0 && (

                            <div className="mt-4 flex flex-wrap gap-2">

                              {task.skills
                                .slice(0, 4)
                                .map((skill) => (

                                  <span
                                    key={skill}
                                    className="rounded-lg bg-white/[0.04] px-2.5 py-1 text-xs text-gray-600"
                                  >
                                    {skill}
                                  </span>

                                ))}

                            </div>

                          )}

                      </div>

                      {/* RIGHT */}

                      <div className="flex shrink-0 items-center justify-between gap-8 lg:justify-end">

                        <div className="text-left lg:text-right">

                          <p className="text-xs uppercase tracking-wider text-gray-600">
                            Budget
                          </p>

                          <p className="mt-1 text-2xl font-black">
                            ${task.budget}
                          </p>

                          <p className="mt-1 text-xs text-gray-600">
                            USD · Fixed
                          </p>

                        </div>

                        <div className="text-left lg:text-right">

                          <p className="text-xs uppercase tracking-wider text-gray-600">
                            Proposals
                          </p>

                          <p className="mt-1 text-2xl font-black">
                            {proposalCount}
                          </p>

                          <p className="mt-1 text-xs text-gray-600">
                            {proposalCount === 1
                              ? "application"
                              : "applications"}
                          </p>

                        </div>

                        <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-gray-500 transition group-hover:bg-blue-500/10 group-hover:text-blue-400 lg:flex">
                          →
                        </div>

                      </div>

                    </div>

                  </Link>
                );
              })}

            </div>

          )}

        </div>

        {/* ================= HOW IT WORKS ================= */}

        <div className="mt-16">

          <div className="text-center">

            <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-400">
              Simple workflow
            </p>

            <h2 className="mt-3 text-3xl font-black">
              How Freelance.X works
            </h2>

          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">

              <div className="text-3xl">
                01
              </div>

              <h3 className="mt-5 font-black">
                Post your task
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Tell freelancers what you need and set your USD
                budget.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">

              <div className="text-3xl">
                02
              </div>

              <h3 className="mt-5 font-black">
                Review proposals
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Compare freelancer applications and choose the
                person who fits your task.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">

              <div className="text-3xl">
                03
              </div>

              <h3 className="mt-5 font-black">
                Get it done
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Assign the freelancer and manage your project
                through Freelance.X.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="mt-16 border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-10">

          <div className="flex flex-col justify-between gap-5 text-center sm:flex-row sm:text-left">

            <div>

              <p className="text-lg font-black">
                Freelance
                <span className="text-blue-400">
                  .X
                </span>
              </p>

              <p className="mt-2 text-xs text-gray-700">
                Skills meet opportunity.
              </p>

            </div>

            <div className="text-xs text-gray-700">
              © {new Date().getFullYear()} Freelance.X
            </div>

          </div>

        </div>

      </footer>

    </main>
  );
}