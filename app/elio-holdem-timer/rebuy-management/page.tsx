"use client";

import { TournamentRebuyManagementPage } from "@/components";
import { CURRENT_SEASON } from "@/constants";
import { useElioHoldemRebuyStore } from "@/store";

export default function ElioHoldemRebuyManagementPage() {
  return (
    <TournamentRebuyManagementPage
      gameType="ELIO_HOLDEM"
      seasonId={CURRENT_SEASON.id}
      timerHref="/elio-holdem-timer"
      timerLabel="홀덤 타이머"
      useRebuyStore={useElioHoldemRebuyStore}
    />
  );
}
