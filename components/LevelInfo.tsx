import type { BlindLevel } from "@/lib/blindLevels";

type LevelInfoProps = {
  animationKey: number;
  currentLevel: BlindLevel;
  embedded?: boolean;
  levelDurationMinutes: number;
};

const getLevelTitle = (level: BlindLevel) =>
  level.isBreak ? (level.label ?? "BREAK") : `Level ${level.level}`;

export default function LevelInfo({
  animationKey,
  currentLevel,
  embedded = false,
}: LevelInfoProps) {
  return (
    <section
      className={embedded ? "min-w-0" : "h-32 sm:h-40 mdl:h-42"}
      aria-label={`현재 단계 ${getLevelTitle(currentLevel)}`}
    >
      <div
        key={animationKey}
        className={
          embedded
            ? "animate-level-flash flex h-full flex-col justify-center text-center"
            : "animate-level-flash flex h-full flex-col justify-center rounded-[1.25rem] p-2 sm:rounded-[1.75rem] sm:p-4 mdl:p-5"
        }
      >
        <div className="flex flex-col gap-1.5 sm:gap-2.5">
          <div className="text-center">
            <h1
              className={
                embedded
                  ? "font-dmdisplay text-[clamp(2.5rem,4vw,3.8rem)] leading-none text-amber-50 xl:text-5xl"
                  : "font-dmdisplay text-[2.05rem] leading-none text-amber-50 sm:text-5xl mdl:text-[2.9rem]"
              }
            >
              {getLevelTitle(currentLevel)}
            </h1>
          </div>

          {currentLevel.isBreak ? (
            <div className="rounded-[1.25rem] border border-amber-300/20 bg-amber-300/10 p-2.5 text-center text-sm font-semibold text-amber-100 sm:text-base">
              BREAK TIME
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
