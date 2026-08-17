"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function PaymentPendingContent() {
  const searchParams = useSearchParams();

  const packageName =
    searchParams.get("package") || "Starter";

  const price =
    Number(searchParams.get("price")) || 3;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070812] px-6 text-white">

      <div className="w-full max-w-lg text-center">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-yellow-500/20 bg-yellow-500/10 text-5xl">
          ⏳
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
          Payment Pending
        </p>

        <h1 className="mt-4 text-4xl font-black">
          Waiting for payment
        </h1>

        <p className="mt-5 leading-7 text-gray-500">
          Your payment request has been prepared.
          Your Freelance.X account will only be
          activated after the payment provider
          confirms the transaction.
        </p>

        {/* PAYMENT SUMMARY */}

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-7">

          <div className="flex justify-between">

            <span className="text-gray-500">
              Package
            </span>

            <span className="font-bold">
              {packageName}
            </span>

          </div>

          <div className="mt-5 flex justify-between">

            <span className="text-gray-500">
              Amount
            </span>

            <span className="text-xl font-black">
              ${price.toFixed(2)} USD
            </span>

          </div>

          <div className="mt-5 flex justify-between">

            <span className="text-gray-500">
              Status
            </span>

            <span className="font-bold text-yellow-400">
              Pending
            </span>

          </div>

        </div>

        {/* ACTIONS */}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">

          <Link
            href="/packages"
            className="flex-1 rounded-xl border border-white/10 px-6 py-4 font-bold transition hover:bg-white/5"
          >
            Change Package
          </Link>

          <Link
            href="/"
            className="flex-1 rounded-xl bg-blue-600 px-6 py-4 font-bold transition hover:bg-blue-500"
          >
            Back Home
          </Link>

        </div>

        <p className="mt-8 text-xs leading-5 text-gray-700">
          Freelance.X will never activate an
          account based only on a client-side
          success message.
        </p>

      </div>

    </main>
  );
}

/*
  Next.js 16 requires useSearchParams()
  to be rendered inside a Suspense boundary.
*/

export default function PaymentPendingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#070812] text-white">
          <div className="text-center">

            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-blue-500" />

            <p className="mt-5 text-sm text-gray-500">
              Loading payment status...
            </p>

          </div>
        </main>
      }
    >
      <PaymentPendingContent />
    </Suspense>
  );
}