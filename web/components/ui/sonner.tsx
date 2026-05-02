"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "#fffaf2",
          "--normal-text": "#24150f",
          "--normal-border": "rgba(36,21,15,0.12)",
          "--success-bg": "#fffaf2",
          "--success-text": "#24150f",
          "--success-border": "rgba(18,155,137,0.28)",
          "--border-radius": "8px",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast shadow-[0_16px_40px_rgba(36,21,15,0.16)]",
          title: "text-[#24150f] font-black",
          description: "text-[#6a5142]",
          success: "text-[#129b89] [&_[data-icon]]:text-[#129b89]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
