"use client";

import { useState, useEffect } from "react";

export default function ListenerCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Generate a base count and drift it slightly over time
    const base = Math.floor(Math.random() * 80) + 140; // 140–220
    setCount(base);

    const id = setInterval(() => {
      setCount((prev) => {
        const drift = Math.floor(Math.random() * 7) - 3; // -3 to +3
        return Math.max(50, prev + drift);
      });
    }, 5000);

    return () => clearInterval(id);
  }, []);

  if (!count) return null;

  return (
    <div className="flex items-center gap-1.5 text-white/60 text-xs font-medium">
      <span className="presence-dot" />
      <span className="tabular-nums">{count}</span>
      <span className="hidden sm:inline">listening</span>
    </div>
  );
}
