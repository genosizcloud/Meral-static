"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const MONOGRAM_PATH =
  "M 42 406 C 95 426, 150 385, 186 286 C 214 208, 218 118, 178 102 C 138 86, 128 175, 165 246 C 198 310, 266 364, 282 396 C 296 424, 232 434, 224 396 C 216 356, 286 306, 338 242 C 392 174, 412 88, 372 78 C 330 68, 314 174, 342 292 C 362 376, 405 424, 452 418 C 470 416, 474 402, 474 388";

export function WebsitePreloader() {
  const [fadingOut, setFadingOut] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const fadeDelay = prefersReduced ? 180 : 1150;
    const unmountDelay = prefersReduced ? 400 : 1650;

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, fadeDelay);

    const unmountTimer = window.setTimeout(() => {
      setDismissed(true);
    }, unmountDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      aria-hidden={fadingOut}
      className={cn(
        "moving-green-gradient fixed inset-0 z-[100] flex items-center justify-center p-12 will-change-[opacity,transform] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-200",
        fadingOut
          ? "opacity-0 scale-[1.02] pointer-events-none"
          : "opacity-100 scale-100"
      )}
    >
      <svg
        className={cn(
          "w-44 h-44 sm:w-52 sm:h-52 will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          fadingOut ? "scale-95" : "scale-100"
        )}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d={MONOGRAM_PATH}
          stroke="#FAF7F2"
          strokeOpacity={0.14}
          strokeWidth={18}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="monogram-stroke"
          d={MONOGRAM_PATH}
          stroke="#FAF7F2"
          strokeWidth={18}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
