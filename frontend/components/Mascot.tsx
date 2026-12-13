"use client";

import { motion } from "framer-motion";

export default function Mascot() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ rotate: 5, scale: 1.08 }}
      className="mx-auto w-40 select-none"
    >
      <svg
        viewBox="0 0 240 250"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Fio the fox"
      >
        {/* Shadow */}
        <ellipse
          cx="120"
          cy="232"
          rx="70"
          ry="10"
          fill="#00000012"
        />

        {/* Tail */}
        <path
          d="M155 205 Q235 210 220 125 Q185 137 170 170Z"
          fill="#ed781c"
        />

        <path
          d="M220 125 Q185 137 180 153 L210 166 Q225 145 220 125Z"
          fill="#fff1dc"
        />

        {/* Feet */}
        <ellipse cx="92" cy="221" rx="26" ry="12" fill="#a84c22" />
        <ellipse cx="148" cy="221" rx="26" ry="12" fill="#a84c22" />

        {/* Body */}
        <rect
          x="64"
          y="124"
          width="112"
          height="101"
          rx="50"
          fill="#ff912f"
        />

        <ellipse
          cx="120"
          cy="178"
          rx="35"
          ry="40"
          fill="#fff2dd"
        />

        {/* Ears */}
        <path
          d="M42 92 Q16 -10 59 20 L108 62Z"
          fill="#ff912f"
        />

        <path
          d="M198 92 Q224 -10 181 20 L132 62Z"
          fill="#ff912f"
        />

        <path
          d="M50 66 L41 25 L84 58Z"
          fill="#ffb8a3"
        />

        <path
          d="M190 66 L199 25 L156 58Z"
          fill="#ffb8a3"
        />

        {/* Head */}
        <rect
          x="35"
          y="43"
          width="170"
          height="124"
          rx="60"
          fill="#ff912f"
        />

        {/* Face */}
        <path
          d="M36 100 Q80 95 120 128 Q160 95 204 100
          Q200 166 120 167 Q40 166 36 100Z"
          fill="#fff2dd"
        />

        {/* Eyes */}
        <ellipse cx="85" cy="94" rx="12" ry="17" fill="#342c38" />
        <ellipse cx="155" cy="94" rx="12" ry="17" fill="#342c38" />

        <circle cx="81" cy="88" r="5" fill="white" />
        <circle cx="151" cy="88" r="5" fill="white" />

        {/* Cheeks */}
        <ellipse cx="65" cy="119" rx="13" ry="7" fill="#ffb4a2" />
        <ellipse cx="175" cy="119" rx="13" ry="7" fill="#ffb4a2" />

        {/* Nose */}
        <path
          d="M108 119 Q120 113 132 119 Q132 132 120 132 Q108 132 108 119"
          fill="#342c38"
        />

        {/* Smile */}
        <path
          d="M104 137 Q120 153 136 137"
          stroke="#342c38"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Arms */}
        <ellipse
          cx="67"
          cy="175"
          rx="15"
          ry="29"
          fill="#ed781c"
          transform="rotate(-25 67 175)"
        />

        <ellipse
          cx="173"
          cy="175"
          rx="15"
          ry="29"
          fill="#ed781c"
          transform="rotate(25 173 175)"
        />

        {/* Book */}
        <path
          d="M76 167 L120 178 L164 167 L164 205 L120 216 L76 205Z"
          fill="#1cb0f6"
        />

        <path
          d="M120 178 L120 216"
          stroke="#1899d6"
          strokeWidth="5"
        />

        <path
          d="M84 177 L111 184 M84 187 L111 194
          M129 184 L156 177 M129 194 L156 187"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Sparkles */}
        <path
          d="M17 115 L22 126 L33 131 L22 136 L17 147 L12 136 L1 131 L12 126Z"
          fill="#ffc800"
        />

        <path
          d="M217 65 L222 76 L233 81 L222 86 L217 97 L212 86 L201 81 L212 76Z"
          fill="#ffc800"
        />
      </svg>
    </motion.div>
  );
}