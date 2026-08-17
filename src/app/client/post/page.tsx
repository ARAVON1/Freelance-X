"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const categories = [
  "Translation",
  "Academic Writing",
  "Transcription",
  "Programming",
  "Engineering",
  "Data Entry",
  "Graphic Design",
  "Research",
];

export default function PostTaskPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Translation");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(false);

  function publishTask(e: React.FormEvent) {
    e.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !budget ||
      !deadline
    ) {
      alert("Please complete all required fields.");
      return;
    }

    if (Number(budget) <= 0) {
      alert("Budget must be greater than $0.");
      return;
    }

    setLoading(true);

    const existing = localStorage.getItem(
      "freelanceX_client_tasks"
    );

    const tasks = existing ? JSON.parse(existing) : [];

    const newTask = {
      id: Date.now().toString(),
      title,
      category,
      description,
      budget: Number(budget),
      deadline,
      skills: skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      status: "Published",
      createdAt: new Date().toISOString(),
    };

    tasks.unshift(newTask);

    localStorage.setItem(
      "freelanceX_client_tasks",
      JSON.stringify(tasks)
    );

    setTimeout(() => {
      setLoading(false);
      router.push("/client");
    }, 600);
  }

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* NAVBAR */}

      <nav className="border-b border-white/10">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-black"
          >
            Freelance<span className="text-blue-400">.X</span>
          </Link>

          <Link
            href="/client"
            className="text-sm text-gray-400 hover:text-white"
          >
            ← Client Dashboard
          </Link>

        </div>

      </nav>

      {/* CONTENT */}

      <section className="mx-auto max-w-4xl px-6 py-12">

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-400">
          Create Opportunity
        </p>

        <h1 className="mt-4 text-4xl font-black md:text-5xl">
          Post a task
        </h1>

        <p className="mt-4 max-w-2xl text-gray-500">
          Describe what you need and let skilled freelancers
          compete for your project.
        </p>

        <form
          onSubmit={publishTask}
          className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-10"
        >

          {/* TITLE */}

          <div>

            <label className="text-sm font-bold">
              Task title *
            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Translate my English document to Swahili"
              className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
            />

          </div>

          {/* CATEGORY */}

          <div className="mt-7">

            <label className="text-sm font-bold">
              Category *
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-3 w-full rounded-xl border border-white/10 bg-[#11121d] px-4 py-4 outline-none focus:border-blue-500"
            >

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

          </div>

          {/* DESCRIPTION */}

          <div className="mt-7">

            <label className="text-sm font-bold">
              Task description *
            </label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              rows={8}
              placeholder="Explain exactly what you need the freelancer to do..."
              className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-black/20 p-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
            />

            <p className="mt-2 text-xs text-gray-700">
              Be as specific as possible. Good descriptions
              attract better proposals.
            </p>

          </div>

          {/* BUDGET + DEADLINE */}

          <div className="mt-7 grid gap-5 md:grid-cols-2">

            <div>

              <label className="text-sm font-bold">
                Budget (USD) *
              </label>

              <div className="relative mt-3">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>

                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="25.00"
                  className="w-full rounded-xl border border-white/10 bg-black/20 py-4 pl-9 pr-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
                />

              </div>

            </div>

            <div>

              <label className="text-sm font-bold">
                Deadline *
              </label>

              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="e.g. 3 days"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

          </div>

          {/* SKILLS */}

          <div className="mt-7">

            <label className="text-sm font-bold">
              Required skills
            </label>

            <input
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g. Excel, English, Research"
              className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 outline-none placeholder:text-gray-700 focus:border-blue-500"
            />

            <p className="mt-2 text-xs text-gray-700">
              Separate skills with commas.
            </p>

          </div>

          {/* PREVIEW */}

          <div className="mt-8 rounded-2xl border border-blue-500/10 bg-blue-500/[0.04] p-5">

            <p className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Publishing information
            </p>

            <div className="mt-4 space-y-3 text-sm">

              <div className="flex justify-between">

                <span className="text-gray-500">
                  Category
                </span>

                <span className="font-bold">
                  {category}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-500">
                  Budget
                </span>

                <span className="font-black">
                  ${budget || "0.00"} USD
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-500">
                  Deadline
                </span>

                <span className="font-bold">
                  {deadline || "Not set"}
                </span>

              </div>

            </div>

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-4 font-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Publishing..."
              : "Publish Task →"}
          </button>

          <p className="mt-4 text-center text-xs text-gray-700">
            Your task will become visible to eligible freelancers
            after publishing.
          </p>

        </form>

      </section>

    </main>
  );
}