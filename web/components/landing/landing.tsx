"use client"

import Link from "next/link"
import {
  CalendarDays,
  MessageSquare,
  MonitorUp,
  Sparkles,
  Users,
  Video,
} from "lucide-react"

import { LandingFloatingWidgets } from "@/components/landing/landing-floating-widgets"

const featureCards = [
  {
    icon: Video,
    title: "Instant rooms",
    body: "Start a room in one click, invite people, and keep camera, mic, screen share, chat, and host controls exactly where you expect them.",
  },
  {
    icon: CalendarDays,
    title: "Simple scheduling",
    body: "Create planned sessions with title, time, duration, and invitees without wading through enterprise clutter.",
  },
  {
    icon: MessageSquare,
    title: "Human chat",
    body: "Keep side conversations, links, and quick notes inside the room so the meeting stays focused.",
  },
]

const workflow = [
  "Open your personal studio",
  "Start, join, or schedule",
  "Share the link",
  "Meet without the noise",
]

export function LandingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#fff7ea] pt-[86px] text-[#24150f]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,107,74,0.20),transparent_30%),radial-gradient(circle_at_80%_12%,rgba(18,155,137,0.18),transparent_28%),linear-gradient(180deg,#fff7ea_0%,#f8ead4_100%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-86px)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
          <div>
            <p className="inline-flex rounded-full border border-[#24150f]/15 bg-white/55 px-3 py-1 text-[13px] font-bold text-[#129b89] shadow-sm">
              Your calm corner for live conversations
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.6rem,8vw,6.6rem)] font-black leading-[0.9] tracking-tight">
              Meet like it is your own room.
            </h1>
            <p className="mt-6 max-w-2xl text-[18px] leading-8 text-[#5b4638]">
              Syunc UP keeps video meetings personal, warm, and fast. No
              corporate maze, no borrowed identity, just a polished space for
              calls, classes, planning, and catch-ups.
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#24150f] px-6 text-[15px] font-black text-[#fff9ef] shadow-[0_14px_32px_rgba(36,21,15,0.22)] transition hover:-translate-y-0.5"
              >
                Create your space
              </Link>
              <Link
                href="/join"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#24150f]/20 bg-white/70 px-6 text-[15px] font-black text-[#24150f] transition hover:bg-white"
              >
                Join a meeting
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="rounded-[28px] border border-[#24150f]/10 bg-[#24150f] p-3 shadow-[0_28px_70px_rgba(36,21,15,0.26)]">
              <div className="overflow-hidden rounded-[22px] bg-[#101010]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-[#fff9ef]">
                  <span className="text-sm font-black">Syunc UP Studio</span>
                  <span className="rounded-full bg-[#b8f05a] px-2 py-0.5 text-[11px] font-black text-[#24150f]">
                    live
                  </span>
                </div>
                <div className="grid aspect-[1.08/1] grid-cols-2 gap-2 p-3">
                  {["You", "Aarav", "Maya", "Design desk"].map((name, index) => (
                    <div
                      key={name}
                      className="relative overflow-hidden rounded-xl bg-[linear-gradient(135deg,#2b241f,#111)]"
                    >
                      <div
                        className={`absolute inset-0 opacity-80 ${
                          index === 0
                            ? "bg-[radial-gradient(circle_at_35%_30%,#ff6b4a,transparent_34%)]"
                            : index === 1
                              ? "bg-[radial-gradient(circle_at_62%_28%,#129b89,transparent_34%)]"
                              : index === 2
                                ? "bg-[radial-gradient(circle_at_45%_42%,#b8f05a,transparent_32%)]"
                                : "bg-[radial-gradient(circle_at_48%_42%,#f2c14e,transparent_34%)]"
                        }`}
                      />
                      <span className="absolute bottom-2 left-2 rounded-md bg-black/55 px-2 py-1 text-xs font-bold text-white">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-3 border-t border-white/10 px-4 py-3 text-white">
                  {[Video, Users, MonitorUp, Sparkles].map((Icon, index) => (
                    <span
                      key={index}
                      className="grid size-10 place-items-center rounded-lg bg-white/10"
                    >
                      <Icon className="size-5" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fffaf2] px-4 py-16 text-[#24150f] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-3">
            {featureCards.map((card) => {
              const Icon = card.icon
              return (
                <article
                  key={card.title}
                  className="rounded-lg border border-[#24150f]/10 bg-white p-6 shadow-[0_14px_36px_rgba(36,21,15,0.08)]"
                >
                  <span className="grid size-11 place-items-center rounded-lg bg-[#b8f05a] text-[#24150f]">
                    <Icon className="size-5" />
                  </span>
                  <h2 className="mt-5 text-2xl font-black tracking-tight">
                    {card.title}
                  </h2>
                  <p className="mt-3 leading-7 text-[#6a5142]">{card.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#24150f] px-4 py-16 text-[#fff9ef] sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#b8f05a]">
              Personal workflow
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Built for the way one person actually runs their day.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {workflow.map((item, index) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.06] p-5"
              >
                <span className="text-sm font-black text-[#ff6b4a]">
                  0{index + 1}
                </span>
                <p className="mt-4 text-xl font-black">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff7ea] px-4 py-16 text-center text-[#24150f] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Ready when you are.
          </h2>
          <p className="mt-4 text-lg leading-8 text-[#6a5142]">
            Start from your dashboard, jump into a shared link, or schedule the
            next conversation. Syunc UP keeps the useful parts and leaves the
            corporate costume behind.
          </p>
          <Link
            href="/myhome"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-[#ff6b4a] px-7 text-[15px] font-black text-[#24150f] shadow-[0_14px_30px_rgba(255,107,74,0.24)]"
          >
            Open dashboard
          </Link>
        </div>
      </section>

      <LandingFloatingWidgets />
    </>
  )
}
