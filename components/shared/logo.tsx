// components/shared/logo.tsx — the emblem with the name beside it
import { cn } from "@/lib/utils";

type LogoProps = {
  size?: number;
  /** Set this where the background stays white in dark mode */
  onWhite?: boolean;
  className?: string;
};

export function Logo({ size = 48, onWhite = false, className }: LogoProps) {
  const green = onWhite ? "text-[#3f8a12]" : "text-[#3f8a12] dark:text-[#8fd35f]";
  const blue = onWhite ? "text-[#1450a8]" : "text-[#1450a8] dark:text-[#7db4ff]";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {/* The white disc keeps the emblem readable in dark mode */}
      <span className="shrink-0 rounded-full dark:bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-mark.png" alt="" width={size} height={size} />
      </span>
      <span className="text-left font-extrabold leading-none tracking-tight">
        <span className="block text-lg">
          <span className={green}>King&apos;s</span>{" "}
          <span className={blue}>Life</span>
        </span>
        <span className={cn("mt-1 block text-[11px] font-bold tracking-[0.25em]", blue)}>
          SARL
        </span>
      </span>
    </span>
  );
}
