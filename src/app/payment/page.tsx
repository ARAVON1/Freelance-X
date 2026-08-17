"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const packageName =
    searchParams.get("package") || "Starter";

  const price =
    Number(searchParams.get("price")) || 3;

  const [method, setMethod] =
    useState<"mpesa" | "card">("mpesa");

  const [phone, setPhone] = useState("");
  const [referral, setReferral] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(
      "freelanceX_signup"
    );

    if (!saved) {
      router.push("/register");
      return;
    }

    try {
      const data = JSON.parse(saved);

      setReferral(data.referral || "");
    } catch {
      localStorage.removeItem(
        "freelanceX_signup"
      );

      router.push("/register");
    }
  }, [router]);

  const referralReward = price * 0.5;

  function startPayment(e: React.FormEvent) {
    e.preventDefault();

    if (
      method === "mpesa" &&
      phone.trim() === ""
    ) {
      alert(
        "Please enter your M-Pesa phone number."
      );

      return;
    }

    setLoading(true);

    const saved = localStorage.getItem(
      "freelanceX_signup"
    );

    if (!saved) {
      router.push("/register");
      return;
    }

    let data;

    try {
      data = JSON.parse(saved);
    } catch {
      alert(
        "Your registration information could not be loaded."
      );

      setLoading(false);
      router.push("/register");
      return;
    }

    localStorage.setItem(
      "freelanceX_pending_payment",
      JSON.stringify({
        ...data,
        package: packageName,
        price,
        paymentMethod: method,
        phone,
        referral,
        status: "payment_pending",
      })
    );

    setTimeout(() => {
      setLoading(false);

      router.push(
        `/payment/pending?package=${encodeURIComponent(
          packageName
        )}&price=${price}`
      );
    }, 800);
  }

  return (
    <main className="min-h-screen bg-[#070812] text-white">

      {/* NAVBAR */}

      <nav className="border-b border-white/10">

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

          <span className="text-sm text-gray-500">
            Secure Checkout
          </span>

        </div>

      </nav>

      {/* CONTENT */}

      <section className="px-6 py-14">

        <div className="mx-auto max-w-5xl">

          {/* PROGRESS */}

          <div className="mb-12 flex items-center justify-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold">
              ✓
            </div>

            <div className="h-px w-16 bg-blue-600" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold">
              ✓
            </div>

            <div className="h-px w-16 bg-blue-600" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold">
              3
            </div>

          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

            {/* PAYMENT */}

            <form
              onSubmit={startPayment}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:p-9"
            >

              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
                Payment
              </p>

              <h1 className="mt-4 text-4xl font-black">
                Complete your payment
              </h1>

              <p className="mt-3 text-gray-500">
                Your account will be activated after
                your payment is successfully confirmed.
              </p>

              {/* METHODS */}

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                <button
                  type="button"
                  onClick={() =>
                    setMethod("mpesa")
                  }
                  className={`rounded-2xl border p-5 text-left transition ${
                    method === "mpesa"
                      ? "border-green-500 bg-green-500/10"
                      : "border-white/10 bg-black/20"
                  }`}
                >

                  <div className="text-3xl">
                    📱
                  </div>

                  <p className="mt-3 font-bold">
                    M-Pesa
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Recommended for Kenya
                  </p>

                </button>

                <button
                  type="button"
                  onClick={() =>
                    setMethod("card")
                  }
                  className={`rounded-2xl border p-5 text-left transition ${
                    method === "card"
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-white/10 bg-black/20"
                  }`}
                >

                  <div className="text-3xl">
                    💳
                  </div>

                  <p className="mt-3 font-bold">
                    Card
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Visa / Mastercard
                  </p>

                </button>

              </div>

              {/* MPESA */}

              {method === "mpesa" && (

                <div className="mt-7">

                  <label className="text-sm font-semibold">
                    M-Pesa phone number
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    placeholder="07XXXXXXXX"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 outline-none placeholder:text-gray-600 focus:border-green-500"
                  />

                  <div className="mt-4 rounded-xl bg-green-500/[0.05] p-4">

                    <p className="text-sm font-semibold text-green-400">
                      📱 How it will work
                    </p>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Once the real payment gateway
                      is connected, Freelance.X will
                      send a payment request to this
                      number.
                    </p>

                  </div>

                </div>

              )}

              {/* CARD */}

              {method === "card" && (

                <div className="mt-7 rounded-2xl border border-white/10 bg-black/20 p-5">

                  <p className="font-semibold">
                    💳 Card payment
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Secure card processing will be
                    connected to the payment provider
                    in the next stage.
                  </p>

                </div>

              )}

              {/* REFERRAL */}

              {referral && (

                <div className="mt-7 rounded-2xl border border-purple-500/20 bg-purple-500/[0.05] p-5">

                  <div className="flex justify-between">

                    <div>

                      <p className="font-bold">
                        🎁 Referral applied
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {referral}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-xs text-gray-500">
                        Referrer reward
                      </p>

                      <p className="font-black text-green-400">
                        ${referralReward.toFixed(2)}
                      </p>

                    </div>

                  </div>

                </div>

              )}

              {/* BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="mt-8 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-4 font-black transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Preparing payment..."
                  : `Continue — Pay $${price.toFixed(
                      2
                    )} USD`}
              </button>

              <p className="mt-5 text-center text-xs leading-5 text-gray-600">
                Your account is not activated until
                payment is confirmed.
              </p>

            </form>

            {/* ORDER SUMMARY */}

            <aside className="h-fit rounded-3xl border border-white/10 bg-white/[0.04] p-7">

              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Order summary
              </p>

              <div className="mt-6">

                <h2 className="text-3xl font-black">
                  {packageName}
                </h2>

                <p className="mt-2 text-gray-500">
                  Freelancer task access
                </p>

              </div>

              <div className="my-7 h-px bg-white/10" />

              <div className="space-y-4 text-sm">

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Package
                  </span>

                  <span>
                    ${price.toFixed(2)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Payment
                  </span>

                  <span>
                    One-time
                  </span>

                </div>

              </div>

              <div className="my-7 h-px bg-white/10" />

              <div className="flex items-center justify-between">

                <span className="font-bold">
                  Total
                </span>

                <span className="text-3xl font-black">
                  ${price.toFixed(2)}
                </span>

              </div>

              <div className="mt-7 rounded-2xl bg-black/20 p-4">

                <p className="text-sm font-semibold">
                  🔒 Secure checkout
                </p>

                <p className="mt-2 text-xs leading-5 text-gray-600">
                  Payment confirmation will be
                  required before your task access
                  is activated.
                </p>

              </div>

            </aside>

          </div>

        </div>

      </section>

    </main>
  );
}

/*
  Next.js 16 requires useSearchParams()
  to be rendered inside a Suspense boundary.
*/

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#070812] text-white">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-blue-500" />

            <p className="mt-5 text-sm text-gray-500">
              Loading secure checkout...
            </p>
          </div>
        </main>
      }
    >
      <PaymentContent />
    </Suspense>
  );
}