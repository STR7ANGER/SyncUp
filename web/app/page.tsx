import { LandingPage } from "@/components/landing/landing"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fff7ea] text-[#24150f]">
      <Navbar />
      <LandingPage />
      <Footer />
    </main>
  )
}
