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

type Project = {
  id: string;
  taskId: string;
  title: string;
  status: string;
  budget: number;
  freelancerId: string;
  freelancerName: string;
  freelancerEmail: string;
  clientEmail: string;
  clientName: string;
  createdAt: string;
  submission?: string;
  submittedAt?: string;
  revisionMessage?: string;
};

export default function ProjectPage() {
  const params = useParams();

  const [task, setTask] = useState<Task | null>(null);
  const [project, setProject] = useState<Project | null>(null);

  const [currentUser, setCurrentUser] = useState<any>(null);

  const [submission, setSubmission] = useState("");
  const [revisionMessage, setRevisionMessage] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [params.id]);

  function loadProject() {
    const taskId = String(params.id);

    const currentUserData =
      localStorage.getItem(
        "freelanceX_current_user"
      );

    if (currentUserData) {
      setCurrentUser(
        JSON.parse(currentUserData)
      );
    }

    const savedTasks =
      localStorage.getItem(
        "freelanceX_client_tasks"
      );

    const tasks: Task[] = savedTasks
      ? JSON.parse(savedTasks)
      : [];

    const foundTask = tasks.find(
      (item) => item.id === taskId
    );

    setTask(foundTask || null);

    if (!foundTask) {
      setLoading(false);
      return;
    }

    const savedProposals =
      localStorage.getItem(
        "freelanceX_proposals"
      );

    const proposals: Proposal[] =
      savedProposals
        ? JSON.parse(savedProposals)
        : [];

    const acceptedProposal =
      proposals.find(
        (proposal) =>
          proposal.taskId === taskId &&
          proposal.status === "Accepted"
      );

    if (!acceptedProposal) {
      setLoading(false);
      return;
    }

    const savedProjects =
      localStorage.getItem(
        "freelanceX_projects"
      );

    const projects: Project[] =
      savedProjects
        ? JSON.parse(savedProjects)
        : [];

    let existingProject =
      projects.find(
        (item) => item.taskId === taskId
      );

    if (!existingProject) {
      existingProject = {
        id: "project_" + Date.now(),
        taskId: taskId,
        title: foundTask.title,
        status: "In Progress",
        budget: foundTask.budget,
        freelancerId:
          acceptedProposal.freelancerId,
        freelancerName:
          acceptedProposal.freelancerName,
        freelancerEmail:
          acceptedProposal.freelancerEmail,
        clientEmail:
          currentUserData
            ? JSON.parse(currentUserData).email
            : "",
        clientName:
          currentUserData
            ? JSON.parse(currentUserData).name
            : "Client",
        createdAt:
          new Date().toISOString(),
      };

      projects.push(existingProject);

      localStorage.setItem(
        "freelanceX_projects",
        JSON.stringify(projects)
      );
    }

    setProject(existingProject);

    setSubmission(
      existingProject.submission || ""
    );

    setRevisionMessage(
      existingProject.revisionMessage || ""
    );

    setLoading(false);
  }

  function saveProject(updated: Project) {
    const saved =
      localStorage.getItem(
        "freelanceX_projects"
      );

    const projects: Project[] = saved
      ? JSON.parse(saved)
      : [];

    const updatedProjects =
      projects.map((item) =>
        item.id === updated.id
          ? updated
          : item
      );

    localStorage.setItem(
      "freelanceX_projects",
      JSON.stringify(updatedProjects)
    );

    setProject(updated);
  }

  function submitWork() {
    if (!project) return;

    if (!submission.trim()) {
      alert(
        "Please describe or submit your completed work."
      );
      return;
    }

    const updatedProject = {
      ...project,
      status: "Submitted",
      submission: submission.trim(),
      submittedAt:
        new Date().toISOString(),
    };

    saveProject(updatedProject);

    alert(
      "Your work has been submitted to the client."
    );
  }

  function requestRevision() {
    if (!project) return;

    if (!revisionMessage.trim()) {
      alert(
        "Please explain what needs to be revised."
      );
      return;
    }

    const updatedProject = {
      ...project,
      status: "Revision Requested",
      revisionMessage:
        revisionMessage.trim(),
    };

    saveProject(updatedProject);

    alert(
      "Revision request sent to the freelancer."
    );
  }

  function approveWork() {
    if (!project) return;

    const confirmed =
      window.confirm(
        "Approve this work and mark the project as completed?"
      );

    if (!confirmed) return;

    const updatedProject = {
      ...project,
      status: "Completed",
    };

    saveProject(updatedProject);

    alert(
      "Project completed successfully!"
    );
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] text-white">
        <div className="text-center">
          <div className="text-4xl">
            ⏳
          </div>

          <p className="mt-4 text-gray-500">
            Loading project...
          </p>
        </div>
      </main>
    );
  }

  if (!task || !project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] px-6 text-white">

        <div className="max-w-md text-center">

          <div className="text-6xl">
            🔒
          </div>

          <h1 className="mt-6 text-3xl font-black">
            Project unavailable
          </h1>

          <p className="mt-3 text-gray-500">
            This task has not been assigned to a
            freelancer yet.
          </p>

          <Link
            href="/client"
            className="mt-7 inline-block rounded-xl bg-blue-600 px-7 py-4 font-black"
          >
            ← Dashboard
          </Link>

        </div>

      </main>
    );
  }

  const isFreelancer =
    currentUser?.accountType ===
    "freelancer";

  const isClient =
    currentUser?.accountType ===
    "client";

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
            <span className="text-blue-400">
              .X
            </span>
          </Link>

          <Link
            href={
              isClient
                ? "/client"
                : "/freelancer"
            }
            className="text-sm font-bold text-gray-400 hover:text-white"
          >
            ← Dashboard
          </Link>

        </div>

      </nav>

      {/* CONTENT */}

      <section className="mx-auto max-w-6xl px-6 py-10">

        {/* HEADER */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">

          <div className="flex flex-col justify-between gap-6 md:flex-row">

            <div>

              <div className="flex flex-wrap gap-2">

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-black text-blue-400">
                  {task.category}
                </span>

                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-black text-green-400">
                  {project.status}
                </span>

              </div>

              <h1 className="mt-5 text-3xl font-black md:text-4xl">
                {project.title}
              </h1>

              <p className="mt-3 text-gray-500">
                Project workspace
              </p>

            </div>

            <div className="md:text-right">

              <p className="text-xs uppercase tracking-wider text-gray-600">
                Project Value
              </p>

              <p className="mt-2 text-4xl font-black">
                ${project.budget}
              </p>

              <p className="mt-1 text-xs text-gray-600">
                USD
              </p>

            </div>

          </div>

        </div>

        {/* PROGRESS */}

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6">

          <div className="grid gap-3 md:grid-cols-4">

            {[
              ["1", "Assigned"],
              ["2", "In Progress"],
              ["3", "Submitted"],
              ["4", "Completed"],
            ].map(
              ([number, label]) => {

                const active =
                  label ===
                    "Assigned" &&
                  [
                    "In Progress",
                    "Submitted",
                    "Revision Requested",
                    "Completed",
                  ].includes(
                    project.status
                  ) ||
                  label === project.status ||
                  (label ===
                    "In Progress" &&
                    project.status ===
                      "Submitted") ||
                  (label ===
                    "In Progress" &&
                    project.status ===
                      "Revision Requested") ||
                  (label ===
                    "Submitted" &&
                    project.status ===
                      "Completed");

                return (
                  <div
                    key={label}
                    className={`rounded-2xl border p-4 ${
                      active
                        ? "border-blue-500/30 bg-blue-500/10"
                        : "border-white/10 bg-black/20"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sm font-black">
                        {number}
                      </div>

                      <span className="text-sm font-bold">
                        {label}
                      </span>

                    </div>

                  </div>
                );
              }
            )}

          </div>

        </div>

        {/* PEOPLE */}

        <div className="mt-7 grid gap-5 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">

            <p className="text-xs font-black uppercase tracking-wider text-gray-600">
              Client
            </p>

            <div className="mt-5 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/20 font-black text-purple-400">
                {project.clientName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>

                <p className="font-black">
                  {project.clientName}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {project.clientEmail}
                </p>

              </div>

            </div>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">

            <p className="text-xs font-black uppercase tracking-wider text-gray-600">
              Freelancer
            </p>

            <div className="mt-5 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20 font-black text-blue-400">
                {project.freelancerName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>

                <p className="font-black">
                  {project.freelancerName}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {project.freelancerEmail}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* WORKSPACE */}

        <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_400px]">

          {/* MAIN */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">

            <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-400">
              Work Area
            </p>

            <h2 className="mt-3 text-2xl font-black">
              Project Delivery
            </h2>

            {/* FREELANCER */}

            {isFreelancer && (
              <div className="mt-7">

                {project.status ===
                  "Completed" && (

                  <div className="rounded-2xl border border-green-500/20 bg-green-500/[0.05] p-6">

                    <p className="font-black text-green-400">
                      ✓ Project completed
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      The client approved your work.
                    </p>

                  </div>

                )}

                {project.status !==
                  "Completed" && (

                  <>

                    {project.status ===
                      "Revision Requested" && (

                      <div className="mb-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/[0.05] p-5">

                        <p className="font-black text-yellow-400">
                          Revision requested
                        </p>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                          {project.revisionMessage}
                        </p>

                      </div>

                    )}

                    <label className="text-sm font-bold">
                      Submit your work
                    </label>

                    <textarea
                      value={submission}
                      onChange={(e) =>
                        setSubmission(
                          e.target.value
                        )
                      }
                      rows={12}
                      placeholder="Describe the completed work, provide links, delivery information or any other details the client needs..."
                      className="mt-3 w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-7 outline-none placeholder:text-gray-700 focus:border-blue-500"
                    />

                    <button
                      onClick={
                        submitWork
                      }
                      className="mt-5 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-4 font-black"
                    >
                      Submit Work →
                    </button>

                  </>

                )}

              </div>
            )}

            {/* CLIENT */}

            {isClient && (

              <div className="mt-7">

                {!project.submission ? (

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-7 text-center">

                    <div className="text-4xl">
                      ⏳
                    </div>

                    <h3 className="mt-4 font-black">
                      Waiting for delivery
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      The freelancer has not submitted
                      the completed work yet.
                    </p>

                  </div>

                ) : (

                  <>

                    <div className="rounded-2xl border border-white/10 bg-black/20 p-6">

                      <p className="text-xs font-black uppercase tracking-wider text-gray-600">
                        Freelancer Submission
                      </p>

                      <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-gray-400">
                        {project.submission}
                      </p>

                      {project.submittedAt && (
                        <p className="mt-5 text-xs text-gray-700">
                          Submitted{" "}
                          {new Date(
                            project.submittedAt
                          ).toLocaleString()}
                        </p>
                      )}

                    </div>

                    {project.status !==
                      "Completed" && (

                      <div className="mt-6">

                        <label className="text-sm font-bold">
                          Request revision
                        </label>

                        <textarea
                          value={
                            revisionMessage
                          }
                          onChange={(e) =>
                            setRevisionMessage(
                              e.target.value
                            )
                          }
                          rows={5}
                          placeholder="Explain what you would like the freelancer to change..."
                          className="mt-3 w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 outline-none placeholder:text-gray-700 focus:border-yellow-500"
                        />

                        <button
                          onClick={
                            requestRevision
                          }
                          className="mt-4 w-full rounded-xl border border-yellow-500/20 bg-yellow-500/10 py-4 font-black text-yellow-400 hover:bg-yellow-500/15"
                        >
                          Request Revision
                        </button>

                        <button
                          onClick={
                            approveWork
                          }
                          className="mt-3 w-full rounded-xl bg-green-600 py-4 font-black hover:bg-green-500"
                        >
                          ✓ Approve & Complete
                        </button>

                      </div>

                    )}

                  </>

                )}

              </div>
            )}

          </div>

          {/* SIDEBAR */}

          <div className="space-y-5">

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">

              <p className="text-xs font-black uppercase tracking-wider text-gray-600">
                Project Details
              </p>

              <div className="mt-6 space-y-5">

                <div className="flex justify-between gap-5">

                  <span className="text-sm text-gray-600">
                    Budget
                  </span>

                  <span className="font-black">
                    ${project.budget} USD
                  </span>

                </div>

                <div className="flex justify-between gap-5">

                  <span className="text-sm text-gray-600">
                    Deadline
                  </span>

                  <span className="text-sm font-bold">
                    {task.deadline}
                  </span>

                </div>

                <div className="flex justify-between gap-5">

                  <span className="text-sm text-gray-600">
                    Category
                  </span>

                  <span className="text-sm font-bold">
                    {task.category}
                  </span>

                </div>

                <div className="flex justify-between gap-5">

                  <span className="text-sm text-gray-600">
                    Status
                  </span>

                  <span className="text-sm font-bold text-blue-400">
                    {project.status}
                  </span>

                </div>

              </div>

            </div>

            <div className="rounded-3xl border border-blue-500/10 bg-blue-500/[0.03] p-7">

              <div className="text-3xl">
                🛡️
              </div>

              <h3 className="mt-4 font-black">
                Freelance.X Protection
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Project milestones and payments will be
                protected by the Freelance.X marketplace
                system.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}