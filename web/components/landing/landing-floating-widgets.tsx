"use client"

import { useState } from "react"
import { MessageCircle, Send, X } from "lucide-react"

const quickReplies = [
  "How do I join?",
  "Start a room",
  "Schedule a meeting",
  "Invite someone",
]

export function LandingFloatingWidgets() {
  const [showCookie, setShowCookie] = useState(true)
  const [showAgent, setShowAgent] = useState(false)

  return (
    <>
      {showCookie ? (
        <div className="fixed right-3 bottom-3 left-3 z-[70] rounded-lg border border-[#24150f]/10 bg-[#fffaf2] p-4 text-[#24150f] shadow-[0_18px_48px_rgba(36,21,15,0.18)] sm:right-auto sm:left-4 sm:max-w-[420px]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-black">Syunc UP privacy choices</h2>
              <p className="mt-1 text-[13px] leading-5 text-[#6a5142]">
                We use only the essentials for this demo experience. You can
                dismiss this note whenever you like.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCookie(false)}
              aria-label="Close privacy notice"
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-[#7b6455]"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      ) : null}

      {showAgent ? (
        <div className="fixed right-3 bottom-[76px] left-3 z-[80] flex h-[min(430px,calc(100dvh-96px))] flex-col overflow-hidden rounded-lg border border-[#24150f]/10 bg-[#fffaf2] text-[#24150f] shadow-[0_20px_60px_rgba(36,21,15,0.24)] sm:right-4 sm:left-auto sm:w-[380px]">
          <div className="flex h-14 items-center justify-between bg-[#24150f] px-4 text-[#fff9ef]">
            <div>
              <p className="text-sm font-black text-[#ff6b4a]">Syunc UP</p>
              <p className="text-xs font-bold text-[#fff9ef]/70">Studio helper</p>
            </div>
            <button type="button" onClick={() => setShowAgent(false)} aria-label="Close helper">
              <X className="size-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="max-w-[82%] rounded-lg rounded-tl-sm bg-white px-4 py-3 text-sm font-bold leading-6 shadow-sm">
              Hi, I can help you find your way around Syunc UP.
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  className="rounded-full border border-[#129b89]/25 bg-white px-3 py-1.5 text-xs font-black text-[#129b89]"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-[#24150f]/10 p-3">
            <input
              placeholder="Ask about meetings"
              className="h-10 min-w-0 flex-1 rounded-lg border border-[#24150f]/12 bg-white px-3 text-sm font-bold outline-none placeholder:text-[#9b8373]"
            />
            <button type="button" aria-label="Send" className="grid size-10 place-items-center rounded-lg bg-[#ff6b4a] text-[#24150f]">
              <Send className="size-4" />
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setShowAgent((open) => !open)}
        aria-label="Open Syunc UP helper"
        className="fixed right-4 bottom-4 z-[75] grid size-13 place-items-center rounded-lg bg-[#24150f] text-[#fff9ef] shadow-[0_14px_36px_rgba(36,21,15,0.24)]"
      >
        <MessageCircle className="size-6" />
      </button>
    </>
  )
}
