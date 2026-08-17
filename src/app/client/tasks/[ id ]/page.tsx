"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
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
  freelancerId: string;
  freelancerName: string;
  freelancerEmail: string;
  proposal: string;
  status: string;
  submittedAt: string;
};

export default function ClientTaskPage() {
  const params = useParams();

  const [task, setTask] = useState<Task | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [params.id]);

  function loadData() {
    const taskId = String(params.id);

    const savedTasks = localStorage.getItem(
      "freelanceX_client_tasks"
    );

    const tasks: Task[] = savedTasks
      ? JSON.parse(savedTasks)
      : [];

    const foundTask = tasks.find(
      (item) => item.id === taskId
    );

    setTask(foundTask || null);

    const savedProposals = localStorage.getItem(
      "freelanceX_proposals"
    );

    const allProposals: Proposal[] = savedProposals
      ? JSON.parse(savedProposals)
      : [];

    setProposals(
      allProposals.filter(
        (proposal) => proposal.taskId === taskId
      )
    );

    setLoading(false);
  }

  function updateProposal(
    proposalId: number,
    newStatus: string
  ) {
    if (!task) return;

    const savedProposals = localStorage.getItem(
      "freelanceX_proposals"
    );

    const allProposals: Proposal[] = savedProposals
      ? JSON.parse(savedProposals)
      : [];

    const updatedProposals = allProposals.map(
      (proposal: Proposal) => {
        if (proposal.id === proposalId) {
          return {
            ...proposal,
            status: newStatus,
          };
        }

        return proposal;
      }
    );

    // If accepting, assign the freelancer
    if (newStatus === "Accepted") {
      const selected = allProposals.find(
        (proposal: Proposal) =>
          proposal.id === proposalId
      );

      if (selected) {
        const updatedTasks = JSON.parse(
          localStorage.getItem(
            "freelanceX_client_tasks"
          ) || "[]"
        ).map((item: Task) => {
          if (item.id === task.id) {
            return {
              ...item,
              status: "Assigned",
              assignedFreelancer:
                selected.freelancerId,
            };
          }

          return item;
        });

        localStorage.setItem(
          "freelanceX_client_tasks",
          JSON.stringify(updatedTasks)
        );

        // Automatically reject other proposals
        const finalProposals =
          updatedProposals.map((proposal: Proposal) => {
            if (
              proposal.taskId === task.id &&
              proposal.id !== proposalId &&
              proposal.status === "Pending"
            ) {
              return {
                ...proposal,
                status: "Rejected",
              };
            }

            return proposal;
          });

        localStorage.setItem(
          "freelanceX_proposals",
          JSON.stringify(finalProposals)
        );

        setProposals(
          finalProposals.filter(
            (proposal: Proposal) =>
              proposal.taskId === task.id
          )
        );

        setTask({
          ...task,
          status: "Assigned",
          assignedFreelancer:
            selected.freelancerId,
        });

        alert(
          `${selected.freelancerName} has been selected for this task.`
        );

        return;
      }
    }

    localStorage.setItem(
      "freelanceX_proposals",
      JSON.stringify(updatedProposals)
    );

    setProposals(
      updatedProposals.filter(
        (proposal: Proposal) =>
          proposal.taskId === task.id
      )
    );
  }

  function rejectProposal(proposalId: number) {
    updateProposal(proposalId, "Rejected");
  }

  function acceptProposal(proposalId: number) {
    const confirmed = window.confirm(
      "Accept this freelancer? Other pending proposals will automatically be rejected."
    );

    if (!confirmed) return;

    updateProposal(proposalId, "Accepted");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] text-white">
        <div className="text-center">
          <div className="text-4xl">⏳</div>
          <p className="mt-4 text-gray-500">
            Loading task...
          </p>
        </div>
      </main>
    );
  }

  if (!task) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] px-6 text-white">

        <div className="text-center">

          <div className="text-6xl">
            🔍
          </div>

          <h1 className="mt-6 text-3xl font-black">
            Task not found
          </h1>

          <p className="mt-3 text-gray-500">
            This task doesn't exist.
          </p>

          <Link
            href="/client"
            className="mt-7 inline-block rounded-xl bg-blue-600 px-7 py-4 font-black"
          >
            ← Client Dashboard
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* NAVBAR */}

      <nav className="border-b border-white/10 bg-[#070812]/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-black"
          >
            Freelance
            <span className="text-blue-400">.X</span>
          </Link>

          <Link
            href="/client"
            className="text-sm font-bold text-gray-400 hover:text-white"
          >
            ← Client Dashboard
          </Link>

        </div>

      </nav>

      {/* CONTENT */}

      <section className="mx-auto max-w-6xl px-6 py-10">

        {/* TASK HEADER */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">

          <div className="flex flex-col justify-between gap-6 md:flex-row">

            <div>

              <div className="flex flex-wrap gap-2">

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-black text-blue-400">
                  {task.category}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-black ${
                    task.status === "Assigned"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-yellow-500/10 text-yellow-400"
                  }`}
                >
                  {task.status}
                </span>

              </div>

              <h1 className="mt-5 text-3xl font-black md:text-4xl">
                {task.title}
              </h1>

              <p className="mt-4 max-w-3xl leading-7 text-gray-500">
                {task.description}
              </p>

            </div>

            <div className="shrink-0 md:text-right">

              <p className="text-xs uppercase tracking-wider text-gray-600">
                Task Budget
              </p>

              <p className="mt-2 text-4xl font-black">
                ${task.budget}
              </p>

              <p className="mt-1 text-xs text-gray-600">
                USD · Fixed price
              </p>

            </div>

          </div>

          {/* DETAILS */}

          <div className="mt-8 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">

            <div>

              <p className="text-xs text-gray-600">
                Category
              </p>

              <p className="mt-2 font-bold">
                {task.category}
              </p>

            </div>

            <div>

              <p className="text-xs text-gray-600">
                Deadline
              </p>

              <p className="mt-2 font-bold">
                {task.deadline}
              </p>

            </div>

            <div>

              <p className="text-xs text-gray-600">
                Proposals
              </p>

              <p className="mt-2 font-bold">
                {proposals.length}
              </p>

            </div>

          </div>

        </div>

        {/* PROPOSALS */}

        <div className="mt-12">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
                Applications
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Freelancer Proposals
              </h2>

            </div>

            <span className="rounded-full bg-white/[0.04] px-4 py-2 text-sm text-gray-500">
              {proposals.length} total
            </span>

          </div>

          {proposals.length === 0 ? (

            <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.03] py-20 text-center">

              <div className="text-5xl">
                📨
              </div>

              <h3 className="mt-5 text-xl font-black">
                No proposals yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-600">
                Freelancers will appear here when they apply
                for your task.
              </p>

              <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-blue-500/30" />

            </div>

          ) : (

            <div className="mt-7 space-y-5">

              {proposals.map((proposal) => (

                <div
                  key={proposal.id}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
                >

                  {/* FREELANCER */}

                  <div className="flex flex-col justify-between gap-5 md:flex-row">

                    <div className="flex gap-4">

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-black">
                        {proposal.freelancerName
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>

                        <h3 className="text-xl font-black">
                          {proposal.freelancerName}
                        </h3>

                        <p className="mt-1 text-sm text-gray-600">
                          {proposal.freelancerEmail}
                        </p>

                        <p className="mt-2 text-xs text-gray-700">
                          Applied{" "}
                          {new Date(
                            proposal.submittedAt
                          ).toLocaleString()}
                        </p>

                      </div>

                    </div>

                    {/* STATUS */}

                    <div>

                      <span
                        className={`rounded-full border px-4 py-2 text-xs font-black ${
                          proposal.status === "Accepted"
                            ? "border-green-500/20 bg-green-500/10 text-green-400"
                            : proposal.status === "Rejected"
                            ? "border-red-500/20 bg-red-500/10 text-red-400"
                            : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                        }`}
                      >
                        {proposal.status}
                      </span>

                    </div>

                  </div>

                  {/* PROPOSAL TEXT */}

                  <div className="mt-7 rounded-2xl border border-white/10 bg-black/20 p-6">

                    <p className="text-xs font-black uppercase tracking-wider text-gray-600">
                      Freelancer's Proposal
                    </p>

                    <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-gray-400">
                      {proposal.proposal}
                    </p>

                  </div>

                  {/* ACTIONS */}

                  {proposal.status === "Pending" &&
                    task.status !== "Assigned" && (

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">

                        <button
                          onClick={() =>
                            rejectProposal(
                              proposal.id
                            )
                          }
                          className="rounded-xl border border-red-500/20 bg-red-500/5 px-6 py-3 text-sm font-black text-red-400 transition hover:bg-red-500/10"
                        >
                          Reject
                        </button>

                        <button
                          onClick={() =>
                            acceptProposal(
                              proposal.id
                            )
                          }
                          className="rounded-xl bg-green-600 px-6 py-3 text-sm font-black transition hover:bg-green-500"
                        >
                          ✓ Accept Freelancer
                        </button>

                      </div>

                    )}

                  {proposal.status === "Accepted" && (

                    <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/[0.05] p-5">

                      <p className="font-black text-green-400">
                        ✓ Freelancer selected
                      </p>

                      <p className="mt-1 text-sm text-gray-600">
                        This freelancer has been assigned to your
                        task.
                      </p>

                    </div>

                  )}

                </div>

              ))}

            </div>

          )}

        </div>

        {/* NEXT STEP PREVIEW */}

        {task.status === "Assigned" && (

          <div className="mt-10 rounded-3xl border border-green-500/20 bg-green-500/[0.04] p-7">

            <p className="text-sm font-black uppercase tracking-wider text-green-400">
              Project ready
            </p>

            <h2 className="mt-3 text-2xl font-black">
              Your freelancer has been selected.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
              The next stage will allow the client and freelancer
              to manage the project, submit work, review delivery
              and complete payment.
            </p>

          </div>

        )}

      </section>

    </main>
  );
}