"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  accountType: "freelancer" | "client";
};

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
  freelancerId: string;
  freelancerName: string;
  freelancerEmail: string;
  proposal: string;
  status: string;
  submittedAt: string;
};

type Project = {
  id: string;
  taskId: string;
  title: string;
  status: string;
  budget: number;
};

type Wallet = {
  balance: number;
  totalEarned: number;
  totalSpent: number;
  referralEarnings: number;
};

const PACKAGE_ACCESS = {
  Starter: {
    price: 3,
    categories: [
      "Translation",
      "Data Entry",
      "Transcription",
    ],
  },

  Professional: {
    price: 10,
    categories: [
      "Translation",
      "Data Entry",
      "Transcription",
      "Academic Writing",
      "Content Writing",
      "Research",
    ],
  },

  Premium: {
    price: 25,
    categories: [
      "Translation",
      "Data Entry",
      "Transcription",
      "Academic Writing",
      "Content Writing",
      "Research",
      "Technical Writing",
      "Engineering",
      "Specialized Projects",
    ],
  },
};

export default function FreelancerDashboard() {
  const [user, setUser] = useState<User | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  const [wallet, setWallet] = useState<Wallet>({
    balance: 0,
    totalEarned: 0,
    totalSpent: 0,
    referralEarnings: 0,
  });

  const [activePackage, setActivePackage] =
    useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  function loadDashboard() {
    const savedUser = localStorage.getItem(
      "freelanceX_current_user"
    );

    if (!savedUser) {
      setLoading(false);
      return;
    }

    const currentUser: User =
      JSON.parse(savedUser);

    setUser(currentUser);

    // =========================
    // TASKS
    // =========================

    const savedTasks = localStorage.getItem(
      "freelanceX_client_tasks"
    );

    const allTasks: Task[] = savedTasks
      ? JSON.parse(savedTasks)
      : [];

    setTasks(allTasks);

    // =========================
    // PROPOSALS
    // =========================

    const savedProposals = localStorage.getItem(
      "freelanceX_proposals"
    );

    const allProposals: Proposal[] =
      savedProposals
        ? JSON.parse(savedProposals)
        : [];

    const myProposals =
      allProposals.filter(
        (proposal) =>
          proposal.freelancerId === currentUser.id
      );

    setProposals(myProposals);

    // =========================
    // PROJECTS
    // =========================

    const savedProjects = localStorage.getItem(
      "freelanceX_projects"
    );

    const allProjects: Project[] =
      savedProjects
        ? JSON.parse(savedProjects)
        : [];

    const myProjects = allProjects.filter(
      (project: any) =>
        project.freelancerId === currentUser.id
    );

    setProjects(myProjects);

    // =========================
    // WALLET
    // =========================

    const walletKey =
      "freelanceX_wallet_" +
      currentUser.id;

    const savedWallet =
      localStorage.getItem(walletKey);

    if (savedWallet) {
      setWallet(JSON.parse(savedWallet));
    }

    // =========================
    // PACKAGE
    // =========================

    const savedPackage =
      localStorage.getItem(
        "freelanceX_package_" +
          currentUser.id
      );

    if (savedPackage) {
      setActivePackage(savedPackage);
    }

    setLoading(false);
  }

  function logout() {
    localStorage.removeItem(
      "freelanceX_current_user"
    );

    window.location.href = "/login";
  }

  const availableCategories = [
    "All",
    "Translation",
    "Data Entry",
    "Transcription",
    "Academic Writing",
    "Content Writing",
    "Research",
    "Technical Writing",
    "Engineering",
    "Specialized Projects",
  ];

  const accessibleCategories =
    activePackage &&
    PACKAGE_ACCESS[
      activePackage as keyof typeof PACKAGE_ACCESS
    ]
      ? PACKAGE_ACCESS[
          activePackage as keyof typeof PACKAGE_ACCESS
        ].categories
      : [];

  const openTasks = tasks.filter(
    (task) =>
      task.status !== "Assigned" &&
      task.status !== "Completed"
  );

  const filteredTasks =
    openTasks.filter((task) => {
      const matchesSearch =
        task.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        task.description
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        task.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  const pendingProposals =
    proposals.filter(
      (proposal) =>
        proposal.status === "Pending"
    ).length;

  const acceptedProposals =
    proposals.filter(
      (proposal) =>
        proposal.status === "Accepted"
    ).length;

  const completedProjects =
    projects.filter(
      (project) =>
        project.status === "Completed"
    ).length;

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] text-white">

        <div className="text-center">

          <div className="text-5xl">
            ⏳
          </div>

          <p className="mt-4 text-gray-500">
            Loading Freelance.X...
          </p>

        </div>

      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] px-6 text-white">

        <div className="max-w-md text-center">

          <div className="text-6xl">
            🔐
          </div>

          <h1 className="mt-6 text-3xl font-black">
            Welcome to Freelance.X
          </h1>

          <p className="mt-3 text-gray-500">
            Login or create a freelancer account to
            start finding work.
          </p>

          <div className="mt-7 flex gap-3">

            <Link
              href="/login"
              className="flex-1 rounded-xl bg-blue-600 py-4 font-black"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="flex-1 rounded-xl bg-white py-4 font-black text-black"
            >
              Sign Up
            </Link>

          </div>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070812]/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-black tracking-tight"
          >
            Freelance
            <span className="text-blue-400">
              .X
            </span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">

            <Link
              href="/freelancer"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold"
            >
              Dashboard
            </Link>

            <Link
              href="/wallet"
              className="rounded-xl px-4 py-2 text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white"
            >
              💳 Wallet
            </Link>

            <Link
              href="/"
              className="rounded-xl px-4 py-2 text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white"
            >
              Home
            </Link>

            <button
              onClick={logout}
              className="rounded-xl border border-red-500/20 px-4 py-2 text-sm font-bold text-red-400 hover:bg-red-500/10"
            >
              Logout
            </button>

          </div>

          <button
            onClick={logout}
            className="md:hidden text-sm font-bold text-red-400"
          >
            Logout
          </button>

        </div>

      </nav>

      {/* ================= MAIN ================= */}

      <section className="mx-auto max-w-7xl px-6 py-10">

        {/* WELCOME */}

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>

            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
              Freelancer Dashboard
            </p>

            <h1 className="mt-3 text-4xl font-black md:text-5xl">
              Hey, {user.name.split(" ")[0]} 👋
            </h1>

            <p className="mt-3 max-w-xl text-gray-500">
              Discover tasks, submit proposals and turn your
              skills into income.
            </p>

          </div>

          <Link
            href="/wallet"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-center font-black"
          >
            💳 Open Wallet
          </Link>

        </div>

        {/* ================= STATS ================= */}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {/* BALANCE */}

          <div className="rounded-3xl border border-blue-500/20 bg-blue-500/[0.05] p-6">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Wallet Balance
            </p>

            <p className="mt-3 text-3xl font-black">
              ${wallet.balance.toFixed(2)}
            </p>

            <p className="mt-1 text-xs text-gray-600">
              USD
            </p>

          </div>

          {/* TASKS */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Open Tasks
            </p>

            <p className="mt-3 text-3xl font-black">
              {openTasks.length}
            </p>

            <p className="mt-1 text-xs text-gray-600">
              Available opportunities
            </p>

          </div>

          {/* PROPOSALS */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Pending Proposals
            </p>

            <p className="mt-3 text-3xl font-black">
              {pendingProposals}
            </p>

            <p className="mt-1 text-xs text-gray-600">
              Waiting for clients
            </p>

          </div>

          {/* PROJECTS */}

          <div className="rounded-3xl border border-green-500/10 bg-green-500/[0.03] p-6">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Completed
            </p>

            <p className="mt-3 text-3xl font-black text-green-400">
              {completedProjects}
            </p>

            <p className="mt-1 text-xs text-gray-600">
              Completed projects
            </p>

          </div>

        </div>

        {/* ================= PACKAGE ================= */}

        <div className="mt-8 rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-500/[0.07] to-blue-500/[0.05] p-7">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-black uppercase tracking-[0.2em] text-purple-400">
                Task Access
              </p>

              <h2 className="mt-2 text-2xl font-black">

                {activePackage
                  ? `${activePackage} Package`
                  : "No Active Package"}

              </h2>

              <p className="mt-2 text-sm text-gray-500">

                {activePackage
                  ? "Your package determines which categories of tasks you can apply for."
                  : "Activate a package to unlock freelance tasks."}

              </p>

            </div>

            <Link
              href="/wallet"
              className="rounded-xl bg-white px-6 py-4 text-center font-black text-black"
            >
              {activePackage
                ? "Upgrade Package"
                : "Choose Package"}
            </Link>

          </div>

          {activePackage && (
            <div className="mt-6 flex flex-wrap gap-2">

              {accessibleCategories.map(
                (item) => (

                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs font-bold text-gray-400"
                  >
                    ✓ {item}
                  </span>

                )
              )}

            </div>
          )}

        </div>

        {/* ================= TASKS ================= */}

        <div className="mt-12">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
                Marketplace
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Find Your Next Task
              </h2>

            </div>

            <div className="flex gap-3">

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search tasks..."
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-gray-700 focus:border-blue-500 md:w-64"
              />

            </div>

          </div>

          {/* CATEGORY FILTER */}

          <div className="mt-6 flex gap-2 overflow-x-auto pb-2">

            {availableCategories.map(
              (item) => (

                <button
                  key={item}
                  onClick={() =>
                    setCategory(item)
                  }
                  className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-bold ${
                    category === item
                      ? "bg-blue-600 text-white"
                      : "border border-white/10 bg-white/[0.03] text-gray-500 hover:text-white"
                  }`}
                >
                  {item}
                </button>

              )
            )}

          </div>

          {/* NO PACKAGE */}

          {!activePackage && (
            <div className="mt-7 rounded-3xl border border-yellow-500/20 bg-yellow-500/[0.04] p-7 text-center">

              <div className="text-4xl">
                🔓
              </div>

              <h3 className="mt-4 text-xl font-black">
                Activate a package to apply
              </h3>

              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-gray-600">
                You can browse the marketplace, but you need an
                active Freelance.X package before submitting
                proposals.
              </p>

              <Link
                href="/wallet"
                className="mt-6 inline-block rounded-xl bg-blue-600 px-7 py-4 font-black"
              >
                Choose Package →
              </Link>

            </div>
          )}

          {/* TASK GRID */}

          {filteredTasks.length === 0 ? (

            <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.03] py-20 text-center">

              <div className="text-5xl">
                🔎
              </div>

              <h3 className="mt-5 text-xl font-black">
                No tasks found
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Try another search or category.
              </p>

            </div>

          ) : (

            <div className="mt-7 grid gap-5 lg:grid-cols-2">

              {filteredTasks.map(
                (task) => {

                  const canAccess =
                    activePackage &&
                    accessibleCategories.includes(
                      task.category
                    );

                  const alreadyApplied =
                    proposals.some(
                      (proposal) =>
                        proposal.taskId ===
                        task.id
                    );

                  return (

                    <div
                      key={task.id}
                      className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.05]"
                    >

                      {/* TOP */}

                      <div className="flex items-start justify-between gap-4">

                        <div className="flex flex-wrap gap-2">

                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-black text-blue-400">
                            {task.category}
                          </span>

                          {canAccess && (
                            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-black text-green-400">
                              Unlocked
                            </span>
                          )}

                        </div>

                        <p className="text-2xl font-black">
                          ${task.budget}
                        </p>

                      </div>

                      {/* TITLE */}

                      <h3 className="mt-5 text-xl font-black">
                        {task.title}
                      </h3>

                      {/* DESCRIPTION */}

                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">
                        {task.description}
                      </p>

                      {/* SKILLS */}

                      {task.skills &&
                        task.skills.length > 0 && (

                          <div className="mt-5 flex flex-wrap gap-2">

                            {task.skills
                              .slice(0, 4)
                              .map(
                                (skill) => (

                                  <span
                                    key={skill}
                                    className="rounded-lg bg-black/20 px-3 py-1.5 text-xs text-gray-600"
                                  >
                                    {skill}
                                  </span>

                                )
                              )}

                          </div>

                        )}

                      {/* FOOTER */}

                      <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">

                        <div>

                          <p className="text-xs text-gray-600">
                            Deadline
                          </p>

                          <p className="mt-1 text-sm font-bold">
                            {task.deadline}
                          </p>

                        </div>

                        {alreadyApplied ? (

                          <Link
                            href={`/tasks/${task.id}`}
                            className="rounded-xl border border-green-500/20 bg-green-500/10 px-5 py-3 text-center text-sm font-black text-green-400"
                          >
                            ✓ Applied
                          </Link>

                        ) : canAccess ? (

                          <Link
                            href={`/tasks/${task.id}`}
                            className="rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-black hover:bg-blue-500"
                          >
                            View & Apply →
                          </Link>

                        ) : (

                          <Link
                            href="/wallet"
                            className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 px-5 py-3 text-center text-sm font-black text-yellow-400"
                          >
                            🔒 Upgrade Package
                          </Link>

                        )}

                      </div>

                    </div>

                  );
                }
              )}

            </div>

          )}

        </div>

        {/* ================= PROPOSALS ================= */}

        <div className="mt-14">

          <div>

            <p className="text-sm font-black uppercase tracking-[0.2em] text-purple-400">
              Your Activity
            </p>

            <h2 className="mt-2 text-3xl font-black">
              My Proposals
            </h2>

          </div>

          {proposals.length === 0 ? (

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center">

              <p className="text-gray-600">
                You haven't submitted any proposals yet.
              </p>

            </div>

          ) : (

            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">

              <div className="overflow-x-auto">

                <table className="w-full min-w-[700px]">

                  <thead className="border-b border-white/10 bg-white/[0.03]">

                    <tr>

                      <th className="px-6 py-5 text-left text-xs uppercase tracking-wider text-gray-600">
                        Task
                      </th>

                      <th className="px-6 py-5 text-left text-xs uppercase tracking-wider text-gray-600">
                        Date
                      </th>

                      <th className="px-6 py-5 text-left text-xs uppercase tracking-wider text-gray-600">
                        Status
                      </th>

                      <th className="px-6 py-5 text-right text-xs uppercase tracking-wider text-gray-600">
                        Action
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {proposals.map(
                      (proposal) => (

                        <tr
                          key={proposal.id}
                          className="border-b border-white/5 last:border-0"
                        >

                          <td className="px-6 py-5">

                            <p className="font-bold">
                              {proposal.taskTitle}
                            </p>

                          </td>

                          <td className="px-6 py-5 text-sm text-gray-600">

                            {new Date(
                              proposal.submittedAt
                            ).toLocaleDateString()}

                          </td>

                          <td className="px-6 py-5">

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-black ${
                                proposal.status ===
                                "Accepted"
                                  ? "bg-green-500/10 text-green-400"
                                  : proposal.status ===
                                    "Rejected"
                                  ? "bg-red-500/10 text-red-400"
                                  : "bg-yellow-500/10 text-yellow-400"
                              }`}
                            >
                              {proposal.status}
                            </span>

                          </td>

                          <td className="px-6 py-5 text-right">

                            <Link
                              href={`/tasks/${proposal.taskId}`}
                              className="text-sm font-bold text-blue-400 hover:text-blue-300"
                            >
                              View →
                            </Link>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}

        </div>

        {/* ================= PROJECTS ================= */}

        <div className="mt-14">

          <div>

            <p className="text-sm font-black uppercase tracking-[0.2em] text-green-400">
              Active Work
            </p>

            <h2 className="mt-2 text-3xl font-black">
              My Projects
            </h2>

          </div>

          {projects.length === 0 ? (

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center">

              <div className="text-4xl">
                🚀
              </div>

              <p className="mt-4 text-gray-600">
                Accepted proposals will appear here as projects.
              </p>

            </div>

          ) : (

            <div className="mt-6 grid gap-5 lg:grid-cols-2">

              {projects.map(
                (project) => (

                  <Link
                    key={project.id}
                    href={`/project/${project.taskId}`}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-green-500/30 hover:bg-white/[0.05]"
                  >

                    <div className="flex justify-between gap-5">

                      <div>

                        <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-black text-green-400">
                          {project.status}
                        </span>

                        <h3 className="mt-4 text-xl font-black">
                          {project.title}
                        </h3>

                      </div>

                      <p className="text-xl font-black">
                        ${project.budget}
                      </p>

                    </div>

                    <div className="mt-6 flex justify-between border-t border-white/10 pt-5">

                      <span className="text-sm text-gray-600">
                        Open Workspace
                      </span>

                      <span className="text-sm font-black text-blue-400">
                        →
                      </span>

                    </div>

                  </Link>

                )
              )}

            </div>

          )}

        </div>

        {/* ================= REFERRAL ================= */}

        <div className="mt-14 rounded-3xl border border-purple-500/20 bg-purple-500/[0.04] p-7">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-black uppercase tracking-[0.2em] text-purple-400">
                Referral Program
              </p>

              <h2 className="mt-2 text-2xl font-black">
                Earn with Freelance.X
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Invite friends and earn referral rewards when
                they activate packages.
              </p>

            </div>

            <Link
              href="/wallet"
              className="rounded-xl bg-purple-600 px-6 py-4 text-center font-black"
            >
              View Referral Code →
            </Link>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="mt-16 border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-10 text-center">

          <p className="font-black">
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