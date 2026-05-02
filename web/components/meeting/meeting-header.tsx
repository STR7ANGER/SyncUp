"use client"

import { Copy, ShieldCheck, Video } from "lucide-react"

export function MeetingHeader({
  showChrome,
  inviteLink,
}: {
  showChrome: boolean
  inviteLink: string
}) {
  return (
    <header
      className={`flex items-center justify-between gap-3 overflow-hidden border-b border-white/10 bg-[#120d0a]/95 px-3 transition-[height,opacity] duration-200 backdrop-blur sm:px-5 lg:px-8 ${
        showChrome ? "h-[58px] opacity-100 sm:h-[70px]" : "h-0 opacity-0"
      }`}
    >
      <div className="leading-none">
        <p className="text-[13px] font-black tracking-tight text-[#ff6b4a] sm:text-[15px]">Syunc UP</p>
        <p className="text-lg font-black sm:text-2xl">Studio Room</p>
      </div>
      <div className="flex items-center gap-3 text-white/90 sm:gap-6">
        <ShieldCheck className="size-5 fill-[#b8f05a] text-[#b8f05a] sm:size-6" />
        <span className="hidden h-9 w-px bg-white/25 sm:block" />
        <button type="button" className="inline-flex items-center gap-1.5 text-sm sm:gap-2 sm:text-lg">
          <Video className="size-5" />
          View
        </button>
        <button type="button" onClick={() => navigator.clipboard.writeText(inviteLink)} aria-label="Copy invite">
          <Copy className="size-6" />
        </button>
      </div>
    </header>
  )
}
