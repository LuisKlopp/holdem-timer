"use client";

import { useCallback, useEffect, useState } from "react";

import {
  ACTION_TIMER_DURATION_SECONDS,
  type ActionTimerEvent,
  getActionTimerStreamUrl,
  isActionTimerEvent,
  resetActionTimer,
  type TournamentGameScope,
} from "@/api";

const TICK_INTERVAL_MS = 200;

const getRemainingSeconds = (timer: ActionTimerEvent | null) => {
  if (!timer) {
    return ACTION_TIMER_DURATION_SECONDS;
  }

  return Math.min(
    timer.durationSeconds,
    Math.max(
      0,
      Math.ceil((new Date(timer.endsAt).getTime() - Date.now()) / 1000)
    )
  );
};

export const useActionTimer = (scope: TournamentGameScope) => {
  const [timer, setTimer] = useState<ActionTimerEvent | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(
    ACTION_TIMER_DURATION_SECONDS
  );
  const [isResetting, setIsResetting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setRemainingSeconds(getRemainingSeconds(timer));

    if (!timer || getRemainingSeconds(timer) === 0) {
      return;
    }

    const interval = window.setInterval(() => {
      const nextRemainingSeconds = getRemainingSeconds(timer);
      setRemainingSeconds(nextRemainingSeconds);

      if (nextRemainingSeconds === 0) {
        window.clearInterval(interval);
      }
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [timer]);

  useEffect(() => {
    let eventSource: EventSource;

    try {
      eventSource = new EventSource(getActionTimerStreamUrl(scope));
    } catch {
      setErrorMessage("카운트 서버에 연결할 수 없습니다.");
      return;
    }

    const handleOpen = () => setErrorMessage(null);
    const handleMessage = (event: MessageEvent<string>) => {
      try {
        const nextTimer: unknown = JSON.parse(event.data);

        if (isActionTimerEvent(nextTimer)) {
          setTimer(nextTimer);
          setErrorMessage(null);
        }
      } catch {
        // 잘못된 이벤트 하나가 이후 SSE 수신을 중단시키지 않도록 무시합니다.
      }
    };

    eventSource.addEventListener("open", handleOpen);
    eventSource.addEventListener("action-timer", handleMessage);

    return () => {
      eventSource.removeEventListener("open", handleOpen);
      eventSource.removeEventListener("action-timer", handleMessage);
      eventSource.close();
    };
  }, [scope.gameType, scope.seasonId]);

  const resetTimer = useCallback(async () => {
    if (isResetting) {
      return;
    }

    setIsResetting(true);
    setErrorMessage(null);

    try {
      const nextTimer = await resetActionTimer(scope);
      setTimer(nextTimer);
      setRemainingSeconds(ACTION_TIMER_DURATION_SECONDS);
    } catch {
      setErrorMessage(
        `${ACTION_TIMER_DURATION_SECONDS}초 카운트를 시작하지 못했습니다.`
      );
    } finally {
      setIsResetting(false);
    }
  }, [isResetting, scope]);

  return {
    errorMessage,
    isResetting,
    remainingSeconds,
    resetTimer,
  };
};
