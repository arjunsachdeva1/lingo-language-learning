"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Medal,
  Star,
  Flame,
  Trophy,
  Crown,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";

import { api, Achievement } from "@/lib/api";

const icons = {
  star: Star,
  flame: Flame,
  trophy: Trophy,
  crown: Crown,
  medal: Medal,
};

const colors = [
  "#58cc02",
  "#ff9600",
  "#ffc800",
  "#a66cff",
  "#1cb0f6",
];

export default function AchievementsPage() {
  const router = useRouter();

  const [badges, setBadges] = useState<Achievement[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.getAchievements()
      .then(setBadges)
      .catch(() => setError(true));
  }, []);

  const earned = badges.filter((badge) => badge.earned).length;

  const progress = badges.length
    ? (earned / badges.length) * 100
    : 0;

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-8">

      <button
        onClick={() => router.push("/")}
        className="mb-8 flex items-center gap-2 font-black uppercase text-[#1cb0f6]"
      >
        <ArrowLeft />
        Back to Learn
      </button>

      {/* Header */}

      <div className="mb-8 text-center">

        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring" }}
          className="mx-auto mb-5 w-fit rounded-full bg-[#f2e5ff] p-7"
        >
          <Medal
            size={80}
            color="#a66cff"
            strokeWidth={2.5}
          />
        </motion.div>

        <h1 className="text-4xl font-black">
          Achievements
        </h1>

        <p className="mt-3 text-[#777]">
          Celebrate every milestone on your learning journey.
        </p>

      </div>

      {/* Overall progress */}

      <div className="card mb-8">

        <div className="mb-4 flex justify-between">

          <h2 className="font-black">
            Badges unlocked
          </h2>

          <span className="font-black text-[#a66cff]">
            {earned}/{badges.length}
          </span>

        </div>

        <div className="h-5 overflow-hidden rounded-full bg-[#e5e5e5]">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-full bg-[#a66cff]"
          />

        </div>

      </div>

      {error && (
        <p className="text-center text-red-500">
          Could not load achievements.
        </p>
      )}

      {!error && badges.length === 0 && (
        <p className="animate-pulse text-center text-[#777]">
          Loading achievements...
        </p>
      )}

      {/* Badge cards */}

      <div className="space-y-5">

        {badges.map((badge, index) => {
          const Icon =
            icons[badge.icon as keyof typeof icons] || Medal;

          const color = badge.earned
            ? colors[index % colors.length]
            : "#afafaf";

          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="flex items-center gap-5 rounded-3xl border-2 p-5"
              style={{
                borderColor: badge.earned
                  ? color
                  : "#e5e5e5",
                backgroundColor: badge.earned
                  ? `${color}0d`
                  : "#f7f7f7",
              }}
            >

              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: `${color}20`,
                }}
              >

                <Icon
                  size={42}
                  color={color}
                  strokeWidth={2.5}
                />

              </div>

              <div className="flex-1">

                <h2 className="text-xl font-black">
                  {badge.title}
                </h2>

                <p className="mt-1 text-sm text-[#777]">
                  {badge.description}
                </p>

                <p
                  className="mt-2 text-xs font-black uppercase tracking-wider"
                  style={{ color }}
                >
                  {badge.earned ? "Unlocked" : "Locked"}
                </p>

              </div>

              {badge.earned ? (
                <CheckCircle2
                  size={28}
                  color="#58cc02"
                  className="shrink-0"
                />
              ) : (
                <LockKeyhole
                  size={26}
                  color="#afafaf"
                  className="shrink-0"
                />
              )}

            </motion.div>
          );
        })}

      </div>

      <button
        onClick={() => router.push("/")}
        className="green-btn my-10 w-full"
      >
        Keep Learning
      </button>

    </main>
  );
}