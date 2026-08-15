"use client";

import { useState, useEffect } from "react";

export default function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function tick() {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(now);

      setTime(formatted.toLowerCase());
    }

    tick();
    const id = setInterval(tick, 30_000); // update every 30s, no need to tick fast
    return () => clearInterval(id);
  }, []);

  if (!time) return <div className="w-20" />;

  return (
    <span className="text-white/90 text-[0.82rem] font-medium tabular-nums tracking-[0.01em]">
      {time}
    </span>
  );
}
