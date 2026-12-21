"use client";

import { Gift, Sparkles, X } from "lucide-react";
import { useEffect } from "react";

import type { TournamentGameParticipant } from "@/api";

type MysteryBountyRevealModalProps = {
  player: TournamentGameParticipant;
  onClose: () => void;
};

export default function MysteryBountyRevealModal({
  onClose,
  player,
}: MysteryBountyRevealModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center overflow-hidden bg-black/86 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mystery-bounty-title"
      onMouseDown={onClose}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/16 blur-3xl sm:size-120" />
        <Sparkles
          className="absolute top-[18%] left-[18%] text-amber-100/45"
          size={28}
        />
        <Sparkles
          className="absolute right-[16%] bottom-[22%] text-amber-100/30"
          size={22}
        />
      </div>

      <div
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-amber-200/24 bg-[#11101a] p-6 text-center shadow-[0_28px_100px_rgba(251,191,36,0.2)] sm:p-9"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="btn-press-in absolute top-4 right-4 flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white/55 hover:bg-white/10"
          type="button"
          aria-label="미스터리 바운티 공개 닫기"
          onClick={onClose}
        >
          <X size={19} />
        </button>

        <div className="mx-auto flex size-20 items-center justify-center rounded-full border border-amber-200/28 bg-amber-200/12 text-amber-100 shadow-[0_0_50px_rgba(251,191,36,0.18)]">
          <Gift size={38} />
        </div>
        <p className="mt-6 text-sm font-black tracking-[0.2em] text-amber-200/65 uppercase">
          Mystery Bounty
        </p>
        <h2
          className="mt-3 text-2xl font-black text-white sm:text-3xl"
          id="mystery-bounty-title"
        >
          미스터리 바운티는
        </h2>
        <p className="mt-5 text-4xl font-black break-words text-amber-100 sm:text-5xl">
          {player.nicknameSnapshot}
        </p>
        <p className="mt-3 text-lg font-bold text-white/72">님이었습니다!</p>

        <button
          className="btn-press-in mt-8 min-h-12 w-full rounded-full bg-amber-200 px-6 text-sm font-black text-black hover:bg-amber-100"
          type="button"
          onClick={onClose}
        >
          확인
        </button>
      </div>
    </div>
  );
}
