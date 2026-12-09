"use client";

import { useEffect, useState } from "react";

import { LuCalendarDays } from "react-icons/lu";

function getRemainingTime(targetDate) {
  const target = new Date(targetDate).getTime();

  const difference = Math.max(0, target - Date.now());

  const totalSeconds = Math.floor(difference / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isFinished: difference === 0,
  };
}

function TournamentCountdown({ targetDate }) {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextTime = getRemainingTime(targetDate);

      setRemaining(nextTime);

      if (nextTime.isFinished) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const items = [
    {
      label: "روز",
      value: remaining?.days,
    },
    {
      label: "ساعت",
      value: remaining?.hours,
    },
    {
      label: "دقیقه",
      value: remaining?.minutes,
    },
    {
      label: "ثانیه",
      value: remaining?.seconds,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-center gap-2 text-sm font-bold text-white">
        <LuCalendarDays className="size-5" />

        {remaining?.isFinished
          ? "زمان شروع مسابقه فرا رسیده"
          : "زمان باقی‌مانده تا شروع مسابقه"}
      </div>

      <div dir="ltr" className="grid grid-cols-4 gap-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 py-3"
          >
            <span className="text-xl font-black tabular-nums text-white sm:text-2xl">
              {item.value == null ? "--" : String(item.value).padStart(2, "0")}
            </span>

            <span className="text-xs text-white/60">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TournamentCountdown;
