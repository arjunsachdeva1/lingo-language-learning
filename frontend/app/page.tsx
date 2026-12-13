"use client";
import Mascot from "@/components/Mascot";
import { useEffect, useState } from "react";
import {
  House,
  Trophy,
  UserRound,
  Settings,
  Flame,
  Heart,
  Gem,
  Zap,
  Star,
  LockKeyhole,
  Check,
  Target,
  BookOpen,
  Medal,
  X,
} from "lucide-react";

import { api, Profile, Unit, PathLesson } from "@/lib/api";

const colors = [
  { main: "#58cc02", shadow: "#46a302" },
  { main: "#1cb0f6", shadow: "#1899d6" },
  { main: "#a66cff", shadow: "#8549d9" },
];

const navigation = [
  { name: "Learn", icon: House, color: "#1cb0f6" },
  { name: "Leaderboard", icon: Trophy, color: "#ffc800" },
  { name: "Achievements", icon: Medal, color: "#a66cff" },
  { name: "Profile", icon: UserRound, color: "#58cc02" },
  { name: "Settings", icon: Settings, color: "#afafaf" },
];

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [units, setUnits] = useState<Unit[]>([]);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<PathLesson | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [user, path] = await Promise.all([
          api.getProfile(),
          api.getPath(),
        ]);

        setProfile(user);
        setUnits(path);
      } catch {
        setError("Could not connect to the backend.");
      }
    }

    loadData();
  }, []);

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5">
        <p className="text-xl text-red-500">{error}</p>

        <button
          className="green-btn"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="animate-pulse text-4xl font-black text-[#58cc02]">
          lingo
        </h1>
      </div>
    );
  }

  const goalProgress = Math.min(
    (profile.today_xp / profile.daily_goal) * 100,
    100
  );

  return (
    <div className="min-h-screen bg-white">

      {/* Sidebar */}

      <aside className="fixed left-0 top-0 hidden h-screen w-60 border-r-2 border-[#e5e5e5] bg-white px-4 py-8 lg:block">
        <h1 className="mb-10 px-4 text-5xl font-black tracking-tight text-[#58cc02]">
          lingo
        </h1>

        <nav className="space-y-3">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => {
                  if (item.name === "Learn") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    if (item.name === "Leaderboard") {
  window.location.href = "/leaderboard";
} else if (item.name === "Profile") {
  window.location.href = "/profile";
} else if (item.name === "Achievements") {
  window.location.href = "/achievements";
} else {
  setMessage("Settings — Coming soon!");
}
                  }
                }}
                className={`flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-sm font-black uppercase tracking-wider ${
                  item.name === "Learn"
                    ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1cb0f6]"
                    : "border-transparent text-[#777] hover:bg-gray-100"
                }`}
              >
                <Icon
                  size={28}
                  color={item.color}
                  strokeWidth={2.8}
                />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}

      <main className="lg:ml-60">
        <div className="mx-auto max-w-[1050px] px-5 pb-28">

          {/* Stats bar */}

          <header className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-[#f0f0f0] bg-white py-5">

            <div className="flex items-center gap-2">
              <span className="text-3xl">🇪🇸</span>
              <span className="hidden font-black uppercase text-gray-500 sm:block">
                Spanish
              </span>
            </div>

            <div className="flex items-center gap-4 sm:gap-7">

              <div className="flex items-center gap-1 font-black text-[#ff9600]">
                <Flame fill="#ff9600" />
                {profile.streak}
              </div>

              <div className="flex items-center gap-1 font-black text-[#e6ac00]">
                <Zap fill="#ffc800" />
                {profile.xp}
              </div>

              <div className="flex items-center gap-1 font-black text-[#1cb0f6]">
                <Gem />
                {profile.gems}
              </div>

              <div className="flex items-center gap-1 font-black text-[#ff4b4b]">
                <Heart fill="#ff4b4b" />
                {profile.hearts}
              </div>

            </div>
          </header>

          <div className="mt-7 grid gap-10 xl:grid-cols-[1fr_320px]">

            {/* Learning path */}

            <section className="mx-auto w-full max-w-[600px]">

              {units.map((unit, unitIndex) => {
                const color = colors[unitIndex % colors.length];

                return (
                  <div key={unit.id} className="mb-12">

                    <div
                      className="flex items-center justify-between rounded-3xl p-6 text-white"
                      style={{
                        backgroundColor: color.main,
                        boxShadow: `0 5px 0 ${color.shadow}`,
                      }}
                    >
                      <div>
                        <p className="mb-1 text-sm font-black uppercase tracking-widest opacity-80">
                          Section 1 · Unit {unit.position}
                        </p>

                        <h2 className="text-2xl font-black">
                          {unit.title}
                        </h2>

                        <p className="mt-1 text-sm">
                          {unit.description}
                        </p>
                      </div>

                      <BookOpen size={38} />
                    </div>

                    {unit.skills.map((skill, skillIndex) => (
                      <div key={skill.id} className="mt-10">

                        <div className="mb-8 flex items-center gap-4">
                          <div className="h-[2px] flex-1 bg-[#e5e5e5]" />

                          <h3 className="text-sm font-black uppercase tracking-wider text-[#999]">
                            {skill.title} · {skill.completed}/{skill.total}
                          </h3>

                          <div className="h-[2px] flex-1 bg-[#e5e5e5]" />
                        </div>

                        <div className="flex flex-col items-center gap-9">

                          {skill.lessons.map((lesson, index) => {
                            const locked = lesson.status === "locked";
                            const completed = lesson.status === "completed";
                            const available = lesson.status === "available";

                            const offsets = [0, -60, -25, 50];

                            const offset =
                              offsets[(skillIndex * 2 + index) % 4];

                            return (
                              <div
                                key={lesson.id}
                                className="relative flex flex-col items-center"
                                style={{
                                  marginLeft: offset * 2,
                                  marginTop: available ? 34 : 0,
                                }}
                              >

                                {available && (
                                  <div
                                    className="floating absolute -top-14 rounded-2xl border-2 border-[#e5e5e5] bg-white px-4 py-2 text-sm font-black"
                                    style={{ color: color.main }}
                                  >
                                    START
                                  </div>
                                )}

                                <div
                                  className="rounded-full p-[6px]"
                                  style={{
                                    background: available
                                      ? `conic-gradient(
                                          ${color.main} ${
                                            skill.total
                                              ? (skill.completed / skill.total) * 360
                                              : 0
                                          }deg,
                                          #e5e5e5 0deg
                                        )`
                                      : "transparent",
                                  }}
                                >
                                  <div className="rounded-full bg-white p-1.5">
                                    <button
                                      disabled={locked}
                                      aria-label={lesson.title}
                                      onClick={() => setSelected(lesson)}
                                      className="lesson-node"
                                      style={{
                                        backgroundColor: locked
                                          ? "#e5e5e5"
                                          : color.main,
                                        boxShadow: `0 7px 0 ${
                                          locked
                                            ? "#c7c7c7"
                                            : color.shadow
                                        }`,
                                      }}
                                    >

                                      {locked ? (
                                        <LockKeyhole
                                          size={30}
                                          color="#afafaf"
                                          strokeWidth={3}
                                        />
                                      ) : completed ? (
                                        <Check
                                          size={38}
                                          color="white"
                                          strokeWidth={4}
                                        />
                                      ) : (
                                        <Star
                                          size={36}
                                          fill="white"
                                          color="white"
                                        />
                                      )}

                                    </button>
                                  </div>
                                </div>

                              </div>
                            );
                          })}

                        </div>
                      </div>
                    ))}

                  </div>
                );
              })}

            </section>

            {/* Right sidebar */}

            <aside className="hidden xl:block">
              <div className="sticky top-28 space-y-6">
                <div className="relative overflow-hidden rounded-3xl border-2 border-[#b8e8ff] bg-gradient-to-br from-[#e7f8ff] to-[#f4fcff] p-5 text-center">

  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#c9efff]" />

  <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[#d5f3ff]" />

  <div className="relative">

    <Mascot />

    <h2 className="mt-2 text-2xl font-black text-[#1899d6]">
      ¡Hola, {profile.name}!
    </h2>

    <p className="mt-2 text-sm font-bold text-[#578399]">
      {profile.today_xp >= profile.daily_goal
        ? "You crushed your daily goal! Keep going!"
        : `Just ${
            profile.daily_goal - profile.today_xp
          } XP left to reach your daily goal!`}
    </p>

    <button
      onClick={() => {
        const lessons = units.flatMap((unit) =>
          unit.skills.flatMap((skill) => skill.lessons)
        );

        const nextLesson = lessons.find(
          (lesson) => lesson.status === "available"
        );

        if (nextLesson) {
          setSelected(nextLesson);
        } else {
          setMessage("All lessons completed! 🎉");
        }
      }}
      className="mt-5 w-full rounded-2xl bg-[#1cb0f6] py-3 font-black uppercase tracking-wider text-white shadow-[0_4px_0_#1899d6] hover:brightness-105"
    >
      Continue learning
    </button>

  </div>

</div>

                <div className="card">

                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-black">
                      Daily goal
                    </h2>

                    <Target color="#ff9600" size={30} />
                  </div>

                  <div className="flex items-center gap-3">
                    <Zap
                      size={36}
                      fill="#ffc800"
                      color="#ffc800"
                    />

                    <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#e5e5e5]">
                      <div
                        className="h-full rounded-full bg-[#ffc800] transition-all duration-700"
                        style={{ width: `${goalProgress}%` }}
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-center text-sm text-[#777]">
                    {profile.today_xp} / {profile.daily_goal} XP
                  </p>

                </div>

                <div className="card">

                  <h2 className="mb-4 text-xl font-black">
                    Your streak
                  </h2>

                  <div className="flex items-center gap-4">
                    <Flame
                      size={52}
                      fill="#ff9600"
                      color="#ff9600"
                    />

                    <div>
                      <h3 className="text-2xl font-black text-[#ff9600]">
                        {profile.streak} days
                      </h3>

                      <p className="text-sm text-[#777]">
                        Keep the fire burning!
                      </p>
                    </div>
                  </div>

                </div>

                <div className="card">

                  <h2 className="mb-5 text-xl font-black">
                    Your progress
                  </h2>

                  <div className="space-y-5">

                    <div className="flex items-center gap-3">
                      <Trophy color="#ffc800" size={30} />
                      <span>{profile.xp} Total XP</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <BookOpen color="#1cb0f6" size={30} />
                      <span>
                        {profile.completed_lessons}{" "}
{profile.completed_lessons === 1 ? "Lesson" : "Lessons"} completed
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            </aside>

          </div>
        </div>
      </main>

      {/* Mobile navigation */}

      <nav className="fixed bottom-0 left-0 z-30 flex w-full justify-around border-t-2 border-[#e5e5e5] bg-white py-4 lg:hidden">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              aria-label={item.name}
              onClick={() => {
                if (item.name === "Learn") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  if (item.name === "Leaderboard") {
  window.location.href = "/leaderboard";
} else if (item.name === "Profile") {
  window.location.href = "/profile";
} else if (item.name === "Achievements") {
  window.location.href = "/achievements";
} else {
  setMessage("Settings — Coming soon!");
}
                }
              }}
            >
              <Icon size={28} color={item.color} />
            </button>
          );
        })}
      </nav>

      {/* Lesson popup */}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-5">
          <div className="card pop relative w-full max-w-sm text-center">

            <button
              className="absolute right-4 top-4"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X color="#999" />
            </button>

            <Star
              className="mx-auto mb-5"
              size={65}
              color="#ffc800"
              fill="#ffc800"
            />

            <h2 className="text-2xl font-black">
              {selected.title}
            </h2>

            <p className="my-4 text-[#777]">
              {selected.status === "completed"
                ? "Practice again · +5 XP"
                : `Complete this lesson · +${selected.xp_reward} XP`}
            </p>

            <button
              className="green-btn w-full"
              onClick={() => {
                window.location.href = `/lesson/${selected.id}`;
              }}
            >
              {selected.status === "completed"
                ? "Practice"
                : "Start lesson"}
            </button>

          </div>
        </div>
      )}

      {message && (
        <div className="fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-5 rounded-2xl bg-[#3c3c3c] px-6 py-4 text-white">
          {message}
          <button onClick={() => setMessage("")}>
            <X size={18} />
          </button>
        </div>
      )}

    </div>
  );
}