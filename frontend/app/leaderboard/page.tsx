"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trophy, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { api, LeaderboardUser } from "@/lib/api";

export default function Leaderboard() {
  const router = useRouter();

  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.getLeaderboard()
      .then(setUsers)
      .catch(() => setError(true));
  }, []);

  const colors = [
    "#58cc02",
    "#1cb0f6",
    "#ce82ff",
    "#ff9600",
    "#ff4b4b",
  ];

  const currentUser = users.find((user) => user.is_current_user);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-8">

      <button
        onClick={() => router.push("/")}
        className="mb-8 flex items-center gap-2 font-black uppercase text-[#1cb0f6]"
      >
        <ArrowLeft />
        Back to Learn
      </button>

      <div className="mb-10 text-center">

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
          className="mx-auto mb-5 w-fit rounded-full bg-[#fff5cf] p-7"
        >
          <Trophy
            size={75}
            color="#e6a800"
            fill="#ffc800"
          />
        </motion.div>

        <h1 className="text-4xl font-black">
          Leaderboard
        </h1>

        <p className="mt-3 text-[#777]">
          Earn XP, climb the ranks and keep learning!
        </p>

      </div>

      {currentUser && (
        <div className="mb-8 flex items-center justify-between rounded-3xl bg-[#1cb0f6] p-6 text-white shadow-[0_5px_0_#1899d6]">

          <div>
            <p className="text-sm font-black uppercase opacity-80">
              Your rank
            </p>

            <h2 className="text-3xl font-black">
              #{currentUser.rank}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-2xl font-black">
            <Zap fill="white" />
            {currentUser.xp} XP
          </div>

        </div>
      )}

      {error && (
        <p className="text-center text-red-500">
          Could not load leaderboard.
        </p>
      )}

      {!error && users.length === 0 && (
        <p className="animate-pulse text-center text-[#777]">
          Loading rankings...
        </p>
      )}

      <div className="space-y-3">

        {users.map((user, index) => (
          <motion.div
            key={user.username}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center justify-between rounded-2xl border-2 p-4 ${
              user.is_current_user
                ? "border-[#84d8ff] bg-[#ddf4ff]"
                : "border-[#e5e5e5] hover:bg-[#f7f7f7]"
            }`}
          >

            <div className="flex items-center gap-4">

              <span className="w-8 text-center text-xl font-black">
                {user.rank === 1
                  ? "🥇"
                  : user.rank === 2
                  ? "🥈"
                  : user.rank === 3
                  ? "🥉"
                  : user.rank}
              </span>

              <div
                className="flex h-12 w-12 items-center justify-center rounded-full text-xl font-black text-white"
                style={{
                  backgroundColor: colors[index % colors.length],
                }}
              >
                {user.name.charAt(0)}
              </div>

              <div>
                <h3 className="font-black">
                  {user.name}
                </h3>

                {user.is_current_user && (
                  <p className="text-xs font-black uppercase text-[#1cb0f6]">
                    You
                  </p>
                )}
              </div>

            </div>

            <div className="flex items-center gap-1 font-black text-[#777]">
              <Zap
                size={20}
                fill="#ffc800"
                color="#ffc800"
              />
              {user.xp} XP
            </div>

          </motion.div>
        ))}

      </div>

    </main>
  );
}