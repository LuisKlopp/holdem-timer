"use client";

type ActionTimerDisplayProps = {
  errorMessage: string | null;
  remainingSeconds: number;
};

export default function ActionTimerDisplay({
  errorMessage,
  remainingSeconds,
}: ActionTimerDisplayProps) {
  return (
    <section
      className="hidden h-full min-h-[9.2rem] min-w-0 items-center justify-center mdl:flex"
      aria-label={errorMessage ?? `액션 타이머 ${remainingSeconds}초`}
      aria-live="polite"
    >
      <p className="text-7xl leading-none font-black tracking-[-0.08em] text-amber-100 tabular-nums drop-shadow-[0_0_28px_rgba(251,191,36,0.24)] xl:text-8xl">
        {remainingSeconds}
      </p>
    </section>
  );
}
