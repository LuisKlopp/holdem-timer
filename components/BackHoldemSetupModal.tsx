"use client";

import { Check, Loader2, Search, Users, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { getPodiumApiErrorMessage, type HoldemMember } from "@/api";
import { useHoldemMembers } from "@/hooks";

const MIN_PLAYER_COUNT = 2;
const MAX_PLAYER_COUNT = 10;

type BackHoldemSetupModalProps = {
  errorMessage?: string;
  isSubmitting?: boolean;
  onCancel: () => void;
  onConfirm: (players: HoldemMember[]) => void;
};

export default function BackHoldemSetupModal({
  errorMessage,
  isSubmitting = false,
  onCancel,
  onConfirm,
}: BackHoldemSetupModalProps) {
  const membersQuery = useHoldemMembers();
  const [players, setPlayers] = useState<HoldemMember[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isSubmitting, onCancel]);

  const filteredMembers = useMemo(() => {
    const keyword = searchKeyword.trim().toLowerCase();
    if (!keyword) {
      return membersQuery.data ?? [];
    }
    return (membersQuery.data ?? []).filter((member) =>
      member.nickname.toLowerCase().includes(keyword)
    );
  }, [membersQuery.data, searchKeyword]);

  const togglePlayer = (member: HoldemMember) => {
    const isSelected = players.some((player) => player.id === member.id);
    if (isSelected) {
      setPlayers((currentPlayers) =>
        currentPlayers.filter((player) => player.id !== member.id)
      );
      return;
    }
    if (players.length < MAX_PLAYER_COUNT) {
      setPlayers((currentPlayers) => [...currentPlayers, member]);
    }
  };

  const canStart =
    players.length >= MIN_PLAYER_COUNT && players.length <= MAX_PLAYER_COUNT;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/78 backdrop-blur-sm sm:items-center sm:px-4 sm:py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="back-holdem-setup-title"
      onMouseDown={() => {
        if (!isSubmitting) {
          onCancel();
        }
      }}
    >
      <div
        className="flex h-[100svh] w-full max-w-2xl flex-col overflow-hidden bg-[#0b0d18] shadow-[0_24px_90px_rgba(0,0,0,0.65)] sm:max-h-[calc(100svh-3rem)] sm:rounded-[2rem] sm:border sm:border-white/12"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-200/60 uppercase">
              Back Holdem
            </p>
            <h2
              className="mt-1 text-2xl font-black text-white"
              id="back-holdem-setup-title"
            >
              참여 인원 선택
            </h2>
          </div>
          <button
            className="btn-press-in flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white/70"
            type="button"
            aria-label="참여 인원 선택 닫기"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            <X size={21} />
          </button>
        </header>

        <div className="border-b border-white/8 px-4 py-3 sm:px-6">
          <label className="relative block">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-white/35"
              size={18}
            />
            <span className="sr-only">멤버 검색</span>
            <input
              className="h-12 w-full rounded-full border border-white/10 bg-white/6 pr-4 pl-11 text-sm font-semibold text-white outline-none placeholder:text-white/30 focus:border-amber-200/40"
              type="search"
              value={searchKeyword}
              placeholder="닉네임으로 멤버 검색"
              onChange={(event) => setSearchKeyword(event.target.value)}
            />
          </label>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-white/55">
              플레이어를 2명 이상 선택하세요.
            </p>
            <span className="shrink-0 rounded-full bg-amber-200/12 px-3 py-1 text-xs font-black text-amber-100">
              {players.length}/{MAX_PLAYER_COUNT}
            </span>
          </div>

          {membersQuery.isPending ? (
            <div className="flex min-h-64 items-center justify-center text-white/55">
              <Loader2 className="animate-spin" size={28} />
            </div>
          ) : membersQuery.isError ? (
            <div className="flex min-h-64 flex-col items-center justify-center text-center text-sm font-semibold text-rose-100">
              <p>
                {getPodiumApiErrorMessage(
                  membersQuery.error,
                  "멤버를 불러오지 못했습니다."
                )}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {filteredMembers.map((member) => {
                const isSelected = players.some(
                  (player) => player.id === member.id
                );
                const isDisabled =
                  players.length >= MAX_PLAYER_COUNT && !isSelected;

                return (
                  <button
                    className={`btn-press-in flex min-h-14 items-center justify-between gap-2 rounded-2xl border px-3 text-left text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-35 ${
                      isSelected
                        ? "border-amber-200/55 bg-amber-200 text-black"
                        : "border-white/10 bg-white/6 text-white/82 hover:bg-white/10"
                    }`}
                    type="button"
                    disabled={isDisabled || isSubmitting}
                    key={member.id}
                    onClick={() => togglePlayer(member)}
                  >
                    <span className="min-w-0 break-words">
                      {member.nickname}
                    </span>
                    {isSelected ? <Check className="shrink-0" size={16} /> : null}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <footer className="border-t border-white/10 bg-black/20 p-4 sm:px-6">
          {errorMessage ? (
            <p className="mb-3 text-sm font-semibold text-rose-200">
              {errorMessage}
            </p>
          ) : null}
          <button
            className="btn-press-in flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-amber-200 px-6 text-sm font-black text-black disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-white/30"
            type="button"
            disabled={!canStart || isSubmitting}
            onClick={() => onConfirm(players)}
          >
            <Users size={18} />
            {isSubmitting ? "게임 생성 중..." : `${players.length}명으로 시작`}
          </button>
        </footer>
      </div>
    </div>
  );
}
