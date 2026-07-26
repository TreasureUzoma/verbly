import { MobileOnlyOverlay } from "./components/mobile-only-overlay"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <MobileOnlyOverlay />
      <PWAInstallPrompt />
      {children}
    </>
  )
}
