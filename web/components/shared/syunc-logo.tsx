import Link from "next/link"

import { cn } from "@/lib/utils"

export function SyuncLogo({
  href = "/",
  light = false,
  compact = false,
  className,
}: {
  href?: string
  light?: boolean
  compact?: boolean
  className?: string
}) {
  const mark = (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="grid size-9 place-items-center rounded-lg bg-[#ff6b4a] text-[14px] font-black text-[#24150f] shadow-[inset_0_-6px_0_rgba(36,21,15,0.12)]">
        SU
      </span>
      {!compact ? (
        <span
          className={cn(
            "text-[20px] font-black tracking-tight",
            light ? "text-[#fff9ef]" : "text-[#24150f]",
          )}
        >
          Syunc <span className="text-[#129b89]">UP</span>
        </span>
      ) : null}
    </span>
  )

  return href ? (
    <Link href={href} aria-label="Syunc UP home" className="shrink-0">
      {mark}
    </Link>
  ) : (
    mark
  )
}
