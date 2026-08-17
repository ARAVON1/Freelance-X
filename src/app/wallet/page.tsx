"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  password?: string;
  accountType: "freelancer" | "client";
  balance: number;
  referralCode: string;
  referredBy: string | null;
  joinedAt: string;
};

type Wallet = {
  balance: number;
  totalEarned: number;
  totalSpent: number;
  referralEarnings: number;
};

type Referral = {
  id: string;
  referrerId: string;
  referrerName: string;
  referredUserId: string;
  referredUserName: string;
  referredUserEmail: string;
  referralCode: string;
  status: string;
  packagePurchased: string | null;
  reward: number;
  createdAt: string;
};

const PACKAGES = [
  {
    name: "Starter",
    price: 3,
    reward: 1.5,
    description: "For small and simple tasks",
    tasks: [
      "Translation",
      "Data Entry",
      "Transcription",
    ],
  },
  {
    name: "Professional",
    price: 10,
    reward: 5,
    description: "For medium-level freelance tasks",
    tasks: [
      "Translation",
      "Data Entry",
      "Transcription",
      "Academic Writing",
      "Content Writing",
      "Research",
    ],
  },
  {
    name: "Premium",
    price: 25,
    reward: 12.5,
    description: "For high-value professional work",
    tasks: [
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
];

export default function WalletPage() {
  const [user, setUser] = useState<User | null>(null);

  const [wallet, setWallet] = useState<Wallet>({
    balance: 0,
    totalEarned: 0,
    totalSpent: 0,
    referralEarnings: 0,
  });

  const [referralCode, setReferralCode] =
    useState("");

  const [activePackage, setActivePackage] =
    useState<string | null>(null);

  const [referralCount, setReferralCount] =
    useState(0);

  useEffect(() => {
    loadWallet();
  }, []);

  function loadWallet() {
    const savedUser = localStorage.getItem(
      "freelanceX_current_user"
    );

    if (!savedUser) return;

    const currentUser: User =
      JSON.parse(savedUser);

    setUser(currentUser);

    // -------------------------
    // WALLET
    // -------------------------

    const walletKey =
      "freelanceX_wallet_" +
      currentUser.id;

    const savedWallet =
      localStorage.getItem(walletKey);

    if (savedWallet) {
      setWallet(JSON.parse(savedWallet));
    } else {
      const newWallet: Wallet = {
        balance: 0,
        totalEarned: 0,
        totalSpent: 0,
        referralEarnings: 0,
      };

      localStorage.setItem(
        walletKey,
        JSON.stringify(newWallet)
      );

      setWallet(newWallet);
    }

    // -------------------------
    // PACKAGE
    // -------------------------

    const savedPackage =
      localStorage.getItem(
        "freelanceX_package_" +
          currentUser.id
      );

    if (savedPackage) {
      setActivePackage(savedPackage);
    }

    // -------------------------
    // REFERRAL CODE
    // -------------------------

    const referralKey =
      "freelanceX_referral_" +
      currentUser.id;

    const savedReferral =
      localStorage.getItem(referralKey);

    if (savedReferral) {
      setReferralCode(savedReferral);
    } else if (currentUser.referralCode) {
      setReferralCode(
        currentUser.referralCode
      );
    }

    // -------------------------
    // REFERRAL COUNT
    // -------------------------

    const savedReferrals =
      localStorage.getItem(
        "freelanceX_referrals"
      );

    if (savedReferrals) {
      const referrals: Referral[] =
        JSON.parse(savedReferrals);

      const myReferrals =
        referrals.filter(
          (referral) =>
            referral.referrerId ===
            currentUser.id
        );

      setReferralCount(
        myReferrals.length
      );
    }
  }

  function saveWallet(
    updatedWallet: Wallet
  ) {
    if (!user) return;

    localStorage.setItem(
      "freelanceX_wallet_" +
        user.id,
      JSON.stringify(updatedWallet)
    );

    setWallet(updatedWallet);
  }

  // =====================================================
  // DEMO DEPOSIT
  // =====================================================

  function simulateDeposit(
    amount: number
  ) {
    if (!user) return;

    const updatedWallet: Wallet = {
      ...wallet,
      balance:
        wallet.balance + amount,
    };

    saveWallet(updatedWallet);

    alert(
      `$${amount.toFixed(
        2
      )} USD added to your wallet.`
    );
  }

  // =====================================================
  // REFERRAL REWARD
  // =====================================================

  function processReferralReward(
    packageName: string,
    reward: number
  ) {
    if (!user) return;

    if (!user.referredBy) {
      return;
    }

    const referrerId =
      user.referredBy;

    // Get all users
    const savedUsers =
      localStorage.getItem(
        "freelanceX_users"
      );

    if (!savedUsers) return;

    const users: User[] =
      JSON.parse(savedUsers);

    const referrerIndex =
      users.findIndex(
        (u) =>
          u.id === referrerId
      );

    if (referrerIndex === -1) {
      return;
    }

    // --------------------------------
    // IMPORTANT:
    // Prevent duplicate reward
    // --------------------------------

    const savedReferrals =
      localStorage.getItem(
        "freelanceX_referrals"
      );

    const referrals: Referral[] =
      savedReferrals
        ? JSON.parse(savedReferrals)
        : [];

    const referralIndex =
      referrals.findIndex(
        (referral) =>
          referral.referrerId ===
            referrerId &&
          referral.referredUserId ===
            user.id
      );

    if (referralIndex === -1) {
      return;
    }

    // Don't pay twice
    if (
      referrals[referralIndex]
        .packagePurchased
    ) {
      return;
    }

    // --------------------------------
    // UPDATE REFERRER WALLET
    // --------------------------------

    const referrerWalletKey =
      "freelanceX_wallet_" +
      referrerId;

    const savedReferrerWallet =
      localStorage.getItem(
        referrerWalletKey
      );

    const referrerWallet: Wallet =
      savedReferrerWallet
        ? JSON.parse(
            savedReferrerWallet
          )
        : {
            balance: 0,
            totalEarned: 0,
            totalSpent: 0,
            referralEarnings: 0,
          };

    const updatedReferrerWallet: Wallet =
      {
        ...referrerWallet,

        balance:
          referrerWallet.balance +
          reward,

        totalEarned:
          referrerWallet.totalEarned +
          reward,

        referralEarnings:
          referrerWallet.referralEarnings +
          reward,
      };

    localStorage.setItem(
      referrerWalletKey,
      JSON.stringify(
        updatedReferrerWallet
      )
    );

    // --------------------------------
    // UPDATE REFERRAL RECORD
    // --------------------------------

    referrals[referralIndex] = {
      ...referrals[referralIndex],

      status: "Reward Paid",

      packagePurchased:
        packageName,

      reward: reward,
    };

    localStorage.setItem(
      "freelanceX_referrals",
      JSON.stringify(
        referrals
      )
    );

    // --------------------------------
    // UPDATE REFERRER USER BALANCE
    // --------------------------------

    users[referrerIndex] = {
      ...users[referrerIndex],

      balance:
        (users[referrerIndex].balance ||
          0) + reward,
    };

    localStorage.setItem(
      "freelanceX_users",
      JSON.stringify(users)
    );
  }

  // =====================================================
  // ACTIVATE PACKAGE
  // =====================================================

  function activatePackage(
    packageName: string,
    price: number,
    reward: number
  ) {
    if (!user) {
      alert(
        "Please login first."
      );
      return;
    }

    // --------------------------------
    // SAME PACKAGE CHECK
    // --------------------------------

    if (
      activePackage ===
      packageName
    ) {
      alert(
        "You already have this package active."
      );
      return;
    }

    // --------------------------------
    // BALANCE CHECK
    // --------------------------------

    if (
      wallet.balance <
      price
    ) {
      alert(
        `You need $${price.toFixed(
          2
        )} USD in your wallet.\n\nCurrent balance: $${wallet.balance.toFixed(
          2
        )}`
      );

      return;
    }

    // --------------------------------
    // REMOVE PACKAGE PRICE
    // --------------------------------

    const updatedWallet: Wallet =
      {
        ...wallet,

        balance:
          wallet.balance - price,

        totalSpent:
          wallet.totalSpent + price,
      };

    saveWallet(updatedWallet);

    // --------------------------------
    // SAVE ACTIVE PACKAGE
    // --------------------------------

    localStorage.setItem(
      "freelanceX_package_" +
        user.id,
      packageName
    );

    setActivePackage(
      packageName
    );

    // --------------------------------
    // PROCESS REFERRAL
    // --------------------------------

    if (user.referredBy) {
      processReferralReward(
        packageName,
        reward
      );
    }

    alert(
      `${packageName} package activated successfully!\n\n$${price.toFixed(
        2
      )} USD deducted from your wallet.` +
        (user.referredBy
          ? `\n\nYour referrer will receive a $${reward.toFixed(
              2
            )} reward.`
          : "")
    );
  }

  // =====================================================
  // COPY REFERRAL
  // =====================================================

  function copyReferral() {
    if (!referralCode) return;

    navigator.clipboard.writeText(
      referralCode
    );

    alert(
      "Referral code copied!"
    );
  }

  // =====================================================
  // LOGOUT
  // =====================================================

  function logout() {
    localStorage.removeItem(
      "freelanceX_current_user"
    );

    window.location.href =
      "/login";
  }

  // =====================================================
  // LOGIN CHECK
  // =====================================================

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070812] px-6 text-white">

        <div className="max-w-md text-center">

          <div className="text-6xl">
            🔐
          </div>

          <h1 className="mt-6 text-3xl font-black">
            Login Required
          </h1>

          <p className="mt-3 text-gray-500">
            Login to access your
            Freelance.X wallet.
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

      {/* =====================================
          NAVBAR
      ====================================== */}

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
              href={
                user.accountType ===
                "client"
                  ? "/client"
                  : "/freelancer"
              }
              className="rounded-xl px-4 py-2 text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white"
            >
              ← Dashboard
            </Link>

            <Link
              href="/wallet"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold"
            >
              💳 Wallet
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
            className="text-sm font-bold text-red-400 md:hidden"
          >
            Logout
          </button>

        </div>

      </nav>

      {/* =====================================
          MAIN
      ====================================== */}

      <section className="mx-auto max-w-7xl px-6 py-10">

        {/* HEADER */}

        <div>

          <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
            Financial Center
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            My Wallet
          </h1>

          <p className="mt-3 max-w-2xl text-gray-500">
            Manage your USD balance,
            packages, earnings and
            referral rewards.
          </p>

        </div>

        {/* =====================================
            STATISTICS
        ====================================== */}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-3xl border border-blue-500/20 bg-blue-500/[0.06] p-7">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Available Balance
            </p>

            <p className="mt-3 text-4xl font-black">
              ${wallet.balance.toFixed(2)}
            </p>

            <p className="mt-1 text-xs text-gray-600">
              USD
            </p>

          </div>

          <div className="rounded-3xl border border-green-500/10 bg-green-500/[0.04] p-7">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Total Earned
            </p>

            <p className="mt-3 text-3xl font-black text-green-400">
              ${wallet.totalEarned.toFixed(2)}
            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Total Spent
            </p>

            <p className="mt-3 text-3xl font-black">
              ${wallet.totalSpent.toFixed(2)}
            </p>

          </div>

          <div className="rounded-3xl border border-purple-500/20 bg-purple-500/[0.05] p-7">

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Referral Earnings
            </p>

            <p className="mt-3 text-3xl font-black text-purple-400">
              ${wallet.referralEarnings.toFixed(2)}
            </p>

            <p className="mt-1 text-xs text-gray-600">
              {referralCount} referrals
            </p>

          </div>

        </div>

        {/* =====================================
            ACTIVE PACKAGE
        ====================================== */}

        <div className="mt-8 rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-500/[0.08] to-blue-500/[0.05] p-7">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-black uppercase tracking-[0.2em] text-purple-400">
                Current Access
              </p>

              <h2 className="mt-3 text-2xl font-black">
                {activePackage ||
                  "No Package Active"}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {activePackage
                  ? "Your package determines the task categories available to you."
                  : "Choose a package below to unlock freelance tasks."}
              </p>

            </div>

            {activePackage && (

              <div className="rounded-2xl border border-green-500/20 bg-green-500/10 px-6 py-4 text-center">

                <p className="text-xs text-gray-600">
                  STATUS
                </p>

                <p className="mt-1 font-black text-green-400">
                  ✓ ACTIVE
                </p>

              </div>

            )}

          </div>

        </div>

        {/* =====================================
            DEMO DEPOSIT
        ====================================== */}

        <div className="mt-8 rounded-3xl border border-yellow-500/20 bg-yellow-500/[0.03] p-7">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <p className="font-black">
                Add USD to Wallet
              </p>

              <p className="mt-2 text-sm text-gray-600">
                Prototype mode. These buttons
                simulate deposits. Real payment
                processing comes later.
              </p>

            </div>

            <div className="flex flex-wrap gap-3">

              {[3, 10, 25, 50].map(
                (amount) => (

                  <button
                    key={amount}
                    onClick={() =>
                      simulateDeposit(
                        amount
                      )
                    }
                    className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-black hover:bg-white/10"
                  >
                    +${amount}
                  </button>

                )
              )}

            </div>

          </div>

        </div>

        {/* =====================================
            PACKAGES
        ====================================== */}

        <div className="mt-14">

          <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
            Task Access
          </p>

          <h2 className="mt-3 text-3xl font-black">
            Choose Your Package
          </h2>

          <p className="mt-3 max-w-2xl text-gray-500">
            Unlock more valuable freelance
            opportunities with higher packages.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">

            {PACKAGES.map(
              (pack, index) => {

                const isActive =
                  activePackage ===
                  pack.name;

                return (

                  <div
                    key={pack.name}
                    className={`relative rounded-3xl border p-7 ${
                      isActive
                        ? "border-green-500/30 bg-green-500/[0.04]"
                        : index === 1
                        ? "border-blue-500/30 bg-blue-500/[0.05]"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >

                    {index === 1 &&
                      !isActive && (

                        <span className="absolute right-6 top-6 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-black text-blue-400">
                          POPULAR
                        </span>

                      )}

                    {isActive && (

                      <span className="absolute right-6 top-6 rounded-full bg-green-500/10 px-3 py-1 text-xs font-black text-green-400">
                        ✓ ACTIVE
                      </span>

                    )}

                    <p className="text-sm font-bold text-gray-600">
                      PACKAGE
                    </p>

                    <h3 className="mt-3 text-2xl font-black">
                      {pack.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      {pack.description}
                    </p>

                    <div className="mt-7">

                      <span className="text-5xl font-black">
                        ${pack.price}
                      </span>

                      <span className="ml-2 text-sm text-gray-600">
                        USD
                      </span>

                    </div>

                    <div className="mt-7 space-y-3">

                      {pack.tasks.map(
                        (task) => (

                          <div
                            key={task}
                            className="flex items-center gap-3 text-sm text-gray-400"
                          >

                            <span className="text-green-400">
                              ✓
                            </span>

                            {task}

                          </div>

                        )
                      )}

                    </div>

                    <div className="mt-7 border-t border-white/10 pt-5">

                      <div className="flex justify-between text-sm">

                        <span className="text-gray-600">
                          Referrer earns
                        </span>

                        <span className="font-black text-purple-400">
                          ${pack.reward.toFixed(2)}
                        </span>

                      </div>

                    </div>

                    <button
                      disabled={isActive}
                      onClick={() =>
                        activatePackage(
                          pack.name,
                          pack.price,
                          pack.reward
                        )
                      }
                      className={`mt-6 w-full rounded-xl py-4 font-black ${
                        isActive
                          ? "cursor-not-allowed bg-green-500/10 text-green-400"
                          : "bg-white text-black hover:bg-gray-200"
                      }`}
                    >
                      {isActive
                        ? "✓ Package Active"
                        : `Activate for $${pack.price}`}
                    </button>

                  </div>

                );
              }
            )}

          </div>

        </div>

        {/* =====================================
            REFERRAL PROGRAM
        ====================================== */}

        <div className="mt-14 rounded-3xl border border-purple-500/20 bg-purple-500/[0.04] p-7 md:p-9">

          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-purple-400">
                Referral Program
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Invite Friends. Earn 50%.
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                Share your referral code.
                When someone you referred
                purchases their first eligible
                package, you receive 50% of
                that package price.
              </p>

              <div className="mt-7">

                <p className="text-xs font-black uppercase tracking-wider text-gray-600">
                  Your Referral Code
                </p>

                <div className="mt-3 flex gap-3">

                  <div className="flex flex-1 items-center rounded-xl border border-white/10 bg-black/20 px-5 font-black tracking-widest">
                    {referralCode}
                  </div>

                  <button
                    onClick={
                      copyReferral
                    }
                    className="rounded-xl bg-purple-600 px-6 font-black hover:bg-purple-500"
                  >
                    Copy
                  </button>

                </div>

              </div>

            </div>

            <div>

              <p className="font-black">
                Referral Rewards
              </p>

              <div className="mt-5 space-y-3">

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-5">

                  <div>

                    <p className="font-bold">
                      Starter
                    </p>

                    <p className="text-xs text-gray-600">
                      $3 × 50%
                    </p>

                  </div>

                  <p className="text-xl font-black text-green-400">
                    +$1.50
                  </p>

                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-5">

                  <div>

                    <p className="font-bold">
                      Professional
                    </p>

                    <p className="text-xs text-gray-600">
                      $10 × 50%
                    </p>

                  </div>

                  <p className="text-xl font-black text-green-400">
                    +$5.00
                  </p>

                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-5">

                  <div>

                    <p className="font-bold">
                      Premium
                    </p>

                    <p className="text-xs text-gray-600">
                      $25 × 50%
                    </p>

                  </div>

                  <p className="text-xl font-black text-green-400">
                    +$12.50
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          FOOTER
      ====================================== */}

      <footer className="mt-16 border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-10 text-center">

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

      </footer>

    </main>
  );
}