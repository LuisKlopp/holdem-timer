import axios from "axios";

import type { TournamentGameScope } from "./games";

export const ACTION_TIMER_DURATION_SECONDS = 15;

export type ActionTimerEvent = TournamentGameScope & {
  durationSeconds: number;
  endsAt: string;
  id: string;
  startedAt: string;
};

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "");

const actionTimersApi = axios.create({
  baseURL: apiUrl,
});

const requireApiUrl = () => {
  if (!apiUrl) {
    throw new Error(
      "홀덤 API 주소가 설정되지 않았습니다. NEXT_PUBLIC_BASE_URL을 확인해 주세요."
    );
  }

  return apiUrl;
};

export const resetActionTimer = async (scope: TournamentGameScope) => {
  requireApiUrl();
  const response = await actionTimersApi.post<ActionTimerEvent>(
    "/action-timers",
    scope
  );

  return response.data;
};

export const getActionTimerStreamUrl = ({
  gameType,
  seasonId,
}: TournamentGameScope) => {
  const searchParams = new URLSearchParams({
    gameType,
    seasonId: String(seasonId),
  });

  return `${requireApiUrl()}/action-timers/stream?${searchParams.toString()}`;
};

export const isActionTimerEvent = (
  value: unknown
): value is ActionTimerEvent => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const timer = value as Partial<ActionTimerEvent>;

  return (
    typeof timer.id === "string" &&
    typeof timer.gameType === "string" &&
    typeof timer.seasonId === "number" &&
    typeof timer.durationSeconds === "number" &&
    typeof timer.startedAt === "string" &&
    typeof timer.endsAt === "string"
  );
};
