"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Trophy, Zap, Flame, Heart, Medal } from "lucide-react";
import type { LessonResult as Result } from "@/lib/api";

interface Props {
  result: Result;
}

export default function LessonResult({ result }: Props) {
  const router = useRouter();

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: [
        "#58cc02",
        "#ffc800",
        "#1cb0f6",
        "#ff4b4b",
        "#ce82ff",
      ],
      disableForReducedMotion: true,
    });
  }, []);

  const stats = [
    {
      title: "Total XP earned",
      value: `+${result.xp_earned}`,
      color: "#ffc800",
      icon: Zap,
    },
    {
      title: "Day streak",
      value: result.streak,
      color: "#ff9600",
      icon: Flame,
    },
    {
      title: "Hearts left",
      value: result.hearts,
      color: "#ff4b4b",
      icon: Heart,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-10">

      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 150 }}
        className="mb-8"
      >
        <div className="rounded-full bg-[#fff6d9] p-10">
          <Trophy
            size={110}
            fill="#ffc800"
            color="#e6a800"
            strokeWidth={1.8}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <h1 className="text-4xl font-black text-[#58cc02]">
          Lesson complete!
        </h1>

        <p className="mt-3 text-lg text-[#777]">
          ¡Excelente! You&apos;re making great progress.
        </p>
      </motion.div>

      {/* Reward cards */}

      <div className="my-10 grid w-full max-w-xl grid-cols-3 gap-3">

        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.15 }}
              className="overflow-hidden rounded-2xl border-2"
              style={{ borderColor: stat.color }}
            >

              <div
                className="flex min-h-12 items-center justify-center p-2 text-center text-xs font-black uppercase text-white"
                style={{ backgroundColor: stat.color }}
              >
                {stat.title}
              </div>

              <div
                className="flex items-center justify-center gap-2 py-5 text-xl font-black"
                style={{ color: stat.color }}
              >
                <Icon
                  size={25}
                  fill={stat.color}
                  color={stat.color}
                />

                {stat.value}
              </div>

            </motion.div>
          );
        })}

      </div>

      {/* Daily goal */}

      <div className="card mb-8 w-full max-w-xl">

        <div className="mb-4 flex justify-between">
          <span className="font-black">
            {result.goal_completed
              ? "Daily goal achieved! 🎉"
              : "Daily goal"}
          </span>

          <span className="text-[#777]">
            {result.today_xp}/{result.daily_goal} XP
          </span>
        </div>

        <div className="h-5 overflow-hidden rounded-full bg-[#e5e5e5]">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min(
                (result.today_xp / result.daily_goal) * 100,
                100
              )}%`,
            }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-[#ffc800]"
          />
        </div>

      </div>

      {/* Achievement unlock */}

      {result.new_badges.map((badge) => (
        <motion.div
          key={badge}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="mb-6 flex w-full max-w-xl items-center gap-4 rounded-2xl border-2 border-[#ce82ff] bg-[#f5e8ff] p-5"
        >
          <Medal size={40} color="#a66cff" />

          <div>
            <p className="text-sm font-black uppercase text-[#a66cff]">
              Achievement unlocked
            </p>

            <h3 className="text-xl font-black">
              {badge}
            </h3>
          </div>
        </motion.div>
      ))}

      <button
        onClick={() => router.push("/")}
        className="green-btn w-full max-w-xl"
      >
        Continue
      </button>

    </div>
  );
}