"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Flame,
  Zap,
  Heart,
  Gem,
  BookOpen,
  Medal,
  Trophy,
  ChevronRight,
} from "lucide-react";

import { api, Profile, Achievement } from "@/lib/api";

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<Profile | null>(null);
  const [badges, setBadges] = useState<Achievement[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([api.getProfile(), api.getAchievements()])
      .then(([profile, achievements]) => {
        setUser(profile);
        setBadges(achievements);
      })
      .catch(() => setError(true));
  }, []);

  if (error) {
    return (
      <div className="p-10 text-center text-red-500">
        Unable to load profile.
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="animate-pulse text-2xl font-black text-[#58cc02]">
          Loading profile...
        </p>
      </div>
    );
  }

  const earned = badges.filter((badge) => badge.earned);

  const stats = [
    {
      name: "Day streak",
      value: user.streak,
      icon: Flame,
      color: "#ff9600",
    },
    {
      name: "Total XP",
      value: user.xp,
      icon: Zap,
      color: "#ffc800",
    },
    {
      name: "Hearts",
      value: user.hearts,
      icon: Heart,
      color: "#ff4b4b",
    },
    {
      name: "Gems",
      value: user.gems,
      icon: Gem,
      color: "#1cb0f6",
    },
    {
      name: "Lessons completed",
      value: user.completed_lessons,
      icon: BookOpen,
      color: "#58cc02",
    },
    {
      name: "Achievements",
      value: `${earned.length}/${badges.length}`,
      icon: Medal,
      color: "#a66cff",
    },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-8">

      <button
        onClick={() => router.push("/")}
        className="mb-7 flex items-center gap-2 font-black uppercase text-[#1cb0f6]"
      >
        <ArrowLeft />
        Back to Learn
      </button>

      {/* Profile banner */}

      <div className="relative mb-20 h-44 rounded-3xl bg-gradient-to-r from-[#58cc02] to-[#89e219]">

        <div className="absolute right-8 top-8 text-6xl">
          🇪🇸
        </div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -bottom-14 left-7 flex h-32 w-32 items-center justify-center rounded-full border-8 border-white bg-[#1cb0f6] text-6xl font-black text-white"
        >
          {user.name.charAt(0)}
        </motion.div>

      </div>

      <h1 className="text-3xl font-black">
        {user.name}
      </h1>

      <p className="mt-1 text-lg text-[#afafaf]">
        @{user.username}
      </p>

      <p className="mt-4 text-[#777]">
        🇪🇸 Learning Spanish
      </p>

      <hr className="my-8 border-[#e5e5e5]" />

      {/* Statistics */}

      <h2 className="mb-5 text-2xl font-black">
        Statistics
      </h2>

      <div className="grid grid-cols-2 gap-4">

        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="flex items-center gap-4 rounded-2xl border-2 border-[#e5e5e5] p-4 sm:p-6"
            >

              <Icon
                size={35}
                color={stat.color}
                strokeWidth={2.7}
                className="shrink-0"
              />

              <div>
                <h3 className="text-xl font-black">
                  {stat.value}
                </h3>

                <p className="text-sm font-bold text-[#afafaf]">
                  {stat.name}
                </p>
              </div>

            </motion.div>
          );
        })}

      </div>

      {/* Daily goal */}

      <div className="card mt-8">

        <div className="mb-4 flex justify-between">
          <h2 className="text-xl font-black">
            Daily goal
          </h2>

          <p className="text-[#777]">
            {user.today_xp}/{user.daily_goal} XP
          </p>
        </div>

        <div className="h-5 overflow-hidden rounded-full bg-[#e5e5e5]">

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min(
                (user.today_xp / user.daily_goal) * 100,
                100
              )}%`,
            }}
            transition={{ duration: 0.7 }}
            className="h-full rounded-full bg-[#ffc800]"
          />

        </div>
      </div>

      {/* Earned achievements */}

      <div className="mb-5 mt-10 flex items-center justify-between">
        <h2 className="text-2xl font-black">
          Achievements
        </h2>

        <button
          onClick={() => router.push("/achievements")}
          className="flex items-center font-black uppercase text-[#1cb0f6]"
        >
          View all
          <ChevronRight />
        </button>
      </div>

      <div className="space-y-4">

        {earned.map((badge) => (
          <div
            key={badge.id}
            className="card flex items-center gap-5"
          >
            <Trophy
              size={40}
              color="#ffc800"
              fill="#ffc800"
            />

            <div>
              <h3 className="text-lg font-black">
                {badge.title}
              </h3>

              <p className="text-sm text-[#777]">
                {badge.description}
              </p>
            </div>
          </div>
        ))}

      </div>

      <button
        onClick={() => router.push("/")}
        className="green-btn my-10 w-full"
      >
        Continue Learning
      </button>

    </main>
  );
}