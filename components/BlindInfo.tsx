import type { ReactNode } from "react";

import type { BlindLevel } from "@/lib/blindLevels";

type BlindInfoProps = {
  animationKey: number;
  children?: ReactNode;
  currentLevel: BlindLevel;
  message?: string;
};

const formatBlind = (value: number) => value.toLocaleString("en-US");

export default function BlindInfo({
  animationKey,
  children,
  currentLevel,
  message,
}: BlindInfoProps) {
  const largestBlind = Math.max(currentLevel.sb, currentLevel.bb);
  const blindNumberClassName = currentLevel.isBreak
    ? "text-[clamp(2.5rem,13vw,4.5rem)] leading-none font-bold whitespace-nowrap sm:text-7xl mdl:text-[clamp(3.5rem,5.4vw,5.6rem)]"
    : largestBlind >= 100_000
      ? "text-[clamp(2rem,8.5vw,3.25rem)] leading-none font-bold whitespace-nowrap sm:text-5xl mdl:text-[clamp(2.75rem,4vw,3.5rem)]"
      : largestBlind >= 10_000
        ? "text-[clamp(2.25rem,10vw,3.5rem)] leading-none font-bold whitespace-nowrap sm:text-6xl mdl:text-[clamp(3.25rem,5vw,4.25rem)]"
        : "text-[clamp(2.5rem,13vw,4.5rem)] leading-none font-bold whitespace-nowrap sm:text-7xl mdl:text-[clamp(3.5rem,5.4vw,5.6rem)]";

  return (
    <section
      key={`blinds-${animationKey}`}
      className="animate-level-flash h-full w-full"
    >
      <div className="flex h-full min-h-32 flex-col justify-center rounded-[1.25rem] border border-white/8 bg-black/18 px-2.5 py-4 text-center backdrop-blur-sm sm:min-h-39 sm:rounded-[1.5rem] sm:px-4 sm:py-6 mdl:min-h-56 mdl:flex-row mdl:items-center mdl:justify-center mdl:gap-8 mdl:px-8 mdl:py-12 mdl:text-left xl:gap-12">
        <div className="min-w-0 mdl:order-3 mdl:w-[min(36rem,60vw)] mdl:flex-none">
          {message ? (
            <p className="mb-2 text-base font-semibold text-amber-100/85 sm:mb-3 sm:text-2xl">
              {message}
            </p>
          ) : null}
          <div className="mx-auto w-fit max-w-full">
            <p className="text-center text-xs font-semibold tracking-[0.16em] text-white/45 uppercase sm:text-lg sm:tracking-[0.18em]">
              Blinds
            </p>
            <div className="mt-2 grid grid-cols-[max-content_auto_max-content] items-end justify-center gap-x-1.5 text-white sm:mt-2.5 sm:gap-x-3">
              <span className={blindNumberClassName}>
                {currentLevel.isBreak ? "-" : formatBlind(currentLevel.sb)}
              </span>
              <span className="text-[clamp(1.35rem,5vw,3.2rem)] leading-none font-medium text-white/45">
                /
              </span>
              <span className={blindNumberClassName}>
                {currentLevel.isBreak ? "-" : formatBlind(currentLevel.bb)}
              </span>
            </div>
          </div>
        </div>

        {children ? (
          <>
            <div
              className="order-2 hidden h-36 w-px shrink-0 bg-white/12 mdl:block"
              aria-hidden="true"
            />
            <div className="order-1 hidden min-w-0 grid-cols-1 content-center gap-5 mdl:grid mdl:w-[15rem] mdl:flex-none">
              {children}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
