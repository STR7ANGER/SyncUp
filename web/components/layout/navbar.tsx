"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import {
  CalendarDays,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  UserRound,
  Video,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { createInstantMeeting } from "@/lib/api"
import { initials, useAuthStore } from "@/lib/auth-store"
import { SyuncLogo } from "@/components/shared/syunc-logo"

export function Navbar() {
  const router = useRouter()
  const headerRef = useRef<HTMLElement | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [meetMenuOpen, setMeetMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [creatingMeeting, setCreatingMeeting] = useState(false)
  const token = useAuthStore((state) => state.token)
  const user = useAuthStore((state) => state.user)
  const signOut = useAuthStore((state) => state.signOut)
  const isSignedIn = Boolean(token && user)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!meetMenuOpen && !mobileMenuOpen && !userMenuOpen) return

    const closeMenus = () => {
      setMeetMenuOpen(false)
      setMobileMenuOpen(false)
      setUserMenuOpen(false)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current?.contains(event.target as Node)) return
      closeMenus()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus()
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [meetMenuOpen, mobileMenuOpen, userMenuOpen])

  function goProtected(path: string) {
    setMeetMenuOpen(false)
    setMobileMenuOpen(false)
    router.push(isSignedIn ? path : `/signin?next=${encodeURIComponent(path)}`)
  }

  async function hostMeeting() {
    if (creatingMeeting) return
    if (!isSignedIn) {
      goProtected("/myhome")
      return
    }
    setCreatingMeeting(true)
    try {
      const { meeting, participant } = await createInstantMeeting()
      setMeetMenuOpen(false)
      setMobileMenuOpen(false)
      router.push(`/meeting/${meeting.meeting_id}?participantId=${participant.participant_id}`)
    } finally {
      setCreatingMeeting(false)
    }
  }

  const linkClass =
    "rounded-lg px-3 py-2 text-[14px] font-bold text-[#4f392e] transition hover:bg-[#24150f]/5 hover:text-[#24150f]"

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#24150f]/10 bg-[#fffaf2]/92 shadow-[0_14px_36px_rgba(36,21,15,0.08)] backdrop-blur"
          : "bg-[#fff7ea]/80 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <SyuncLogo />
          <nav className="hidden items-center gap-1 lg:flex">
            <a href="#features" className={linkClass}>Features</a>
            <a href="#studio" className={linkClass}>Studio</a>
            <a href="#pricing" className={linkClass}>Personal plan</a>
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setMeetMenuOpen((open) => !open)}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-[#24150f]/12 bg-white/70 px-4 text-[14px] font-black text-[#24150f] shadow-sm"
              aria-haspopup="menu"
              aria-expanded={meetMenuOpen}
            >
              Meet
              <ChevronDown className={`size-4 transition ${meetMenuOpen ? "rotate-180" : ""}`} />
            </button>
            {meetMenuOpen ? (
              <div className="absolute top-full right-0 mt-2 w-56 rounded-lg border border-[#24150f]/10 bg-[#fffaf2] p-2 shadow-[0_18px_44px_rgba(36,21,15,0.16)]">
                <Link href="/join" onClick={() => setMeetMenuOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-bold text-[#24150f] hover:bg-white">
                  <Plus className="size-4 text-[#129b89]" /> Join a meeting
                </Link>
                <button type="button" onClick={hostMeeting} disabled={creatingMeeting} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-bold text-[#24150f] hover:bg-white disabled:opacity-60">
                  <Video className="size-4 text-[#ff6b4a]" /> {creatingMeeting ? "Creating..." : "Host a meeting"}
                </button>
                <button type="button" onClick={() => goProtected("/schedule")} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-bold text-[#24150f] hover:bg-white">
                  <CalendarDays className="size-4 text-[#129b89]" /> Schedule a meeting
                </button>
              </div>
            ) : null}
          </div>

          {!isSignedIn ? (
            <Link href="/signin" className={linkClass}>Sign in</Link>
          ) : null}

          <Button asChild className="h-10 rounded-lg bg-[#24150f] px-5 text-[14px] font-black text-[#fff9ef] hover:bg-[#3a251b]">
            <Link href={isSignedIn ? "/myhome" : "/signup"}>{isSignedIn ? "Dashboard" : "Start free"}</Link>
          </Button>

          {isSignedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((open) => !open)}
                className="inline-flex size-10 items-center justify-center overflow-hidden rounded-lg bg-[#ff6b4a] text-[13px] font-black text-[#24150f]"
                aria-label={`${user?.name} profile`}
                aria-expanded={userMenuOpen}
              >
                {user?.avatar_url ? <img src={user.avatar_url} alt="" className="size-full object-cover" /> : initials(user?.name ?? "")}
              </button>
              {userMenuOpen ? (
                <div className="absolute top-full right-0 mt-2 w-[280px] rounded-lg border border-[#24150f]/10 bg-[#fffaf2] p-3 text-[#24150f] shadow-[0_18px_44px_rgba(36,21,15,0.16)]">
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3">
                    <span className="inline-flex size-10 items-center justify-center overflow-hidden rounded-lg bg-[#ff6b4a] text-sm font-black text-[#24150f]">
                      {user?.avatar_url ? <img src={user.avatar_url} alt="" className="size-full object-cover" /> : initials(user?.name ?? "")}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-black">{user?.name}</p>
                      <p className="truncate text-xs text-[#7b6455]">{user?.email}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => { setUserMenuOpen(false); router.push("/myhome") }} className="mt-2 flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-bold hover:bg-white">
                    <LayoutDashboard className="size-4" /> Dashboard
                  </button>
                  <button type="button" onClick={() => { signOut(); setUserMenuOpen(false); router.push("/") }} className="mt-1 flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-bold hover:bg-white">
                    <LogOut className="size-4" /> Sign out
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-[#24150f]/10 bg-white/70 text-[#24150f] lg:hidden"
          aria-label="Menu"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-[#24150f]/10 bg-[#fffaf2] px-4 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            <Link href="/join" className={linkClass}>Join</Link>
            <button type="button" onClick={hostMeeting} disabled={creatingMeeting} className="rounded-lg px-3 py-2 text-left text-[14px] font-bold text-[#4f392e] disabled:opacity-60">
              {creatingMeeting ? "Creating..." : "Host"}
            </button>
            <button type="button" onClick={() => goProtected("/schedule")} className="rounded-lg px-3 py-2 text-left text-[14px] font-bold text-[#4f392e]">
              Schedule
            </button>
            <Link href={isSignedIn ? "/myhome" : "/signin"} className={linkClass}>
              {isSignedIn ? "Dashboard" : "Sign in"}
            </Link>
            {!isSignedIn ? (
              <Link href="/signup" className="rounded-lg bg-[#24150f] px-3 py-2 text-center text-[14px] font-black text-[#fff9ef]">
                Start free
              </Link>
            ) : (
              <button type="button" onClick={() => { signOut(); setMobileMenuOpen(false); router.push("/") }} className="flex items-center gap-2 rounded-lg px-3 py-2 text-[14px] font-bold text-[#4f392e]">
                <UserRound className="size-4" /> Sign out
              </button>
            )}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
