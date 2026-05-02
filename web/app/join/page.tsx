"use client"

import Link from "next/link"
import { Suspense, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronDown, Loader2 } from "lucide-react"

import { LandingFloatingWidgets } from "@/components/landing/landing-floating-widgets"
import {
  createInstantMeeting,
  extractMeetingId,
  getMeeting,
  joinMeeting,
} from "@/lib/api"
import { initials, useAuthStore } from "@/lib/auth-store"
import { SyuncLogo } from "@/components/shared/syunc-logo"

function JoinContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [meetingValue, setMeetingValue] = useState(() => searchParams.get("meeting") ?? "")
  const [displayName, setDisplayName] = useState("Demo User")
  const [nameTouched, setNameTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [creatingMeeting, setCreatingMeeting] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [error, setError] = useState("")
  const token = useAuthStore((state) => state.token)
  const user = useAuthStore((state) => state.user)
  const signOut = useAuthStore((state) => state.signOut)
  const isSignedIn = Boolean(token && user)
  const currentDisplayName = nameTouched ? displayName : user?.name ?? "Demo User"

  async function handleJoin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const meetingId = extractMeetingId(meetingValue)
    if (!meetingId || !currentDisplayName.trim()) return

    setLoading(true)
    setError("")
    try {
      await getMeeting(meetingId)
      const { participant } = await joinMeeting(meetingId, currentDisplayName)
      router.push(`/meeting/${meetingId}?participantId=${participant.participant_id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to join meeting")
      setLoading(false)
    }
  }

  async function hostMeeting() {
    if (creatingMeeting) return
    if (!isSignedIn) {
      router.push("/signin?next=/myhome")
      return
    }
    setCreatingMeeting(true)
    setError("")
    try {
      const { meeting, participant } = await createInstantMeeting(user?.name ?? "Host")
      router.push(
        `/meeting/${meeting.meeting_id}?participantId=${participant.participant_id}`,
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to host meeting")
      setCreatingMeeting(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#fff7ea] text-[#24150f]">
      <nav className="fixed top-0 right-0 left-0 z-50 flex h-[66px] items-center justify-between gap-3 border-b border-[#24150f]/10 bg-[#fffaf2]/92 px-4 backdrop-blur sm:px-6">
        <SyuncLogo />
        <div className="flex min-w-0 items-center gap-3 text-[13px] font-black whitespace-nowrap text-[#5b4638] sm:gap-5 sm:text-[15px] lg:gap-[28px]">
          <a href="#" className="hidden hover:text-[#129b89] sm:inline">
            Help
          </a>
          <Link
            href="/schedule"
            onClick={(event) => {
              if (!isSignedIn) {
                event.preventDefault()
                router.push("/signin?next=/schedule")
              }
            }}
            className="hidden hover:text-[#129b89] min-[430px]:inline"
          >
            Schedule
          </Link>
          <Link href="/join" className="hover:text-[#129b89]">
            Join
          </Link>
          <button
            type="button"
            onClick={hostMeeting}
            disabled={creatingMeeting}
            className="hidden font-black hover:text-[#129b89] disabled:opacity-60 sm:inline"
          >
            {creatingMeeting ? "Hosting..." : "Host"}
          </button>
          <button type="button" className="hidden items-center gap-1 hover:text-[#129b89] md:inline-flex">
            Studio <ChevronDown className="size-3.5" />
          </button>
          {isSignedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((open) => !open)}
                className="inline-flex size-8 items-center justify-center overflow-hidden rounded-lg bg-[#ff6b4a] text-[13px] font-black text-[#24150f]"
                aria-label={`${user?.name} menu`}
                aria-expanded={userMenuOpen}
              >
                {user?.avatar_url ? <img src={user.avatar_url} alt="" className="size-full object-cover" /> : initials(user?.name ?? "")}
              </button>
              {userMenuOpen ? (
                <div className="absolute right-0 top-[42px] w-[220px] rounded-lg border border-[#24150f]/10 bg-[#fffaf2] p-3 text-[#24150f] shadow-[0_18px_42px_rgba(36,21,15,0.16)]">
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3">
                    <span className="inline-flex size-10 items-center justify-center overflow-hidden rounded-lg bg-[#ff6b4a] text-[13px] font-black text-[#24150f]">
                      {user?.avatar_url ? <img src={user.avatar_url} alt="" className="size-full object-cover" /> : initials(user?.name ?? "")}
                    </span>
                    <span className="truncate text-[15px] font-bold">{user?.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      signOut()
                      router.push("/")
                    }}
                    className="mt-3 h-10 w-full rounded-lg border border-[#24150f]/14 text-[14px] font-black hover:bg-white"
                  >
                    Sign Out
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <>
              <Link href="/signin" className="hover:text-[#129b89]">Sign in</Link>
              <Link href="/signup" className="hidden rounded-lg bg-[#24150f] px-3 py-1.5 text-[#fff9ef] hover:bg-[#3a251b] sm:inline">Start free</Link>
            </>
          )}
        </div>
      </nav>

      <div className="flex flex-1 flex-col items-center px-4 pt-[128px] sm:px-6 sm:pt-[150px]">
        <form onSubmit={handleJoin} className="w-full max-w-[380px] rounded-lg border border-[#24150f]/10 bg-[#fffaf2] p-6 shadow-[0_18px_48px_rgba(36,21,15,0.10)]">
          <h1 className="mb-8 text-center text-[30px] font-black tracking-tight text-[#24150f]">
            Join Meeting
          </h1>

          <label className="mb-2 block text-[13.5px] font-black text-[#5b4638]">
            Meeting ID or Personal Link Name
          </label>
          <input
            type="text"
            value={meetingValue}
            onChange={(event) => setMeetingValue(event.target.value)}
            placeholder="Enter Meeting ID or Personal Link Name"
            className="h-11 w-full rounded-lg border border-[#24150f]/18 bg-white px-4 text-[15px] font-bold text-[#24150f] placeholder:text-[#9b8373] focus:border-[#129b89] focus:ring-2 focus:ring-[#129b89]/15 focus:outline-none"
          />

          <label className="mt-4 mb-2 block text-[13.5px] font-black text-[#5b4638]">
            Your Name
          </label>
          <input
            type="text"
            value={currentDisplayName}
            onChange={(event) => {
              setNameTouched(true)
              setDisplayName(event.target.value)
            }}
            placeholder="Enter your name"
            className="h-11 w-full rounded-lg border border-[#24150f]/18 bg-white px-4 text-[15px] font-bold text-[#24150f] placeholder:text-[#9b8373] focus:border-[#129b89] focus:ring-2 focus:ring-[#129b89]/15 focus:outline-none"
          />

          {error ? (
            <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
          ) : null}

          <button
            disabled={!extractMeetingId(meetingValue) || !currentDisplayName.trim() || loading}
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#24150f] text-[15px] font-black text-[#fff9ef] transition-colors hover:bg-[#3a251b] disabled:cursor-not-allowed disabled:bg-[#e8ded1] disabled:text-[#9b8373]"
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : null}
            Join
          </button>
        </form>

        <a href="#" className="mt-8 text-center text-[13.5px] font-bold text-[#129b89] hover:underline">
          Need help joining from another room system?
        </a>
      </div>

      <LandingFloatingWidgets />

      <footer className="static px-4 py-6 sm:fixed sm:right-0 sm:bottom-[34px] sm:left-0 sm:px-6 sm:py-0">
        <div className="mx-auto flex max-w-[590px] flex-col items-center justify-between gap-2 text-center text-[12px] text-[#5f6368] sm:flex-row sm:gap-8 sm:text-left">
          <span>© 2026 Syunc UP. All rights reserved.</span>
          <a href="#" className="whitespace-nowrap hover:underline">
            Privacy & Legal Policies
          </a>
          <Link href="#" className="whitespace-nowrap text-[#129b89] hover:underline">
            English
          </Link>
        </div>
      </footer>
    </main>
  )
}

export default function JoinPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#fff7ea] text-[#24150f]">
          <Loader2 className="mr-2 size-5 animate-spin" />
          Loading
        </main>
      }
    >
      <JoinContent />
    </Suspense>
  )
}
