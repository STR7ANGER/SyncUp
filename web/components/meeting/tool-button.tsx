"use client"

export function ToolButton({
  icon: Icon,
  label,
  onClick,
  active = false,
  danger = false,
  green = false,
  badge = 0,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  onClick: () => void
  active?: boolean
  danger?: boolean
  green?: boolean
  badge?: number
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-w-12 shrink-0 flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-white sm:min-w-14 sm:px-2.5 lg:min-w-16 lg:px-3 ${active ? "bg-[#ff6b4a]/22 text-[#fff9ef]" : "hover:bg-white/10"}`}
    >
      <span className={`relative ${green ? "rounded-md bg-[#b8f05a] p-1 text-[#24150f]" : danger ? "text-[#ff6b4a]" : ""}`}>
        <Icon className="size-5 sm:size-6 lg:size-7" />
        {badge > 0 ? (
          <span className="absolute -top-2 -right-2 flex min-w-5 items-center justify-center rounded-full bg-[#ff6b4a] px-1.5 text-[11px] font-black leading-5 text-[#24150f] ring-2 ring-black">
            {badge > 99 ? "99+" : badge}
          </span>
        ) : null}
      </span>
      <span className="max-w-16 truncate text-[11px] leading-tight sm:text-xs lg:text-base">{label}</span>
    </button>
  )
}
