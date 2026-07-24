/** Exact Figma train asset — do not alter the source image. */
export function TrainMarker({ className = "" }: { className?: string }) {
  return (
    <img
      src="/assets/history/train-top.png"
      alt=""
      width={145}
      height={257}
      className={`block h-auto w-[94px] max-w-none md:w-[109px] ${className}`}
      draggable={false}
      aria-hidden
    />
  );
}
