"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Heart,
  X,
  CheckCircle2,
  XCircle,
  HeartCrack,
} from "lucide-react";

import ExerciseCard from "@/components/ExerciseCard";
import LessonResult from "@/components/LessonResult";

import {
  api,
  Lesson,
  AnswerResult,
  LessonResult as Result,
} from "@/lib/api";

type Answer = string | Record<string, string>;

function LessonContent() {
  const params = useParams();
  const router = useRouter();

  const lessonId = Number(params.id);

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer>("");
  const [feedback, setFeedback] = useState<AnswerResult | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [hearts, setHearts] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [exitModal, setExitModal] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    async function loadLesson() {
      try {
        const data = await api.getLesson(lessonId);

        setLesson(data);
        setHearts(data.hearts);
      } catch {
        setError("Unable to load this lesson.");
      }
    }

    loadLesson();
  }, [lessonId]);

  async function checkAnswer() {
    if (!lesson || loading || feedback || !answer) return;

    setLoading(true);
    setError("");

    try {
      const exercise = lesson.exercises[index];

      const response = await api.checkAnswer(
        exercise.id,
        answer
      );

      setFeedback(response);
      setHearts(response.hearts);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function continueLesson() {
    if (!lesson || !feedback || loading) return;

    if (!feedback.correct) {
      setAnswer("");
      setFeedback(null);
      setAttempt((previous) => previous + 1);
      return;
    }

    if (index < lesson.exercises.length - 1) {
      setIndex((previous) => previous + 1);
      setAnswer("");
      setFeedback(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.completeLesson(lessonId);
      setResult(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not complete lesson."
      );
    } finally {
      setLoading(false);
    }
  }

  async function refillHearts() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await api.refillHearts();

      setHearts(response.hearts);
      setAnswer("");
      setFeedback(null);
      setAttempt((previous) => previous + 1);
    } catch {
      setError("Unable to refill hearts.");
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return <LessonResult result={result} />;
  }

  if (!lesson) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6">

        {error ? (
          <>
            <p className="text-xl text-red-500">
              {error}
            </p>

            <button
              className="green-btn"
              onClick={() => router.push("/")}
            >
              Back to Home
            </button>
          </>
        ) : (
          <h1 className="animate-pulse text-3xl font-black text-[#58cc02]">
            Loading lesson...
          </h1>
        )}

      </div>
    );
  }

  const exercise = lesson.exercises[index];

  const progress =
    ((index + (feedback?.correct ? 1 : 0)) /
      lesson.exercises.length) *
    100;

  const hasAnswer =
    typeof answer === "string"
      ? answer.trim().length > 0
      : Object.keys(answer).length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-white">

      {/* Top progress bar */}

      <header className="mx-auto flex w-full max-w-5xl items-center gap-5 px-5 py-7">

        <button
          onClick={() => setExitModal(true)}
          aria-label="Exit lesson"
          disabled={loading}
        >
          <X size={30} color="#afafaf" strokeWidth={3} />
        </button>

        <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#e5e5e5]">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
            className="h-full rounded-full bg-[#58cc02] p-1"
          >
            <div className="h-1.5 rounded-full bg-[#89e219]" />
          </motion.div>

        </div>

        <div className="flex items-center gap-2 text-xl font-black text-[#ff4b4b]">
          <Heart
            size={28}
            fill="#ff4b4b"
            color="#ff4b4b"
          />

          {hearts}
        </div>

      </header>

      {/* Exercise area */}

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-10">

        <div className="mx-auto mb-5 w-full max-w-[650px]">

          <p className="text-sm font-black uppercase tracking-widest text-[#afafaf]">
            {lesson.title} · Question {index + 1} of{" "}
            {lesson.exercises.length}
          </p>

        </div>

        <ExerciseCard
          key={`${exercise.id}-${attempt}`}
          exercise={exercise}
          onAnswer={setAnswer}
          disabled={Boolean(feedback) || loading}
        />

        {error && (
          <p className="mt-5 text-center text-red-500">
            {error}
          </p>
        )}

      </main>

      {/* Feedback bar */}

      <footer
        className={`border-t-2 px-6 py-7 ${
          feedback
            ? feedback.correct
              ? "border-[#d7ffb8] bg-[#d7ffb8]"
              : "border-[#ffdfe0] bg-[#ffdfe0]"
            : "border-[#e5e5e5] bg-white"
        }`}
      >

        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-5 sm:flex-row">

          {feedback ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4"
              role="status"
            >

              {feedback.correct ? (
                <>
                  <CheckCircle2
                    size={48}
                    color="#58a700"
                  />

                  <div>
                    <h2 className="text-2xl font-black text-[#58a700]">
                      Excellent!
                    </h2>

                    <p className="text-[#58a700]">
                      Keep it up!
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle
                    size={48}
                    color="#ea2b2b"
                  />

                  <div>
                    <h2 className="text-xl font-black text-[#ea2b2b]">
                      Correct answer
                    </h2>

                    <p className="text-[#ea2b2b]">
                      {typeof feedback.correct_answer === "string"
                        ? feedback.correct_answer
                        : Object.entries(feedback.correct_answer)
                            .map(([a, b]) => `${a} → ${b}`)
                            .join(" • ")}
                    </p>
                  </div>
                </>
              )}

            </motion.div>
          ) : (
            <button
              onClick={() => setExitModal(true)}
              disabled={loading}
              className="hidden rounded-2xl border-2 border-b-4 border-[#e5e5e5] px-8 py-3 font-black uppercase text-[#afafaf] hover:bg-gray-50 sm:block"
            >
              Exit
            </button>
          )}

          {!feedback ? (
            <button
              disabled={!hasAnswer || loading}
              onClick={checkAnswer}
              className={`w-full rounded-2xl px-12 py-4 font-black uppercase tracking-wider sm:w-auto ${
                hasAnswer
                  ? "bg-[#58cc02] text-white shadow-[0_5px_0_#46a302]"
                  : "bg-[#e5e5e5] text-[#afafaf]"
              }`}
            >
              {loading ? "Checking..." : "Check"}
            </button>
          ) : (
            <button
              onClick={continueLesson}
              disabled={loading}
              className={`w-full rounded-2xl px-12 py-4 font-black uppercase tracking-wider text-white sm:w-auto ${
                feedback.correct
                  ? "bg-[#58cc02] shadow-[0_5px_0_#46a302]"
                  : "bg-[#ff4b4b] shadow-[0_5px_0_#ea2b2b]"
              }`}
            >
              {loading
                ? "Saving..."
                : feedback.correct
                ? "Continue"
                : "Try Again"}
            </button>
          )}

        </div>
      </footer>

      {/* Out of hearts modal */}

      {hearts === 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5">

          <div className="card pop w-full max-w-sm text-center">

            <HeartCrack
              className="mx-auto mb-6"
              size={90}
              color="#ff4b4b"
            />

            <h2 className="text-2xl font-black">
              Out of hearts!
            </h2>

            <p className="my-5 text-[#777]">
              Refill your hearts to continue learning.
            </p>

            {error && (
              <p className="mb-4 text-red-500">{error}</p>
            )}

            <button
              onClick={refillHearts}
              disabled={loading}
              className="green-btn w-full"
            >
              {loading ? "Refilling..." : "Refill hearts"}
            </button>

            <button
              onClick={() => router.push("/")}
              className="mt-6 font-black uppercase text-[#1cb0f6]"
            >
              Back to home
            </button>

          </div>

        </div>
      )}

      {/* Exit confirmation modal */}

      {exitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5">

          <div className="card pop w-full max-w-sm text-center">

            <span className="text-6xl">🥺</span>

            <h2 className="mt-6 text-2xl font-black">
              Wait, don&apos;t go!
            </h2>

            <p className="my-5 text-[#777]">
              You&apos;re doing great. Keep learning!
            </p>

            <button
              onClick={() => setExitModal(false)}
              className="green-btn w-full"
            >
              Keep learning
            </button>

            <button
              onClick={() => router.push("/")}
              className="mt-6 font-black uppercase text-[#ff4b4b]"
            >
              End lesson
            </button>

          </div>

        </div>
      )}

    </div>
  );
}
export default function LessonPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <h1 className="animate-pulse text-3xl font-black text-[#58cc02]">
            Loading lesson...
          </h1>
        </div>
      }
    >
      <LessonContent />
    </Suspense>
  );
}