"use client"

import { Copy, FileText, MessageSquare, MoreHorizontal, Send, Smile, X } from "lucide-react"

import type { ChatMessage } from "@/features/meeting-room/types"

export function ChatPanel({
  title,
  messages,
  participantId,
  chatText,
  onTextChange,
  onSubmit,
  onClose,
}: {
  title: string
  messages: ChatMessage[]
  participantId: string
  chatText: string
  onTextChange: (value: string) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onClose: () => void
}) {
  return (
    <aside className="absolute inset-y-0 right-0 z-30 flex w-full max-w-[560px] shrink-0 flex-col bg-[#fffaf2] text-[#24150f] shadow-[-18px_0_42px_rgba(0,0,0,0.26)] lg:relative lg:z-auto lg:shadow-none">
      <div className="relative flex h-14 items-center justify-center border-b border-[#24150f]/10 px-5">
        <MessageSquare className="absolute left-4 size-5 text-[#129b89] sm:left-5" />
        <h2 className="max-w-[210px] truncate text-base font-black sm:max-w-[360px] sm:text-xl">{title}</h2>
        <div className="absolute right-4 flex items-center gap-3 text-[#7b6455]">
          <button type="button" aria-label="Pop out">
            <Copy className="size-5" />
          </button>
          <button type="button" onClick={onClose} aria-label="Close chat">
            <X className="size-6" />
          </button>
        </div>
      </div>
      <div className="px-4 py-4 text-center text-sm leading-snug text-[#7b6455] sm:px-8 sm:py-5 sm:text-base">
        Messages sent here stay with this Syunc UP room.
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-6">
        {messages.map((message) => (
          <div key={message.id} className={message.from === participantId ? "text-right" : ""}>
            <p className="text-xs font-black text-[#7b6455]">{message.fromName}</p>
            <p
              className={`mt-1 inline-block max-w-[86%] rounded-2xl px-4 py-2 text-left text-base ${
                message.from === participantId ? "bg-[#24150f] text-[#fff9ef]" : "bg-white text-[#24150f]"
              }`}
            >
              {message.text}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={onSubmit} className="border-t border-[#24150f]/10 bg-[#fffaf2]">
        <div className="bg-white py-2 text-center text-sm text-[#7b6455]">Who can see your messages?</div>
        <div className="px-4 pt-3 text-sm sm:text-lg">
          to: <span className="rounded-full bg-[#129b89] px-3 py-1 font-bold text-white sm:px-4">Meeting Group Chat</span>
        </div>
        <textarea
          value={chatText}
          onChange={(event) => onTextChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }
          }}
          placeholder="Type message here ..."
          className="h-24 w-full resize-none bg-[#fffaf2] px-4 py-3 text-base font-bold outline-none placeholder:text-[#9b8373] sm:text-lg"
        />
        <div className="flex items-center justify-between px-4 pb-4 text-[#7b6455]">
          <div className="flex items-center gap-5">
            <FileText className="size-5" />
            <Smile className="size-5" />
            <MoreHorizontal className="size-6" />
          </div>
          <button
            type="submit"
            disabled={!chatText.trim()}
            className="flex size-9 items-center justify-center rounded-lg bg-[#e8ded1] text-[#9b8373] enabled:bg-[#ff6b4a] enabled:text-[#24150f]"
            aria-label="Send message"
          >
            <Send className="size-5" />
          </button>
        </div>
      </form>
    </aside>
  )
}
