import { ArrowRight, Layers3, MessageSquareText, Timer } from "lucide-react";
import Link from "next/link";

import { CURRENT_SEASON } from "@/constants";

const timerRoutes = [
  {
    href: "/elio-holdem-timer",
    icon: Timer,
    title: `엘리오 홀덤 타이머 - ${CURRENT_SEASON.label}`,
  },
  {
    href: "/feedback-tournament-timer",
    icon: MessageSquareText,
    title: "피드백 토너먼트 타이머",
  },
  {
    href: "/back-holdem",
    icon: Layers3,
    title: "뒷홀덤",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-[#050816] px-4 py-6 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-136 w-136 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-24 h-96 w-[24rem] rounded-full bg-red-500/10 blur-3xl" />
        <div className="absolute top-[18%] -right-20 h-80 w-[20rem] rounded-full bg-sky-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-3rem)] w-full flex-col justify-center gap-6 sm:gap-7">
        <header className="text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-amber-200/60 uppercase">
            Tournament Timer
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[0.08em] text-white sm:text-5xl">
            타이머 선택
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/55 sm:text-base">
            진행할 토너먼트에 맞는 타이머를 선택하세요.
          </p>
        </header>

        <section className="mx-auto grid w-full gap-3 md:w-2/3 xl:w-1/2 2xl:w-1/3">
          {timerRoutes.map((route) => {
            const Icon = route.icon;

            return (
              <Link
                className="btn-press-in group flex min-h-20 items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-3 shadow-[0_14px_38px_rgba(0,0,0,0.28)] backdrop-blur-sm transition hover:border-amber-200/30 hover:bg-white/10 sm:min-h-24 sm:gap-4 sm:p-5"
                href={route.href}
                key={route.href}
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-amber-200/24 bg-amber-200/10 text-amber-100 sm:size-12">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-sm leading-tight font-bold whitespace-nowrap text-white sm:text-xl">
                    {route.title}
                  </h2>
                </div>

                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white/65 transition group-hover:border-amber-200/25 group-hover:text-amber-100 sm:size-9">
                  <ArrowRight size={17} />
                </span>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}
