type TimerDisplayProps = {
  animationKey: number;
  embedded?: boolean;
  formattedTime: string;
  isBreak: boolean;
  isRunning: boolean;
};

export default function TimerDisplay({
  animationKey,
  embedded = false,
  formattedTime,
}: TimerDisplayProps) {
  return (
    <section
      className={embedded ? "min-w-0" : "h-32 sm:h-40 mdl:h-42"}
      aria-label={`남은 시간 ${formattedTime}`}
    >
      <div
        key={animationKey}
        className={
          embedded
            ? "animate-level-flash flex h-full flex-col justify-center text-center"
            : "animate-level-flash relative flex h-full flex-col justify-center rounded-[1.25rem] p-2 text-center sm:rounded-[1.75rem] sm:p-4 mdl:p-5 mdl:text-left"
        }
      >
        <div>
          <div
            className={
              embedded
                ? "font-dmdisplay text-[clamp(2.3rem,4.2vw,4rem)] leading-none tracking-[0.02em] text-amber-200 drop-shadow-[0_0_30px_rgba(245,158,11,0.18)] xl:text-5xl"
                : "font-dmdisplay text-[2.15rem] leading-none tracking-[0.02em] text-amber-200 drop-shadow-[0_0_30px_rgba(245,158,11,0.18)] sm:text-5xl mdl:text-[3.1rem]"
            }
          >
            {formattedTime}
          </div>
        </div>
      </div>
    </section>
  );
}
