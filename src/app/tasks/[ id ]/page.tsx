"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Task = {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  deadline: string;
  clientName: string;
  clientId: string;
  status?: "open" | "assigned" | "completed";
  createdAt?: string;
  proposals?: number;
};

type Proposal = {
  id: string;
  taskId: string;
  freelancerId: string;
  freelancerName: string;
  freelancerEmail: string;
  bid: number;
  deliveryTime: string;
  coverLetter: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
};

const demoTasks: Task[] = [
  {
    id: "demo-1",
    title: "Translate English document to Swahili",
    description:
      "Translate a 5-page business document from English into clear and natural Swahili.",
    category: "Translation",
    budget: 15,
    deadline: "3 days",
    clientName: "Demo Client",
    clientId: "demo-client",
    status: "open",
    createdAt: new Date().toISOString(),
    proposals: 3,
  },
  {
    id: "demo-2",
    title: "Transcribe 45-minute interview",
    description:
      "Convert an English audio interview into a clean, accurately formatted transcript.",
    category: "Transcription",
    budget: 12,
    deadline: "2 days",
    clientName: "Business Hub",
    clientId: "demo-client-2",
    status: "open",
    createdAt: new Date().toISOString(),
    proposals: 5,
  },
  {
    id: "demo-3",
    title: "Academic research assistance",
    description:
      "Help organize research sources and prepare a structured literature review.",
    category: "Research",
    budget: 25,
    deadline: "5 days",
    clientName: "Student Researcher",
    clientId: "demo-client-3",
    status: "open",
    createdAt: new Date().toISOString(),
    proposals: 2,
  },
  {
    id: "demo-4",
    title: "Enter data into Excel",
    description:
      "Transfer approximately 500 records into an Excel spreadsheet and organize the columns.",
    category: "Data Entry",
    budget: 10,
    deadline: "2 days",
    clientName: "Online Store",
    clientId: "demo-client-4",
    status: "open",
    createdAt: new Date().toISOString(),
    proposals: 7,
  },
];

export default function TaskDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const rawId = params?.id;

  const taskId = Array.isArray(rawId)
    ? rawId[0]
    : String(rawId || "");

  const [task, setTask] = useState<Task | null>(null);
  const [user, setUser] = useState<any>(null);

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [bid, setBid] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [coverLetter, setCoverLetter] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    if (!taskId) return;

    loadPage(taskId);
  }, [taskId]);

  function loadPage(id: string) {
    setLoading(true);
    setNotFound(false);

    // ==============================
    // CURRENT USER
    // ==============================

    let currentUser = null;

    const savedUser = localStorage.getItem(
      "freelanceX_current_user"
    );

    if (savedUser) {
      try {
        currentUser = JSON.parse(savedUser);
        setUser(currentUser);
      } catch {
        localStorage.removeItem(
          "freelanceX_current_user"
        );
        setUser(null);
      }
    }

    // ==============================
    // LOAD TASKS
    // ==============================

    let tasks: Task[] = [];

    const savedTasks =
      localStorage.getItem("freelanceX_tasks");

    if (savedTasks) {
      try {
        const parsed = JSON.parse(savedTasks);

        if (Array.isArray(parsed)) {
          tasks = parsed;
        }
      } catch {
        tasks = [];
      }
    }

    // ==============================
    // ADD DEMO TASKS IF MISSING
    // ==============================

    for (const demoTask of demoTasks) {
      const exists = tasks.some(
        (item) => String(item.id) === String(demoTask.id)
      );

      if (!exists) {
        tasks.push(demoTask);
      }
    }

    // Keep the task database updated
    localStorage.setItem(
      "freelanceX_tasks",
      JSON.stringify(tasks)
    );

    // ==============================
    // FIND TASK
    // ==============================

    const foundTask = tasks.find(
      (item) =>
        String(item.id).trim() ===
        String(id).trim()
    );

    if (!foundTask) {
      setTask(null);
      setNotFound(true);
      setLoading(false);
      return;
    }

    setTask({
      ...foundTask,
      proposals: Number(foundTask.proposals || 0),
      budget: Number(foundTask.budget || 0),
    });

    // ==============================
    // CHECK EXISTING PROPOSAL
    // ==============================

    setAlreadyApplied(false);

    if (currentUser) {
      const savedProposals =
        localStorage.getItem(
          "freelanceX_proposals"
        );

      if (savedProposals) {
        try {
          const proposals: Proposal[] =
            JSON.parse(savedProposals);

          const existing = proposals.find(
            (proposal) =>
              String(proposal.taskId) ===
                String(foundTask.id) &&
              String(proposal.freelancerId) ===
                String(currentUser.id)
          );

          if (existing) {
            setAlreadyApplied(true);
          }
        } catch {
          console.log(
            "Unable to read saved proposals."
          );
        }
      }
    }

    setLoading(false);
  }

  function submitProposal(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!user) {
      alert(
        "Please log in before submitting a proposal."
      );

      router.push("/login");
      return;
    }

    if (user.accountType !== "freelancer") {
      alert(
        "Only freelancer accounts can submit proposals."
      );

      return;
    }

    if (!task) return;

    if (task.status === "assigned") {
      alert(
        "This task has already been assigned."
      );

      return;
    }

    if (task.status === "completed") {
      alert(
        "This task has already been completed."
      );

      return;
    }

    if (!bid.trim()) {
      alert("Please enter your bid.");
      return;
    }

    const bidAmount = Number(bid);

    if (
      Number.isNaN(bidAmount) ||
      bidAmount <= 0
    ) {
      alert("Please enter a valid bid.");
      return;
    }

    if (!deliveryTime.trim()) {
      alert(
        "Please enter your delivery time."
      );
      return;
    }

    if (!coverLetter.trim()) {
      alert(
        "Please write a short cover letter."
      );
      return;
    }

    if (coverLetter.trim().length < 20) {
      alert(
        "Your cover letter should contain at least 20 characters."
      );
      return;
    }

    // ==============================
    // LOAD PROPOSALS
    // ==============================

    const savedProposals =
      localStorage.getItem(
        "freelanceX_proposals"
      );

    let proposals: Proposal[] = [];

    if (savedProposals) {
      try {
        const parsed = JSON.parse(
          savedProposals
        );

        if (Array.isArray(parsed)) {
          proposals = parsed;
        }
      } catch {
        proposals = [];
      }
    }

    // ==============================
    // PREVENT DUPLICATE
    // ==============================

    const existing = proposals.find(
      (proposal) =>
        String(proposal.taskId) ===
          String(task.id) &&
        String(proposal.freelancerId) ===
          String(user.id)
    );

    if (existing) {
      setAlreadyApplied(true);

      alert(
        "You have already submitted a proposal for this task."
      );

      return;
    }

    // ==============================
    // CREATE PROPOSAL
    // ==============================

    const newProposal: Proposal = {
      id:
        Date.now().toString() +
        Math.random()
          .toString(36)
          .substring(2, 8),

      taskId: task.id,

      freelancerId: String(user.id),

      freelancerName:
        user.name || "Freelancer",

      freelancerEmail:
        user.email || "",

      bid: bidAmount,

      deliveryTime:
        deliveryTime.trim(),

      coverLetter:
        coverLetter.trim(),

      status: "pending",

      createdAt:
        new Date().toISOString(),
    };

    proposals.push(newProposal);

    localStorage.setItem(
      "freelanceX_proposals",
      JSON.stringify(proposals)
    );

    // ==============================
    // UPDATE TASK PROPOSAL COUNT
    // ==============================

    const savedTasks =
      localStorage.getItem(
        "freelanceX_tasks"
      );

    if (savedTasks) {
      try {
        const tasks: Task[] =
          JSON.parse(savedTasks);

        const taskIndex =
          tasks.findIndex(
            (item) =>
              String(item.id) ===
              String(task.id)
          );

        if (taskIndex !== -1) {
          const updatedTask = {
            ...tasks[taskIndex],
            proposals:
              Number(
                tasks[taskIndex].proposals || 0
              ) + 1,
          };

          tasks[taskIndex] = updatedTask;

          localStorage.setItem(
            "freelanceX_tasks",
            JSON.stringify(tasks)
          );

          setTask(updatedTask);
        }
      } catch {
        console.log(
          "Unable to update task."
        );
      }
    }

    // ==============================
    // SUCCESS
    // ==============================

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setAlreadyApplied(true);

      setBid("");
      setDeliveryTime("");
      setCoverLetter("");

      alert(
        "Proposal submitted successfully!"
      );
    }, 500);
  }

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] text-white">

        <div className="text-center">

          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-blue-500" />

          <p className="mt-5 text-sm text-gray-500">
            Loading task...
          </p>

        </div>

      </main>
    );
  }

  // ==============================
  // NOT FOUND
  // ==============================

  if (notFound || !task) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] px-6 text-white">

        <div className="max-w-md text-center">

          <div className="text-6xl">
            🔍
          </div>

          <h1 className="mt-6 text-3xl font-black">
            Task not found
          </h1>

          <p className="mt-3 leading-7 text-gray-500">
            We couldn't find this task in
            Freelance.X. It may have been
            removed or the link may be incorrect.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">

            <Link
              href="/tasks"
              className="flex-1 rounded-xl bg-blue-600 px-6 py-4 font-black"
            >
              ← Back to Tasks
            </Link>

            <Link
              href="/"
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-6 py-4 font-black"
            >
              Home
            </Link>

          </div>

        </div>

      </main>
    );
  }

  const taskIsOpen =
    !task.status ||
    task.status === "open";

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

          <div className="flex items-center gap-2">

            <Link
              href="/tasks"
              className="rounded-xl px-4 py-2 text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white"
            >
              ← All Tasks
            </Link>

            {user && (
              <Link
                href={
                  user.accountType === "client"
                    ? "/client"
                    : "/freelancer"
                }
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-black"
              >
                Dashboard
              </Link>
            )}

          </div>

        </div>

      </nav>

      {/* CONTENT */}

      <section className="mx-auto max-w-6xl px-6 py-10">

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

          {/* LEFT */}

          <div>

            <div className="flex flex-wrap gap-2">

              <span className="rounded-full bg-blue-500/10 px-4 py-2 text-xs font-black text-blue-400">
                {task.category}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-xs font-black ${
                  taskIsOpen
                    ? "bg-green-500/10 text-green-400"
                    : task.status === "assigned"
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-gray-500/10 text-gray-400"
                }`}
              >
                ●{" "}
                {taskIsOpen
                  ? "OPEN"
                  : task.status === "assigned"
                  ? "ASSIGNED"
                  : "COMPLETED"}
              </span>

            </div>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
              {task.title}
            </h1>

            {/* CLIENT */}

            <div className="mt-6 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-black">
                {(task.clientName || "C")
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>

                <p className="text-sm font-black">
                  {task.clientName}
                </p>

                <p className="text-xs text-gray-600">
                  Client
                </p>

              </div>

            </div>

            {/* DESCRIPTION */}

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">

              <h2 className="text-xl font-black">
                About this task
              </h2>

              <p className="mt-5 whitespace-pre-line text-sm leading-8 text-gray-400">
                {task.description}
              </p>

            </div>

            {/* TASK INFO */}

            <div className="mt-6 grid gap-4 sm:grid-cols-3">

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

                <p className="text-xs uppercase tracking-wider text-gray-600">
                  Budget
                </p>

                <p className="mt-2 text-2xl font-black">
                  ${Number(task.budget).toFixed(2)}
                </p>

                <p className="text-xs text-gray-600">
                  USD
                </p>

              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

                <p className="text-xs uppercase tracking-wider text-gray-600">
                  Deadline
                </p>

                <p className="mt-2 text-lg font-black">
                  {task.deadline}
                </p>

              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

                <p className="text-xs uppercase tracking-wider text-gray-600">
                  Proposals
                </p>

                <p className="mt-2 text-2xl font-black">
                  {Number(task.proposals || 0)}
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <div className="sticky top-28 rounded-3xl border border-white/10 bg-white/[0.04] p-7">

              {/* CLOSED TASK */}

              {!taskIsOpen && (
                <>

                  <div className="text-4xl">
                    🔒
                  </div>

                  <h2 className="mt-4 text-2xl font-black">
                    Task unavailable
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    This task is no longer accepting
                    new proposals.
                  </p>

                  <Link
                    href="/tasks"
                    className="mt-6 block rounded-xl bg-blue-600 py-4 text-center font-black"
                  >
                    Browse Other Tasks
                  </Link>

                </>
              )}

              {/* NOT LOGGED IN */}

              {taskIsOpen && !user && (
                <>

                  <div className="text-4xl">
                    🔐
                  </div>

                  <h2 className="mt-4 text-2xl font-black">
                    Ready to apply?
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Create a freelancer account
                    or log in to submit your proposal.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">

                    <Link
                      href="/login"
                      className="rounded-xl border border-white/10 py-4 text-center text-sm font-black"
                    >
                      Login
                    </Link>

                    <Link
                      href="/signup"
                      className="rounded-xl bg-blue-600 py-4 text-center text-sm font-black"
                    >
                      Join
                    </Link>

                  </div>

                </>
              )}

              {/* CLIENT */}

              {taskIsOpen &&
                user &&
                user.accountType === "client" && (
                  <>

                    <div className="text-4xl">
                      💼
                    </div>

                    <h2 className="mt-4 text-2xl font-black">
                      Client account
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      You're viewing a task as a
                      client. Freelancer accounts can
                      submit proposals.
                    </p>

                    <Link
                      href="/client"
                      className="mt-6 block rounded-xl bg-blue-600 py-4 text-center font-black"
                    >
                      Go to Client Dashboard
                    </Link>

                  </>
                )}

              {/* ALREADY APPLIED */}

              {taskIsOpen &&
                user &&
                user.accountType ===
                  "freelancer" &&
                alreadyApplied && (
                  <>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/10 text-2xl">
                      ✓
                    </div>

                    <h2 className="mt-5 text-2xl font-black">
                      Proposal submitted
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Your proposal has been sent
                      to the client. You cannot
                      submit another proposal for
                      this task.
                    </p>

                    <Link
                      href="/freelancer"
                      className="mt-6 block rounded-xl bg-blue-600 py-4 text-center font-black"
                    >
                      Go to Dashboard
                    </Link>

                  </>
                )}

              {/* PROPOSAL FORM */}

              {taskIsOpen &&
                user &&
                user.accountType ===
                  "freelancer" &&
                !alreadyApplied && (
                  <>

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-400">
                      Submit Proposal
                    </p>

                    <h2 className="mt-3 text-2xl font-black">
                      Make your offer
                    </h2>

                    <p className="mt-2 text-sm text-gray-600">
                      Client budget: $
                      {Number(task.budget).toFixed(
                        2
                      )}{" "}
                      USD
                    </p>

                    <form
                      onSubmit={submitProposal}
                      className="mt-7"
                    >

                      <label className="text-sm font-bold">
                        Your bid (USD)
                      </label>

                      <div className="mt-2 flex overflow-hidden rounded-xl border border-white/10 bg-black/20">

                        <span className="flex items-center px-4 text-gray-600">
                          $
                        </span>

                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={bid}
                          onChange={(e) =>
                            setBid(e.target.value)
                          }
                          placeholder={Number(
                            task.budget
                          ).toFixed(2)}
                          className="w-full bg-transparent px-2 py-4 outline-none"
                        />

                      </div>

                      <label className="mt-5 block text-sm font-bold">
                        Delivery time
                      </label>

                      <input
                        type="text"
                        value={deliveryTime}
                        onChange={(e) =>
                          setDeliveryTime(
                            e.target.value
                          )
                        }
                        placeholder="e.g. 2 days"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
                      />

                      <label className="mt-5 block text-sm font-bold">
                        Cover letter
                      </label>

                      <textarea
                        value={coverLetter}
                        onChange={(e) =>
                          setCoverLetter(
                            e.target.value
                          )
                        }
                        rows={6}
                        placeholder="Tell the client why you are the right person for this task..."
                        className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-sm leading-6 outline-none placeholder:text-gray-700 focus:border-blue-500"
                      />

                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-5 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-4 font-black disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {submitting
                          ? "Sending..."
                          : "Submit Proposal →"}
                      </button>

                    </form>

                  </>
                )}

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}