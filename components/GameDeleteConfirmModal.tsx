"use client";

import { Trash2, X } from "lucide-react";
import { useEffect } from "react";

import type { TournamentGameRecord } from "@/api";
import {
  parseTournamentDateTimeForDisplay,
  TOURNAMENT_DISPLAY_TIME_ZONE,
} from "@/lib";

type GameDeleteConfirmModalProps = {
  errorMessage?: string;
  game: TournamentGameRecord;
  isSubmitting?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

const formatGameDateTime = (value: string) =>
  new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TOURNAMENT_DISPLAY_TIME_ZONE,
  }).format(parseTournamentDateTimeForDisplay(value));

export default function GameDeleteConfirmModal({
  errorMessage,
  game,
  isSubmitting = false,
  onCancel,
  onConfirm,
}: GameDeleteConfirmModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isSubmitting, onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-delete-title"
      onMouseDown={() => {
        if (!isSubmitting) {
          onCancel();
        }
      }}
    >
      <div
        className="w-full max-w-md rounded-[1.75rem] border border-white/12 bg-[#0b0d18] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-6"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-200/12 text-rose-100">
            <Trash2 size={23} />
          </div>
          <button
            className="btn-press-in flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white/60 hover:bg-white/10 disabled:opacity-35"
            type="button"
            aria-label="게임 기록 삭제 확인 닫기"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            <X size={19} />
          </button>
        </div>

        <h2 className="mt-5 text-2xl font-black text-white" id="game-delete-title">
          게임 기록을 삭제할까요?
        </h2>
        <p className="mt-2 text-sm leading-6 font-medium text-white/55">
          {formatGameDateTime(game.startedAt)}에 시작한 게임과 참가자 기록이 함께
          삭제되며 복구할 수 없습니다.
        </p>

        {errorMessage ? (
          <p className="mt-4 text-sm font-semibold text-rose-200">
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-6 grid grid-cols-2 gap-2">
          <button
            className="btn-press-in min-h-12 rounded-full border border-white/10 bg-white/6 px-4 text-sm font-bold text-white/70 hover:bg-white/10"
            type="button"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            취소
          </button>
          <button
            className="btn-press-in min-h-12 rounded-full bg-rose-200 px-4 text-sm font-black text-rose-950 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-45"
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
          >
            {isSubmitting ? "삭제 중..." : "기록 삭제"}
          </button>
        </div>
      </div>
    </div>
  );
}
