import Link from "next/link"
import { Camera, Code2, Mail, Users } from "lucide-react"

import { SyuncLogo } from "@/components/shared/syunc-logo"

const columns = [
  {
    title: "Studio",
    links: ["Meetings", "Scheduling", "Chat", "Screen share"],
  },
  {
    title: "Account",
    links: ["Dashboard", "Join", "Sign in", "Start free"],
  },
  {
    title: "Care",
    links: ["Help", "Privacy", "Terms", "Status"],
  },
]

export function Footer() {
  return (
    <footer className="bg-[#24150f] text-[#fff9ef]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1.4fr] lg:px-8">
        <div>
          <SyuncLogo light />
          <p className="mt-5 max-w-sm text-[15px] leading-7 text-[#fff9ef]/70">
            A personal video meeting studio for calls that feel direct,
            lightweight, and yours.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Mail, Code2, Users, Camera].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social link"
                className="grid size-10 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-[#fff9ef]/80 transition hover:bg-white/[0.12]"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-black uppercase tracking-[0.18em] text-[#b8f05a]">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm font-bold text-[#fff9ef]/68">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="transition hover:text-[#fff9ef]">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs font-bold text-[#fff9ef]/50 sm:px-6">
        Copyright ©2026 Syunc UP. All rights reserved.
      </div>
    </footer>
  )
}
