"use client"

import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { X, DownloadSimple, ShareFat, PlusSquare } from "@phosphor-icons/react"

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)
  const [isIOS, setIsIOS] = useState(false)

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      return
    }

    // Check if running as PWA on iOS
    if ((window.navigator as any).standalone) {
      return
    }

    // Check if user has dismissed the prompt before
    const dismissed = localStorage.getItem("pwa-install-dismissed")
    const dismissedTime = localStorage.getItem("pwa-install-dismissed-time")

    // Show again after 7 days
    if (dismissed && dismissedTime) {
      const daysSinceDismissed =
        (Date.now() - parseInt(dismissedTime)) / (1000 * 60 * 60 * 24)
      if (daysSinceDismissed < 7) {
        return
      } else {
        // Clear old dismissal after 7 days
        localStorage.removeItem("pwa-install-dismissed")
        localStorage.removeItem("pwa-install-dismissed-time")
      }
    }

    // Detect iOS devices
    const isIOSDevice =
      /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
    setIsIOS(isIOSDevice)

    if (isIOSDevice) {
      // For iOS, show prompt after delay
      setTimeout(() => setShowPrompt(true), 3000)
    } else {
      // For other browsers, listen for beforeinstallprompt
      const handler = (e: Event) => {
        e.preventDefault()
        setDeferredPrompt(e as BeforeInstallPromptEvent)
        setTimeout(() => setShowPrompt(true), 2000)
      }

      window.addEventListener("beforeinstallprompt", handler)

      return () => {
        window.removeEventListener("beforeinstallprompt", handler)
      }
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      console.log("User accepted the install prompt")
    }

    setDeferredPrompt(null)
    setShowPrompt(false)
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    localStorage.setItem("pwa-install-dismissed", "true")
    localStorage.setItem("pwa-install-dismissed-time", Date.now().toString())
  }

  if (!showPrompt) return null

  // iOS Install Instructions
  if (isIOS && !deferredPrompt) {
    return (
      <div className="fixed inset-x-0 bottom-20 z-50 mx-4 animate-in slide-in-from-bottom-5">
        <div className="rounded-lg border bg-background p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h3 className="font-semibold">Install Verbly</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add to your home screen for quick access
              </p>
              <div className="mt-3 space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-muted">
                    1
                  </span>
                  <span className="flex items-center gap-1">
                    Tap the{" "}
                    <ShareFat weight="fill" className="inline" size={14} />{" "}
                    share button below
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-muted">
                    2
                  </span>
                  <span className="flex items-center gap-1">
                    Select{" "}
                    <PlusSquare weight="fill" className="inline" size={14} />{" "}
                    "Add to Home Screen"
                  </span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleDismiss}
              aria-label="Dismiss"
            >
              <X weight="bold" />
            </Button>
          </div>
          <div className="mt-3">
            <Button
              onClick={handleDismiss}
              variant="ghost"
              size="sm"
              className="w-full"
            >
              Got it
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Android/Chrome Install Prompt
  if (!deferredPrompt) return null

  return (
    <div className="fixed inset-x-0 bottom-20 z-50 mx-4 animate-in slide-in-from-bottom-5">
      <div className="rounded-lg border bg-background p-4 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h3 className="font-semibold">Install Verbly</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Add to your home screen for a better experience
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleDismiss}
            aria-label="Dismiss"
          >
            <X weight="bold" />
          </Button>
        </div>
        <div className="mt-3 flex gap-2">
          <Button
            onClick={handleInstall}
            size="sm"
            className="flex-1"
            data-icon="inline-start"
          >
            <DownloadSimple weight="bold" />
            Install
          </Button>
          <Button onClick={handleDismiss} variant="ghost" size="sm">
            Not now
          </Button>
        </div>
      </div>
    </div>
  )
}
