"use client"

import Link from "next/link"
import { Clock, Copy } from "lucide-react"

import { formatMeetingTime, type Meeting } from "@/lib/api"

export function MeetingRow({ meeting }: { meeting: Meeting }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-[#24150f]/10 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="truncate text-[15px] font-black text-[#24150f]">{meeting.title}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-bold text-[#7b6455]">
          <Clock className="size-3.5" />
          {formatMeetingTime(meeting.starts_at)}
          <span className="hidden min-[420px]:inline">•</span>
          <span>{meeting.duration_minutes} min</span>
          <span className="hidden min-[420px]:inline">•</span>
          <span className="max-w-full truncate">ID {meeting.meeting_id}</span>
        </p>
      </div>
      <div className="flex shrink-0 items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(meeting.invite_link)}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-[#24150f]/14 text-[#5b4638] hover:bg-[#fff7ea]"
          aria-label="Copy invite link"
        >
          <Copy className="size-4" />
        </button>
        <Link
          href={`/join?meeting=${meeting.meeting_id}`}
          className="rounded-lg bg-[#24150f] px-3 py-1.5 text-[13px] font-black text-[#fff9ef] hover:bg-[#3a251b]"
        >
          Start
        </Link>
      </div>
    </div>
  )
}
