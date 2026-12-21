"use client";

import {
  ArrowLeft,
  Check,
  ChevronDown,
  History,
  Loader2,
  RotateCcw,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import {
  getGameApiErrorMessage,
  getTournamentGamePlayers,
  type HoldemMember,
  type TournamentGameRecord,
} from "@/api";
import { CURRENT_SEASON } from "@/constants";
import {
  useActiveTournamentGame,
  useCompleteTournamentGameRanking,
  useCreateTournamentGame,
  useDeleteTournamentGame,
  useTournamentGames,
} from "@/hooks";
import {
  parseTournamentDateTimeForDisplay,
  TOURNAMENT_DISPLAY_TIME_ZONE,
} from "@/lib";

import BackHoldemSetupModal from "./BackHoldemSetupModal";
import GameDeleteConfirmModal from "./GameDeleteConfirmModal";

const gameScope = {
  gameType: "BACK_HOLDEM" as const,
  seasonId: CURRENT_SEASON.id,
};

const formatGameDate = (value: string) =>
  new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
    timeZone: TOURNAMENT_DISPLAY_TIME_ZONE,
  }).format(parseTournamentDateTimeForDisplay(value));

type RankingDraft = {
  gameId: string | null;
  participantIds: number[];
};

export default function BackHoldemPage() {
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [gamePendingDelete, setGamePendingDelete] =
    useState<TournamentGameRecord | null>(null);
  const [rankingDraft, setRankingDraft] = useState<RankingDraft>({
    gameId: null,
    participantIds: [],
  });
  const activeGameQuery = useActiveTournamentGame(gameScope);
  const gamesQuery = useTournamentGames(gameScope, 1, 10);
  const createGameMutation = useCreateTournamentGame(gameScope);
  const deleteGameMutation = useDeleteTournamentGame(gameScope);
  const completeRankingMutation =
    useCompleteTournamentGameRanking(gameScope);
  const currentGame = activeGameQuery.data ?? null;
  const players = useMemo(
    () => (currentGame ? getTournamentGamePlayers(currentGame) : []),
    [currentGame]
  );
  const rankedIds =
    rankingDraft.gameId === currentGame?.id
      ? rankingDraft.participantIds
      : [];
  const rankedIdSet = useMemo(() => new Set(rankedIds), [rankedIds]);
  const remainingPlayers = players.filter(
    (player) => !rankedIdSet.has(player.id)
  );
  const rankedPlayers = rankedIds
    .map((participantId) =>
      players.find((player) => player.id === participantId)
    )
    .filter((player) => player !== undefined);

  useEffect(() => {
    if (!currentGame) {
      setRankingDraft({ gameId: null, participantIds: [] });
      return;
    }

    const storageKey = `back-holdem-elimination-order:${currentGame.id}`;
    const validIds = new Set(
      getTournamentGamePlayers(currentGame).map((player) => player.id)
    );

    try {
      const storedValue = JSON.parse(
        window.localStorage.getItem(storageKey) ?? "[]"
      );
      const participantIds = Array.isArray(storedValue)
        ? storedValue.filter(
            (value, index, values): value is number =>
              Number.isInteger(value) &&
              validIds.has(value) &&
              values.indexOf(value) === index
          )
        : [];
      setRankingDraft({ gameId: currentGame.id, participantIds });
    } catch {
      window.localStorage.removeItem(storageKey);
      setRankingDraft({ gameId: currentGame.id, participantIds: [] });
    }
  }, [currentGame?.id]);

  useEffect(() => {
    if (!currentGame || rankingDraft.gameId !== currentGame.id) {
      return;
    }

    window.localStorage.setItem(
      `back-holdem-elimination-order:${currentGame.id}`,
      JSON.stringify(rankingDraft.participantIds)
    );
  }, [currentGame?.id, rankingDraft]);

  const addRanking = (participantId: number) => {
    if (!currentGame || rankedIdSet.has(participantId)) {
      return;
    }
    setRankingDraft((draft) => ({
      gameId: currentGame.id,
      participantIds: [...draft.participantIds, participantId],
    }));
  };

  const undoRanking = () => {
    if (!currentGame) {
      return;
    }
    setRankingDraft((draft) => ({
      gameId: currentGame.id,
      participantIds: draft.participantIds.slice(0, -1),
    }));
  };

  const completedGames = gamesQuery.data?.items ?? [];

  return (
    <main className="relative min-h-svh overflow-x-hidden bg-[#050816] px-4 py-5 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute right-[-8rem] bottom-[-8rem] h-80 w-80 rounded-full bg-sky-400/8 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-2.5rem)] max-w-xl flex-col gap-4">
        <header className="grid grid-cols-[2.75rem_1fr_2.75rem] items-center gap-3">
          <Link
            className="btn-press-in flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white/80"
            href="/"
            aria-label="타이머 선택으로 돌아가기"
          >
            <ArrowLeft size={20} />
          </Link>
          <div className="text-center">
            <p className="text-[10px] font-bold tracking-[0.22em] text-amber-200/60 uppercase">
              Ring Game
            </p>
            <h1 className="mt-1 text-2xl font-black">뒷홀덤</h1>
          </div>
        </header>

        {activeGameQuery.isPending ? (
          <section className="flex min-h-72 items-center justify-center rounded-3xl border border-white/10 bg-white/6">
            <Loader2 className="animate-spin text-white/55" size={28} />
          </section>
        ) : activeGameQuery.isError ? (
          <section className="rounded-3xl border border-rose-200/18 bg-rose-200/8 p-5 text-center">
            <p className="text-sm font-semibold text-rose-100">
              {getGameApiErrorMessage(
                activeGameQuery.error,
                "진행 중인 게임을 불러오지 못했습니다."
              )}
            </p>
          </section>
        ) : currentGame ? (
          <>
            <section className="rounded-3xl border border-emerald-200/18 bg-emerald-200/8 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-black tracking-[0.1em] text-emerald-100/70 uppercase">
                    진행 중인 게임
                  </p>
                  <p className="mt-1 text-xl font-black">참가자 {players.length}명</p>
                </div>
                <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-200/12 text-emerald-100">
                  <Users size={21} />
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/6 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-white/45">
                    탈락 순서 입력
                  </p>
                  <h2 className="mt-1 text-xl font-black text-white">
                    {rankedIds.length < players.length
                      ? `${players.length - rankedIds.length}위 선택`
                      : "순위 입력 완료"}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-white/40">
                    탈락한 플레이어를 바로 눌러주세요.
                  </p>
                </div>
                <button
                  className="btn-press-in inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/6 px-3 text-xs font-bold text-white/60 disabled:opacity-30"
                  type="button"
                  disabled={rankedIds.length === 0}
                  onClick={undoRanking}
                >
                  <RotateCcw size={14} />
                  되돌리기
                </button>
              </div>

              {rankedPlayers.length > 0 ? (
                <div className="mt-4 grid gap-2">
                  {rankedPlayers.map((player, index) => (
                    <div
                      className="flex min-h-11 items-center gap-3 rounded-xl bg-black/20 px-3"
                      key={player.id}
                    >
                      <span className="flex h-7 w-9 shrink-0 items-center justify-center rounded-full bg-amber-200/12 text-xs font-black text-amber-100">
                        {players.length - index}위
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-bold text-white/80">
                        {player.nicknameSnapshot}
                      </span>
                      <Check className="text-emerald-200/70" size={16} />
                    </div>
                  ))}
                </div>
              ) : null}

              {remainingPlayers.length > 0 ? (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {remainingPlayers.map((player) => (
                    <button
                      className="btn-press-in min-h-14 rounded-2xl border border-white/10 bg-white/6 px-3 text-sm font-black text-white/85 hover:bg-white/10"
                      type="button"
                      disabled={completeRankingMutation.isPending}
                      key={player.id}
                      onClick={() => addRanking(player.id)}
                    >
                      {player.nicknameSnapshot}
                    </button>
                  ))}
                </div>
              ) : null}

              {completeRankingMutation.isError ? (
                <p className="mt-4 text-sm font-semibold text-rose-200">
                  {getGameApiErrorMessage(
                    completeRankingMutation.error,
                    "순위를 저장하지 못했습니다."
                  )}
                </p>
              ) : null}

              <button
                className="btn-press-in mt-4 min-h-12 w-full rounded-full bg-amber-200 px-5 text-sm font-black text-black disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-white/30"
                type="button"
                disabled={
                  rankedIds.length !== players.length ||
                  completeRankingMutation.isPending
                }
                onClick={() => {
                  completeRankingMutation.mutate(
                    {
                      gameId: currentGame.id,
                      participantIds: [...rankedIds].reverse(),
                    },
                    {
                      onSuccess: () => {
                        window.localStorage.removeItem(
                          `back-holdem-elimination-order:${currentGame.id}`
                        );
                        setRankingDraft({
                          gameId: null,
                          participantIds: [],
                        });
                      },
                    }
                  );
                }}
              >
                {completeRankingMutation.isPending
                  ? "저장 중..."
                  : "전체 순위 저장 및 게임 종료"}
              </button>
            </section>
          </>
        ) : (
          <section className="rounded-3xl border border-white/10 bg-white/6 p-5 text-center shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-amber-200/10 text-amber-100">
              <Trophy size={26} />
            </div>
            <h2 className="mt-4 text-xl font-black">새 게임을 시작하세요</h2>
            <p className="mt-2 text-sm leading-6 text-white/48">
              참여 인원을 정하고 탈락할 때마다 꼴등부터 순서대로 기록합니다.
            </p>
            <button
              className="btn-press-in mt-5 min-h-12 w-full rounded-full bg-amber-200 px-5 text-sm font-black text-black"
              type="button"
              onClick={() => {
                createGameMutation.reset();
                setIsSetupOpen(true);
              }}
            >
              참여 인원 선택
            </button>
          </section>
        )}

        <section className="pb-4">
          <div className="mb-3 flex items-center gap-2 px-1">
            <History className="text-white/40" size={17} />
            <h2 className="text-sm font-black text-white/65">최근 게임 기록</h2>
          </div>

          {gamesQuery.isPending ? (
            <div className="flex min-h-32 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03]">
              <Loader2 className="animate-spin text-white/40" size={22} />
            </div>
          ) : completedGames.length > 0 ? (
            <div className="grid gap-2">
              {completedGames.map((game) => {
                const rankings = getTournamentGamePlayers(game).sort(
                  (left, right) =>
                    (left.finishPosition ?? Number.MAX_SAFE_INTEGER) -
                    (right.finishPosition ?? Number.MAX_SAFE_INTEGER)
                );

                return (
                  <details
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    key={game.id}
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                      <div>
                        <p className="text-sm font-black text-white/80">
                          {formatGameDate(game.startedAt)}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-white/40">
                          참가자 {rankings.length}명
                        </p>
                      </div>
                      <ChevronDown
                        className="text-white/40 transition group-open:rotate-180"
                        size={18}
                      />
                    </summary>
                    <div className="mt-3 grid gap-1.5 border-t border-white/8 pt-3">
                      {rankings.map((player, index) => (
                        <div
                          className="flex items-center gap-3 rounded-xl bg-black/18 px-3 py-2.5"
                          key={player.id}
                        >
                          <span className="w-7 text-center text-sm font-black text-amber-100/75">
                            {player.finishPosition ?? index + 1}위
                          </span>
                          <span className="text-sm font-bold text-white/75">
                            {player.nicknameSnapshot}
                          </span>
                        </div>
                      ))}

                      <div className="mt-1 flex justify-end border-t border-white/8 pt-3">
                        <button
                          className="btn-press-in inline-flex min-h-10 items-center gap-1.5 rounded-full border border-rose-200/16 bg-rose-200/7 px-4 text-xs font-bold text-rose-100/75 hover:bg-rose-200/12"
                          type="button"
                          onClick={() => {
                            deleteGameMutation.reset();
                            setGamePendingDelete(game);
                          }}
                        >
                          <Trash2 size={14} />
                          기록 삭제
                        </button>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-8 text-center text-sm font-semibold text-white/35">
              저장된 게임이 없습니다.
            </div>
          )}
        </section>
      </div>

      {isSetupOpen ? (
        <BackHoldemSetupModal
          errorMessage={
            createGameMutation.isError
              ? getGameApiErrorMessage(
                  createGameMutation.error,
                  "게임을 시작하지 못했습니다."
                )
              : undefined
          }
          isSubmitting={createGameMutation.isPending}
          onCancel={() => {
            if (!createGameMutation.isPending) {
              setIsSetupOpen(false);
            }
          }}
          onConfirm={(selectedPlayers: HoldemMember[]) => {
            createGameMutation.mutate(
              {
                ...gameScope,
                isMysteryBounty: false,
                playerIds: selectedPlayers.map((player) => player.id),
              },
              {
                onSuccess: () => setIsSetupOpen(false),
              }
            );
          }}
        />
      ) : null}

      {gamePendingDelete ? (
        <GameDeleteConfirmModal
          errorMessage={
            deleteGameMutation.isError
              ? getGameApiErrorMessage(
                  deleteGameMutation.error,
                  "게임 기록을 삭제하지 못했습니다."
                )
              : undefined
          }
          game={gamePendingDelete}
          isSubmitting={deleteGameMutation.isPending}
          onCancel={() => {
            if (!deleteGameMutation.isPending) {
              setGamePendingDelete(null);
            }
          }}
          onConfirm={() => {
            deleteGameMutation.mutate(gamePendingDelete.id, {
              onSuccess: () => setGamePendingDelete(null),
            });
          }}
        />
      ) : null}
    </main>
  );
}
