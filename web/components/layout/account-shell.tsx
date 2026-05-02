"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ReactNode } from "react"
import { useState } from "react"
import {
  Bot,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Copy,
  Edit3,
  ExternalLink,
  FileText,
  LogOut,
  MonitorUp,
  NotebookTabs,
  PanelLeft,
  Sparkles,
  Video,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { createInstantMeeting } from "@/lib/api"
import { AuthGuard } from "@/components/shared/auth-guard"
import { initials, useAuthStore } from "@/lib/auth-store"
import { SyuncLogo } from "@/components/shared/syunc-logo"

type AccountPage = "home" | "meetings"

const navItems = [
  { label: "Studio assistant", icon: Bot, badge: "New", external: true },
  { label: "Meetings", icon: Video, page: "meetings" as const },
  { label: "Recordings", icon: MonitorUp },
  { label: "Summaries", icon: ClipboardList },
  { label: "Hub", icon: PanelLeft, badge: "New", external: true },
  { label: "Whiteboards", icon: Edit3, external: true },
  { label: "Notes", icon: NotebookTabs },
  { label: "Clips", icon: Video, external: true },
  { label: "Notes", icon: FileText, external: true },
  { label: "Tasks", icon: ClipboardList, external: true },
  { label: "Scheduler", icon: CalendarDays, external: true },
]

const footerColumns = [
  {
    title: "About",
    links: [
      "Studio notes",
      "Personal rooms",
      "Updates",
      "Design log",
      "Integrations",
    ],
  },
  {
    title: "Tools",
    links: [
      "Web studio",
      "Room controls",
      "Browser join",
      "Calendar flow",
      "Invite links",
    ],
  },
  {
    title: "Personal",
    links: ["Start free", "Dashboard", "Schedule", "Join", "Host"],
  },
  {
    title: "Support",
    links: [
      "Test meeting",
      "Account",
      "Help center",
      "Learning",
      "Community",
      "Feedback",
      "Contact Us",
      "Accessibility",
      "Privacy and legal",
    ],
  },
]

const legalLinks = [
  "Terms",
  "Privacy",
  "Trust Center",
  "Acceptable Use Guidelines",
  "Legal & Compliance",
  "Your Privacy Choices",
  "Cookie Preferences",
]

function AccountHeader() {
  const router = useRouter()
  const [creatingMeeting, setCreatingMeeting] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const user = useAuthStore((state) => state.user)
  const signOut = useAuthStore((state) => state.signOut)

  async function hostMeeting() {
    if (creatingMeeting) return
    setCreatingMeeting(true)
    try {
      const { meeting, participant } = await createInstantMeeting()
      router.push(`/meeting/${meeting.meeting_id}?participantId=${participant.participant_id}`)
    } finally {
      setCreatingMeeting(false)
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[#fffaf2] text-[#24150f]">
      <div className="flex h-9 items-center justify-end gap-3 overflow-hidden bg-[#24150f] px-3 text-[12px] font-black whitespace-nowrap text-[#fff9ef] sm:gap-5 sm:px-4 sm:text-[13px] lg:px-6">
        <a className="hidden md:block" href="#">
          Help
        </a>
        <a className="hidden md:block" href="#">
          Personal studio
        </a>
        <span className="hidden h-4 w-px bg-white/35 md:block" />
        <a className="hidden min-[380px]:block" href="#">Send feedback</a>
        <a className="hidden sm:block" href="#">
          Try a test room
        </a>
      </div>
      <div className="flex h-[58px] items-center justify-between gap-3 border-b border-[#24150f]/10 px-3 shadow-[0_1px_4px_rgba(36,21,15,0.06)] sm:px-5 lg:px-8">
        <div className="flex items-center gap-8">
          <SyuncLogo />
          <nav className="hidden items-center gap-8 text-[14px] font-black text-[#5b4638] lg:flex">
            <a href="#">Studio</a>
            <a href="#">Rooms</a>
            <a href="#">Resources</a>
            <a href="#">Personal plan</a>
          </nav>
        </div>
        <nav className="flex min-w-0 items-center gap-3 text-[13px] font-black whitespace-nowrap text-[#5b4638] sm:gap-5 sm:text-[14px] lg:gap-7">
          <Link className="hidden min-[380px]:inline" href="/schedule">Schedule</Link>
          <Link href="/join">Join</Link>
          <button
            type="button"
            onClick={hostMeeting}
            disabled={creatingMeeting}
            className="hidden items-center gap-1 disabled:opacity-60 md:flex"
          >
            {creatingMeeting ? "Creating..." : "Host"}
          </button>
          <a className="hidden items-center gap-1 md:flex" href="#">
            Studio <ChevronDown className="size-3.5" />
          </a>
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setUserMenuOpen((open) => !open)}
              className="inline-flex size-8 items-center justify-center overflow-hidden rounded-lg bg-[#ff6b4a] text-[12px] font-black text-[#24150f]"
              aria-label={`${user?.name ?? "User"} menu`}
              aria-expanded={userMenuOpen}
            >
              {user?.avatar_url ? <img src={user.avatar_url} alt="" className="size-full object-cover" /> : initials(user?.name ?? "")}
            </button>
            {userMenuOpen ? (
              <div className="absolute top-[42px] right-0 z-50 w-[240px] rounded-lg border border-[#24150f]/10 bg-[#fffaf2] p-3 text-[#24150f] shadow-[0_18px_42px_rgba(36,21,15,0.16)]">
                <div className="flex items-center gap-3 rounded-lg bg-white p-3">
                  <span className="inline-flex size-10 items-center justify-center overflow-hidden rounded-lg bg-[#ff6b4a] text-[13px] font-black text-[#24150f]">
                    {user?.avatar_url ? <img src={user.avatar_url} alt="" className="size-full object-cover" /> : initials(user?.name ?? "")}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold">{user?.name}</p>
                    <p className="truncate text-[12px] text-[#7b6455]">{user?.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    signOut()
                    setUserMenuOpen(false)
                    router.push("/")
                  }}
                  className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#24150f]/14 text-[14px] font-black hover:bg-white"
                >
                  <LogOut className="size-4" />
                  Sign Out
                </button>
              </div>
            ) : null}
          </div>
        </nav>
      </div>
    </header>
  )
}

function AccountSidebar({ active }: { active: AccountPage }) {
  return (
    <aside className="sticky top-[94px] hidden h-[calc(100vh-94px)] w-[270px] shrink-0 border-r border-[#24150f]/10 bg-[#f8ead4] text-[#24150f] lg:block">
      <nav className="flex h-full flex-col overflow-y-auto pt-1">
        <Link
          href="/myhome"
          className={cn(
            "px-8 py-4 text-[14px]",
            active === "home" ? "bg-[#fffaf2] font-black text-[#129b89]" : "text-[#5b4638]",
          )}
        >
          Home
        </Link>
        <div className="mt-3 px-3 text-[12px] font-black uppercase tracking-[0.15em] text-[#7b6455]">My Studio</div>
        <div className="mt-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon
            const activeItem = item.page === active
            const content = (
              <>
                <Icon className="size-4 shrink-0 text-[#5f6477]" />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.badge ? (
                  <span className="rounded-full border border-[#129b89]/25 bg-[#fffaf2] px-1.5 text-[10px] leading-4 text-[#129b89]">
                    {item.badge}
                  </span>
                ) : null}
                {item.external ? <ExternalLink className="size-3.5 text-[#4d5263]" /> : null}
              </>
            )

            return item.page ? (
              <Link
                key={item.label}
                href="/schedule"
                className={cn(
                  "flex items-center gap-2 px-8 py-2 text-[14px] font-bold",
                  activeItem ? "bg-[#fffaf2] font-black text-[#129b89]" : "hover:bg-[#fffaf2]",
                )}
              >
                {content}
              </Link>
            ) : (
              <a
                key={item.label}
                href="#"
                className="flex items-center gap-2 px-8 py-2 text-[14px] font-bold hover:bg-[#fffaf2]"
              >
                {content}
              </a>
            )
          })}
        </div>
        <a className="mt-4 flex items-center gap-2 px-8 py-2 text-[14px]" href="#">
          Discover more tools
        </a>
        <div className="mt-6 space-y-1">
          {["My Account", "Admin", "Support"].map((item) => (
            <a key={item} className="flex items-center gap-2 px-4 py-2 text-[14px]" href="#">
              <ChevronRight className="size-4 text-[#6a7083]" />
              {item}
            </a>
          ))}
        </div>
        <div className="mt-auto px-8 py-7">
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#129b89]/30 bg-[#fffaf2] px-3 py-1.5 text-[13px] font-black text-[#129b89]"
          >
            <Sparkles className="size-3.5" />
            Personal mode
          </a>
        </div>
      </nav>
    </aside>
  )
}

function AccountFooter() {
  return (
    <>
      <footer className="bg-[#24150f] px-4 py-7 text-[#fff9ef] sm:px-5 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_260px]">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[14px] font-bold">{column.title}</h2>
                <ul className="mt-3 space-y-1.5 text-[13px] font-bold leading-snug text-[#fff9ef]/70">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a className="hover:underline" href="#">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className="text-[14px] font-bold">Language</h2>
              <button className="mt-3 inline-flex h-8 items-center gap-1 rounded border border-white/25 px-3 text-[13px] font-semibold">
                English <ChevronDown className="size-3.5" />
              </button>

              <h2 className="mt-6 text-[14px] font-bold">Currency</h2>
              <button className="mt-3 inline-flex h-8 items-center gap-1 rounded border border-white/25 px-3 text-[13px] font-semibold">
                Indian Rupee ₹ <ChevronDown className="size-3.5" />
              </button>

              <div className="mt-3 flex items-center gap-2">
                {["W", "in", "X", "▶", "f", "◎"].map((item) => (
                  <a
                    key={item}
                    aria-label={item}
                    className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-[14px] font-bold text-white"
                    href="#"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-2 text-[13px] font-semibold">
            <span>Copyright ©2026 Syunc UP. All rights reserved.</span>
            {legalLinks.map((link) => (
              <span key={link} className="inline-flex items-center gap-2">
                <span className="h-4 w-px bg-white/55" />
                {link === "Your Privacy Choices" ? (
                  <a className="inline-flex items-center gap-1 hover:underline" href="#">
                    <span className="inline-flex h-3.5 w-6 items-center justify-center rounded bg-[#2f7cff] text-[10px] leading-none">
                      ✓×
                    </span>
                    {link}
                  </a>
                ) : (
                  <a className="hover:underline" href="#">
                    {link}
                  </a>
                )}
              </span>
            ))}
          </div>
        </div>
      </footer>

    </>
  )
}

export function AccountShell({
  active,
  children,
  className,
}: {
  active: AccountPage
  children: ReactNode
  className?: string
}) {
  return (
    <AuthGuard>
      <main className="min-h-screen bg-[#fff7ea] text-[#24150f]">
        <AccountHeader />
        <div className="pt-[94px] lg:flex">
          <AccountSidebar active={active} />
          <section className={cn("min-w-0 flex-1", className)}>{children}</section>
        </div>
        <AccountFooter />
      </main>
    </AuthGuard>
  )
}

export function CopyButton({ label = "Copy" }: { label?: string }) {
  return (
    <button type="button" aria-label={label} className="inline-flex text-[#5f6477]">
      <Copy className="size-4" />
    </button>
  )
}
