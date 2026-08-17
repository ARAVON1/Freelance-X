"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

type AccountType = "freelancer" | "client";

type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  accountType: AccountType;
  balance: number;
  referralCode: string;
  referredBy: string | null;
  joinedAt: string;
};

export default function SignupPage() {
  const router = useRouter();

  const [accountType, setAccountType] =
    useState<AccountType>("freelancer");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [referralInput, setReferralInput] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [referralMessage, setReferralMessage] =
    useState("");

  const [referralValid, setReferralValid] =
    useState<boolean | null>(null);

  function checkReferralCode(code: string) {
    const cleanCode = code
      .trim()
      .toUpperCase();

    if (!cleanCode) {
      setReferralValid(null);
      setReferralMessage("");
      return;
    }

    const existingUsers =
      localStorage.getItem(
        "freelanceX_users"
      );

    const users: User[] = existingUsers
      ? JSON.parse(existingUsers)
      : [];

    const referrer = users.find(
      (user) =>
        user.referralCode.toUpperCase() ===
        cleanCode
    );

    if (referrer) {
      setReferralValid(true);

      setReferralMessage(
        `✓ Referral code belongs to ${referrer.name}`
      );
    } else {
      setReferralValid(false);

      setReferralMessage(
        "✕ Referral code not found"
      );
    }
  }

  function generateReferralCode(
    userName: string
  ) {
    const prefix =
      userName
        .replace(/[^a-zA-Z]/g, "")
        .substring(0, 4)
        .toUpperCase() || "USER";

    const randomNumber =
      Math.floor(
        1000 + Math.random() * 9000
      );

    return `FX-${prefix}-${randomNumber}`;
  }

  function handleSignup(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      alert(
        "Please fill in all required fields."
      );
      return;
    }

    if (password.length < 6) {
      alert(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      alert(
        "Passwords do not match."
      );
      return;
    }

    const cleanEmail =
      email.trim().toLowerCase();

    const cleanReferral =
      referralInput
        .trim()
        .toUpperCase();

    setLoading(true);

    const existingUsers =
      localStorage.getItem(
        "freelanceX_users"
      );

    const users: User[] =
      existingUsers
        ? JSON.parse(existingUsers)
        : [];

    // -----------------------------
    // CHECK EMAIL
    // -----------------------------

    const alreadyExists =
      users.some(
        (user) =>
          user.email.toLowerCase() ===
          cleanEmail
      );

    if (alreadyExists) {
      alert(
        "An account with this email already exists."
      );

      setLoading(false);
      return;
    }

    // -----------------------------
    // FIND REFERRER
    // -----------------------------

    let referrer: User | undefined;

    if (cleanReferral) {
      referrer = users.find(
        (user) =>
          user.referralCode.toUpperCase() ===
          cleanReferral
      );

      if (!referrer) {
        alert(
          "The referral code you entered does not exist."
        );

        setLoading(false);
        return;
      }
    }

    // -----------------------------
    // CREATE USER
    // -----------------------------

    const newUser: User = {
      id:
        Date.now().toString() +
        Math.random()
          .toString(36)
          .substring(2, 8),

      name: name.trim(),

      email: cleanEmail,

      password,

      accountType,

      balance: 0,

      referralCode:
        generateReferralCode(name),

      referredBy:
        referrer?.id || null,

      joinedAt:
        new Date().toISOString(),
    };

    // -----------------------------
    // SAVE USER
    // -----------------------------

    users.push(newUser);

    localStorage.setItem(
      "freelanceX_users",
      JSON.stringify(users)
    );

    // -----------------------------
    // CREATE WALLET
    // -----------------------------

    const wallet = {
      balance: 0,
      totalEarned: 0,
      totalSpent: 0,
      referralEarnings: 0,
    };

    localStorage.setItem(
      "freelanceX_wallet_" +
        newUser.id,
      JSON.stringify(wallet)
    );

    // -----------------------------
    // SAVE CURRENT USER
    // -----------------------------

    localStorage.setItem(
      "freelanceX_current_user",
      JSON.stringify(newUser)
    );

    // -----------------------------
    // COMPATIBILITY
    // -----------------------------

    localStorage.setItem(
      "freelanceX_signup",
      JSON.stringify({
        name: newUser.name,
        email: newUser.email,
        accountType:
          newUser.accountType,
      })
    );

    // -----------------------------
    // SAVE REFERRAL RELATIONSHIP
    // -----------------------------

    if (referrer) {
      const referralRecord = {
        id:
          Date.now().toString(),

        referrerId:
          referrer.id,

        referrerName:
          referrer.name,

        referredUserId:
          newUser.id,

        referredUserName:
          newUser.name,

        referredUserEmail:
          newUser.email,

        referralCode:
          referrer.referralCode,

        status:
          "Registered",

        packagePurchased:
          null,

        reward:
          0,

        createdAt:
          new Date().toISOString(),
      };

      const existingReferrals =
        localStorage.getItem(
          "freelanceX_referrals"
        );

      const referrals =
        existingReferrals
          ? JSON.parse(
              existingReferrals
            )
          : [];

      referrals.push(
        referralRecord
      );

      localStorage.setItem(
        "freelanceX_referrals",
        JSON.stringify(
          referrals
        )
      );
    }

    // -----------------------------
    // SUCCESS
    // -----------------------------

    setTimeout(() => {
      if (referrer) {
        alert(
          `Account created successfully!\n\nYou joined using ${referrer.name}'s referral code.`
        );
      } else {
        alert(
          "Account created successfully!"
        );
      }

      if (
        accountType ===
        "client"
      ) {
        router.push("/client");
      } else {
        router.push(
          "/freelancer"
        );
      }
    }, 500);
  }

  return (
    <main className="min-h-screen bg-[#070812] px-6 py-10 text-white">

      <div className="mx-auto max-w-md">

        {/* LOGO */}

        <div className="text-center">

          <Link
            href="/"
            className="text-3xl font-black"
          >
            Freelance
            <span className="text-blue-400">
              .X
            </span>
          </Link>

          <p className="mt-3 text-sm text-gray-600">
            Skills meet opportunity.
          </p>

        </div>

        {/* CARD */}

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">

          <h1 className="text-3xl font-black">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join Freelance.X and start
            earning.
          </p>

          {/* ACCOUNT TYPE */}

          <div className="mt-8">

            <label className="text-sm font-bold">
              I want to...
            </label>

            <div className="mt-3 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() =>
                  setAccountType(
                    "freelancer"
                  )
                }
                className={`rounded-2xl border p-5 text-left transition ${
                  accountType ===
                  "freelancer"
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-white/10 bg-black/20 hover:border-white/20"
                }`}
              >

                <div className="text-2xl">
                  💻
                </div>

                <p className="mt-3 font-black">
                  Find work
                </p>

                <p className="mt-1 text-xs text-gray-600">
                  Complete tasks and earn
                </p>

              </button>

              <button
                type="button"
                onClick={() =>
                  setAccountType(
                    "client"
                  )
                }
                className={`rounded-2xl border p-5 text-left transition ${
                  accountType ===
                  "client"
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-white/10 bg-black/20 hover:border-white/20"
                }`}
              >

                <div className="text-2xl">
                  💼
                </div>

                <p className="mt-3 font-black">
                  Hire talent
                </p>

                <p className="mt-1 text-xs text-gray-600">
                  Post tasks and hire
                </p>

              </button>

            </div>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSignup}
            className="mt-8"
          >

            {/* NAME */}

            <div>

              <label className="text-sm font-bold">
                Full name *
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                placeholder="Your full name"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

            {/* EMAIL */}

            <div className="mt-5">

              <label className="text-sm font-bold">
                Email address *
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                placeholder="you@example.com"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

            {/* PASSWORD */}

            <div className="mt-5">

              <label className="text-sm font-bold">
                Password *
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                placeholder="At least 6 characters"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

            {/* CONFIRM PASSWORD */}

            <div className="mt-5">

              <label className="text-sm font-bold">
                Confirm password *
              </label>

              <input
                type="password"
                value={
                  confirmPassword
                }
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                placeholder="Repeat your password"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none placeholder:text-gray-700 focus:border-blue-500"
              />

            </div>

            {/* REFERRAL */}

            <div className="mt-6 rounded-2xl border border-purple-500/20 bg-purple-500/[0.04] p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-xl">
                  🎁
                </div>

                <div>

                  <p className="font-black">
                    Have a referral code?
                  </p>

                  <p className="text-xs text-gray-600">
                    Optional
                  </p>

                </div>

              </div>

              <input
                type="text"
                value={
                  referralInput
                }
                onChange={(e) => {
                  const value =
                    e.target.value.toUpperCase();

                  setReferralInput(
                    value
                  );

                  if (!value.trim()) {
                    setReferralValid(
                      null
                    );
                    setReferralMessage(
                      ""
                    );
                  }
                }}
                onBlur={() =>
                  checkReferralCode(
                    referralInput
                  )
                }
                placeholder="e.g. FX-JOHN-1234"
                className={`mt-4 w-full rounded-xl border bg-black/20 px-4 py-4 uppercase tracking-wider text-white outline-none placeholder:text-gray-700 ${
                  referralValid === true
                    ? "border-green-500/50"
                    : referralValid ===
                      false
                    ? "border-red-500/50"
                    : "border-white/10"
                }`}
              />

              {referralMessage && (

                <p
                  className={`mt-2 text-xs font-bold ${
                    referralValid
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {referralMessage}
                </p>

              )}

              <p className="mt-3 text-xs leading-5 text-gray-600">
                If someone invited you,
                enter their code here.
                They can earn 50% of your
                eligible package purchase.
              </p>

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-4 font-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Creating account..."
                : "Create Account →"}
            </button>

          </form>

          {/* LOGIN */}

          <div className="mt-7 text-center">

            <p className="text-sm text-gray-600">
              Already have an account?
            </p>

            <Link
              href="/login"
              className="mt-2 inline-block text-sm font-black text-blue-400 hover:text-blue-300"
            >
              Log in →
            </Link>

          </div>

        </div>

        <p className="mt-7 text-center text-xs text-gray-700">
          By creating an account,
          you agree to use
          Freelance.X responsibly.
        </p>

      </div>

    </main>
  );
}