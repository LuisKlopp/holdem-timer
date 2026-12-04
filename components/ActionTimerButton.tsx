"use client";

import { TimerReset } from "lucide-react";

import { ACTION_TIMER_DURATION_SECONDS } from "@/api";

type ActionTimerButtonProps = {
  compact?: boolean;
  errorMessage: string | null;
  isOpen?: boolean;
  isResetting: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  onReset: () => Promise<void>;
  remainingSeconds: number;
};

export default function ActionTimerButton({
  compact = false,
  errorMessage,
  isOpen = true,
  isResetting,
  onClose,
  onOpen,
  onReset,
  remainingSeconds,
}: ActionTimerButtonProps) {
  if (!isOpen) {
    return (
      <button
        className="btn-press-in fixed right-4 bottom-4 z-70 flex size-14 items-center justify-center rounded-full border border-amber-100/50 bg-amber-300 text-amber-950 shadow-[0_14px_40px_rgba(0,0,0,0.5)] mdl:hidden"
        type="button"
        aria-label={`${ACTION_TIMER_DURATION_SECONDS}초 액션 타이머 다시 열기`}
        onClick={onOpen}
      >
        <TimerReset size={24} strokeWidth={2.5} />
      </button>
    );
  }

  return (
    <div
      className={
        compact
          ? "fixed right-4 bottom-4 z-70 mdl:hidden"
          : "fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-black/80 px-4 backdrop-blur-sm mdl:hidden"
      }
    >
      <button
        className={`btn-press-in flex items-center justify-center border border-amber-100/55 bg-[radial-gradient(circle_at_50%_32%,#fde68a_0%,#fbbf24_48%,#d97706_100%)] text-amber-950 shadow-[0_24px_80px_rgba(0,0,0,0.62),0_0_45px_rgba(251,191,36,0.24)] disabled:cursor-wait disabled:opacity-80 ${
          compact
            ? "size-24 rounded-[2rem]"
            : "h-[46svh] max-h-[24rem] min-h-64 w-[78vw] max-w-[24rem] rounded-[3rem]"
        }`}
        type="button"
        aria-label={`액션 타이머를 ${ACTION_TIMER_DURATION_SECONDS}초로 ${remainingSeconds === ACTION_TIMER_DURATION_SECONDS ? "시작" : "리셋"}`}
        disabled={isResetting}
        onClick={() => void onReset()}
      >
        <span
          className={
            compact
              ? "text-4xl leading-none font-black tabular-nums"
              : "text-[clamp(5rem,28vw,9rem)] leading-none font-black tracking-[-0.08em] tabular-nums"
          }
        >
          {remainingSeconds}
        </span>
      </button>

      {!compact && onClose ? (
        <button
          className="btn-press-in flex min-h-12 w-[min(78vw,24rem)] items-center justify-center rounded-full border border-white/18 bg-white/10 px-5 text-base font-black text-white shadow-[0_12px_34px_rgba(0,0,0,0.38)] transition hover:bg-white/16"
          type="button"
          onClick={onClose}
        >
          닫기
        </button>
      ) : null}

      {errorMessage ? (
        <p
          className={`rounded-full bg-rose-950/95 px-3 py-2 text-center text-xs font-bold text-rose-100 shadow-lg ${
            compact
              ? "absolute right-0 bottom-[6.75rem] w-52"
              : "w-[min(78vw,24rem)]"
          }`}
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
