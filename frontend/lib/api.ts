const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.detail || "Something went wrong");
  }

  return response.json();
}

export const api = {
  getProfile: () => request<Profile>("/profile"),

  getPath: () => request<Unit[]>("/path"),

  getLeaderboard: () =>
    request<LeaderboardUser[]>("/leaderboard"),

  getAchievements: () =>
    request<Achievement[]>("/achievements"),

  getLesson: (id: number) =>
    request<Lesson>(`/lessons/${id}`),

  checkAnswer: (
    id: number,
    answer: string | Record<string, string>
  ) =>
    request<AnswerResult>(`/exercises/${id}/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answer }),
    }),

  completeLesson: (id: number) =>
    request<LessonResult>(`/lessons/${id}/complete`, {
      method: "POST",
    }),

  refillHearts: () =>
    request<{ hearts: number }>("/hearts/refill", {
      method: "POST",
    }),
};


export interface Profile {
  id: number;
  name: string;
  username: string;
  xp: number;
  hearts: number;
  streak: number;
  gems: number;
  daily_goal: number;
  today_xp: number;
  completed_lessons: number;
}

export interface Unit {
  id: number;
  title: string;
  description: string;
  position: number;
  skills: Skill[];
}

export interface Skill {
  id: number;
  title: string;
  completed: number;
  total: number;
  lessons: PathLesson[];
}

export interface PathLesson {
  id: number;
  title: string;
  xp_reward: number;
  status: "completed" | "available" | "locked";
}

export interface Exercise {
  id: number;
  type: string;
  question: string;
  options: string[] | {
    spanish: string[];
    english: string[];
  } | null;
}

export interface Lesson {
  id: number;
  title: string;
  hearts: number;
  xp_reward: number;
  exercises: Exercise[];
}

export interface AnswerResult {
  correct: boolean;
  correct_answer: string | Record<string, string>;
  hearts: number;
  out_of_hearts: boolean;
}

export interface LessonResult {
  message: string;
  xp_earned: number;
  total_xp: number;
  streak: number;
  hearts: number;
  today_xp: number;
  daily_goal: number;
  goal_completed: boolean;
  new_badges: string[];
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  username: string;
  xp: number;
  is_current_user: boolean;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
}