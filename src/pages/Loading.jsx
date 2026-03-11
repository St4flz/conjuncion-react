import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const REMINDERS = [
  "In logic, a conjunction is true only if both operands are true.",
  "The symbol for conjunction is usually ∧ or &.",
  "Check your truth tables to verify complex logical statements.",
  "P ∧ Q is logically equivalent to Q ∧ P.",
  "If P is false, then P ∧ Q is automatically false.",
];

export default function Loading() {
  const [progress, setProgress] = useState(0);
  const [reminderIndex, setReminderIndex] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random increment so it feels organic
        const increment = Math.random() * 2.5 + 0.5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Cycle through reminders every 3.5 seconds
    const cycle = setInterval(() => {
      setReminderIndex((prev) => (prev + 1) % REMINDERS.length);
    }, 3500);
    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="fixed inset-0 bg-neutral-950 text-neutral-100 font-system flex flex-col items-center justify-center overflow-hidden h-screen w-screen z-50">
      {/* CRT scanlines overlay background */}
      <div className="pointer-events-none absolute inset-0 z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20"></div>

      {/* Top Left: Conjunction calculator */}
      <div className="absolute top-6 left-8 text-xs sm:text-sm text-neutral-400 tracking-wider flex items-center gap-3 z-10">
        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_8px_var(--color-neon-green)]"></span>
        <span className="uppercase tracking-[0.2em] opacity-80">Conjunction calculator</span>
      </div>

      {/* Top Right: Next & Arrow */}
      <div className="absolute top-6 right-8 z-10">
        {progress >= 100 ? (
          <Link
            to="/propositions"
            className="text-xs sm:text-sm text-neon-green flex items-center gap-2 hover:text-white transition-all cursor-pointer hover:translate-x-1 uppercase tracking-[0.2em]"
          >
            <span>Next</span>
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        ) : (
          <div className="text-xs sm:text-sm text-neutral-600 flex items-center gap-2 select-none opacity-50 cursor-not-allowed uppercase tracking-[0.2em]">
            <span>Next</span>
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Main Simulation Content */}
      <div className="w-screen px-0 flex flex-col items-center gap-12 relative z-10 mt-10">
        <div className="flex flex-col items-center gap-4 w-screen px-0">
          {/* Analog Pulse Progress Bar (Oscilloscope style) */}
          <div className="w-full h-40 sm:h-56 relative rounded-none border-y border-neutral-800 bg-neutral-950 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] overflow-hidden flex items-center justify-center">
            {/* Grid Lines */}

            {/* Horizontal Middle Axis */}
            <div className="absolute left-0 right-0 top-1/2 h-px bg-neon-green/10 -translate-y-1/2"></div>

            <svg
              className="w-full h-full relative z-10"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
            >
              {/* Dim background path showing full trace */}
              <path
                d="M 0 50 L 80 50 L 85 10 L 95 90 L 100 50 L 180 50 L 185 10 L 195 90 L 200 50 L 280 50 L 285 10 L 295 90 L 300 50 L 380 50 L 385 10 L 395 90 L 400 50 L 480 50 L 485 10 L 495 90 L 500 50 L 580 50 L 585 10 L 595 90 L 600 50 L 680 50 L 685 10 L 695 90 L 700 50 L 780 50 L 785 10 L 795 90 L 800 50 L 880 50 L 885 10 L 895 90 L 900 50 L 980 50 L 985 10 L 995 90 L 1000 50"
                fill="none"
                stroke="var(--color-neon-green)"
                strokeOpacity="0.05"
                strokeWidth="2"
              />

              {/* Animated bright neon path based on progress */}
              <motion.path
                d="M 0 50 L 80 50 L 85 10 L 95 90 L 100 50 L 180 50 L 185 10 L 195 90 L 200 50 L 280 50 L 285 10 L 295 90 L 300 50 L 380 50 L 385 10 L 395 90 L 400 50 L 480 50 L 485 10 L 495 90 L 500 50 L 580 50 L 585 10 L 595 90 L 600 50 L 680 50 L 685 10 L 695 90 L 700 50 L 780 50 L 785 10 L 795 90 L 800 50 L 880 50 L 885 10 L 895 90 L 900 50 L 980 50 L 985 10 L 995 90 L 1000 50"
                fill="none"
                stroke="var(--color-neon-green)"
                strokeWidth="4"
                className="drop-shadow-[0_0_12px_var(--color-neon-green)]"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress / 100 }}
                transition={{ ease: "linear", duration: 0.15 }}
              />
            </svg>

            {/* Animated scanning front indicator */}
            <motion.div
              className="absolute top-0 bottom-0 w-[2px] bg-white/40 shadow-[0_0_20px_var(--color-pure-white)] z-20"
              initial={{ left: "0%" }}
              animate={{ left: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.15 }}
            />
          </div>
        </div>

        {/* Reminders Carousel */}
        <div className="h-20 flex items-center justify-center w-full px-4 overflow-hidden mt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={reminderIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-sm sm:text-base font-system tracking-wider text-neutral-400 text-center flex flex-col sm:flex-row items-center gap-2"
            >
              <span className="text-neon-green font-bold uppercase tracking-[0.1em]">Reminder:</span>
              <span className="text-neutral-300">"{REMINDERS[reminderIndex]}"</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
