"use client";

import Image from "next/image";

/** Sapsan train sprite for the history timeline (side profile). */
export function TrainMarker() {
  return (
    <Image
      src="/assets/history/sapsan-train.png"
      alt=""
      width={1024}
      height={576}
      className="block h-[64px] w-auto max-w-none drop-shadow-[0_8px_22px_rgba(0,0,0,0.55)] md:h-[72px]"
      aria-hidden
      priority
    />
  );
}
