"use client";

import { useState } from "react";
import { Volume2, RotateCcw, Check } from "lucide-react";
import { Exercise } from "@/lib/api";

type Answer = string | Record<string, string>;

interface Props {
  exercise: Exercise;
  onAnswer: (answer: Answer) => void;
  disabled: boolean;
}

export default function ExerciseCard({
  exercise,
  onAnswer,
  disabled,
}: Props) {
  const [selected, setSelected] = useState("");
  const [words, setWords] = useState<number[]>([]);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [activeWord, setActiveWord] = useState("");

  const options = Array.isArray(exercise.options)
    ? exercise.options
    : [];

  const matchOptions =
    exercise.options && !Array.isArray(exercise.options)
      ? exercise.options
      : null;

  const titles: Record<string, string> = {
    multiple_choice: "Choose the correct answer",
    translate: "Translate this sentence",
    match_pairs: "Match the pairs",
    fill_blank: "Fill in the blank",
    type_answer: "Write this in Spanish",
  };

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "es-ES";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
  }

  function selectOption(option: string) {
    if (disabled) return;

    setSelected(option);
    onAnswer(option);
  }

  function addWord(index: number) {
    if (disabled || words.includes(index)) return;

    const updated = [...words, index];

    setWords(updated);

    onAnswer(updated.map((i) => options[i]).join(" "));
  }

  function removeWord(index: number) {
    if (disabled) return;

    const updated = words.filter((i) => i !== index);

    setWords(updated);

    onAnswer(updated.map((i) => options[i]).join(" "));
  }

  function matchWord(english: string) {
    if (!activeWord || disabled || !matchOptions) return;

    if (Object.values(pairs).includes(english)) return;

    const updated = {
      ...pairs,
      [activeWord]: english,
    };

    setPairs(updated);
    setActiveWord("");

    if (
      Object.keys(updated).length === matchOptions.spanish.length
    ) {
      onAnswer(updated);
    }
  }

  function resetPairs() {
    setPairs({});
    setActiveWord("");
    onAnswer("");
  }

  const spanishWord = exercise.question.match(/"([^"]+)"/)?.[1];

  return (
    <div className="pop mx-auto w-full max-w-[650px]">

      {/* Question heading */}

      <h1 className="mb-8 text-2xl font-black text-[#3c3c3c] sm:text-3xl">
        {titles[exercise.type]}
      </h1>

      {/* Question bubble */}

      {exercise.type !== "match_pairs" && (
        <div className="mb-10 flex items-center gap-5">

          {exercise.type === "multiple_choice" && spanishWord && (
            <button
              onClick={() => speak(spanishWord)}
              className="shrink-0 rounded-2xl bg-[#1cb0f6] p-4 text-white shadow-[0_5px_0_#1899d6] hover:brightness-105"
              aria-label="Listen to pronunciation"
            >
              <Volume2 size={30} />
            </button>
          )}

          <div className="rounded-3xl border-2 border-[#e5e5e5] px-6 py-5 text-xl font-bold">
            {exercise.question}
          </div>

        </div>
      )}

      {/* Multiple choice and fill in the blank */}

      {(exercise.type === "multiple_choice" ||
        exercise.type === "fill_blank") && (
        <div className="grid gap-4 sm:grid-cols-2">

          {options.map((option, index) => (
            <button
              key={index}
              disabled={disabled}
              onClick={() => selectOption(option)}
              className={`flex min-h-24 items-center gap-4 rounded-2xl border-2 border-b-4 p-5 text-left text-lg font-extrabold transition-all ${
                selected === option
                  ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1899d6]"
                  : "border-[#e5e5e5] bg-white hover:bg-[#f7f7f7]"
              }`}
            >

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-current text-sm opacity-60">
                {index + 1}
              </span>

              {option}

            </button>
          ))}

        </div>
      )}

      {/* Word bank */}

      {exercise.type === "translate" && (
        <div>

          <div className="mb-8 flex min-h-24 flex-wrap items-center gap-3 border-y-2 border-[#e5e5e5] py-4">

            {words.length === 0 && (
              <p className="font-bold text-[#afafaf]">
                Tap the words below
              </p>
            )}

            {words.map((index) => (
              <button
                key={index}
                disabled={disabled}
                onClick={() => removeWord(index)}
                className="pop rounded-2xl border-2 border-b-4 border-[#84d8ff] bg-[#ddf4ff] px-5 py-3 text-lg font-bold text-[#1899d6]"
              >
                {options[index]}
              </button>
            ))}

          </div>

          <div className="flex flex-wrap justify-center gap-3">

            {options.map((word, index) => (
              <button
                key={index}
                disabled={disabled || words.includes(index)}
                onClick={() => addWord(index)}
                className={`rounded-2xl border-2 border-b-4 px-5 py-3 text-lg font-bold ${
                  words.includes(index)
                    ? "border-[#e5e5e5] bg-[#e5e5e5] text-transparent"
                    : "border-[#e5e5e5] bg-white hover:bg-gray-100"
                }`}
              >
                {word}
              </button>
            ))}

          </div>

        </div>
      )}

      {/* Match pairs */}

      {exercise.type === "match_pairs" && matchOptions && (
        <div>

          <p className="mb-6 text-[#777]">
            Select a Spanish word, then its English translation.
          </p>

          <div className="grid grid-cols-2 gap-4 sm:gap-8">

            <div className="space-y-4">

              {matchOptions.spanish.map((word) => (
                <button
                  key={word}
                  disabled={disabled || Boolean(pairs[word])}
                  onClick={() => {
                    setActiveWord(word);
                    speak(word);
                  }}
                  className={`flex min-h-16 w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 p-3 font-extrabold ${
                    pairs[word]
                      ? "border-[#d8c2fa] bg-[#f3eaff] text-[#9261d8]"
                      : activeWord === word
                      ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1899d6]"
                      : "border-[#e5e5e5] hover:bg-gray-100"
                  }`}
                >
                  {word}

                  {pairs[word] && <Check size={18} />}

                </button>
              ))}

            </div>

            <div className="space-y-4">

              {matchOptions.english.map((word) => (
                <button
                  key={word}
                  disabled={
                    disabled ||
                    !activeWord ||
                    Object.values(pairs).includes(word)
                  }
                  onClick={() => matchWord(word)}
                  className={`flex min-h-16 w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 p-3 font-extrabold ${
                    Object.values(pairs).includes(word)
                      ? "border-[#d8c2fa] bg-[#f3eaff] text-[#9261d8]"
                      : "border-[#e5e5e5] hover:bg-gray-100"
                  }`}
                >
                  {word}

                  {Object.values(pairs).includes(word) && (
                    <Check size={18} />
                  )}

                </button>
              ))}

            </div>

          </div>

          <div className="mt-6 space-y-2">
            {Object.entries(pairs).map(([spanish, english]) => (
              <div
                key={spanish}
                className="flex justify-center gap-3 text-sm font-bold text-[#9261d8]"
              >
                {spanish} → {english}
              </div>
            ))}
          </div>

          <button
            onClick={resetPairs}
            disabled={disabled}
            className="mx-auto mt-6 flex items-center gap-2 font-black uppercase text-[#1cb0f6]"
          >
            <RotateCcw size={18} />
            Reset pairs
          </button>

        </div>
      )}

      {/* Type the answer */}

      {exercise.type === "type_answer" && (
        <div>

          <textarea
            value={selected}
            disabled={disabled}
            onChange={(event) => selectOption(event.target.value)}
            placeholder="Type your answer in Spanish..."
            className="h-40 w-full resize-none rounded-2xl border-2 border-[#e5e5e5] bg-[#f7f7f7] p-5 text-xl font-bold outline-none focus:border-[#1cb0f6]"
          />

          <div className="mt-4 flex flex-wrap gap-2">

            {["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"].map(
              (letter) => (
                <button
                  key={letter}
                  disabled={disabled}
                  onClick={() => selectOption(selected + letter)}
                  className="rounded-xl border-2 border-b-4 border-[#e5e5e5] px-4 py-2 text-lg hover:bg-[#ddf4ff]"
                >
                  {letter}
                </button>
              )
            )}

          </div>

        </div>
      )}

    </div>
  );
}