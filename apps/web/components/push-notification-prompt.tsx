"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { X, BellRinging, Gear } from "@phosphor-icons/react"
import { pushManager } from "@/lib/notifications/push-manager"
import {
  getVapidPublicKeyAction,
  subscribeNotificationAction,
} from "@/app/(app)/(dashboard)/profile/actions"
import { toast } from "sonner"
import { PWA_PROMPT_VISIBILITY_EVENT } from "@/components/pwa-install-prompt"

const DISMISS_SNOOZE_DAYS = 30

// How long we're willing to wait for the PWA install prompt to resolve
// before showing this one anyway, so we never get stuck if it never fires.
const MAX_WAIT_FOR_PWA_PROMPT_MS = 20000
const POLL_INTERVAL_MS = 1500

export function PushNotificationPrompt() {
  const [showPrompt, setShowPrompt] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const [isIOSPWA, setIsIOSPWA] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const pwaPromptOpenRef = useRef(false)

  useEffect(() => {
    const handleVisibility = (e: Event) => {
      pwaPromptOpenRef.current = (e as CustomEvent<{ open: boolean }>).detail
        .open
    }
    window.addEventListener(PWA_PROMPT_VISIBILITY_EVENT, handleVisibility)
    return () =>
      window.removeEventListener(PWA_PROMPT_VISIBILITY_EVENT, handleVisibility)
  }, [])

  useEffect(() => {
    let cancelled = false

    // Waits for the PWA install prompt to be dismissed/resolved (so the two
    // never render on top of each other), up to a max fallback wait.
    const showWhenClear = () => {
      const start = Date.now()
      const attempt = () => {
        if (cancelled) return
        if (
          !pwaPromptOpenRef.current ||
          Date.now() - start >= MAX_WAIT_FOR_PWA_PROMPT_MS
        ) {
          setShowPrompt(true)
          return
        }
        setTimeout(attempt, POLL_INTERVAL_MS)
      }
      attempt()
    }

    const checkAndShow = async () => {
      // Check if user has dismissed the prompt before
      const dismissed = localStorage.getItem("push-notification-dismissed")
      const dismissedTime = localStorage.getItem(
        "push-notification-dismissed-time"
      )

      // Show again after the snooze window
      if (dismissed && dismissedTime) {
        const daysSinceDismissed =
          (Date.now() - parseInt(dismissedTime)) / (1000 * 60 * 60 * 24)
        if (daysSinceDismissed < DISMISS_SNOOZE_DAYS) {
          return
        } else {
          localStorage.removeItem("push-notification-dismissed")
          localStorage.removeItem("push-notification-dismissed-time")
        }
      }

      // Detect iOS
      const isIOSDevice =
        /iPad|iPhone|iPod/.test(navigator.userAgent) &&
        !(window as any).MSStream
      setIsIOS(isIOSDevice)

      // Detect if running as PWA on iOS
      const isStandalone =
        (window.navigator as any).standalone ||
        window.matchMedia("(display-mode: standalone)").matches
      setIsIOSPWA(isIOSDevice && isStandalone)

      // Check if notifications are supported
      if (!("Notification" in window)) {
        // If iOS and not PWA, we can still show a message explaining they need to install first
        if (isIOSDevice && !isStandalone) {
          setTimeout(showWhenClear, 5000)
          return
        }
        return
      }

      // Already granted & subscribed? Don't show
      if (Notification.permission === "granted") {
        const subscription = await pushManager.getSubscription()
        if (subscription) return
      }

      // Already denied? Don't bother
      if (Notification.permission === "denied") {
        return
      }

      // Show after a delay, once the PWA install prompt is out of the way
      setTimeout(showWhenClear, 6000)
    }

    checkAndShow()

    return () => {
      cancelled = true
    }
  }, [])

  const handleDismiss = () => {
    setShowPrompt(false)
    localStorage.setItem("push-notification-dismissed", "true")
    localStorage.setItem(
      "push-notification-dismissed-time",
      Date.now().toString()
    )
  }

  const handleEnable = async () => {
    setIsLoading(true)

    try {
      // Initialize service worker
      const initialized = await pushManager.initialize()
      if (!initialized) {
        toast.error("Failed to initialize notifications")
        return
      }

      // Request permission
      const permission = await pushManager.requestPermission()

      if (permission !== "granted") {
        toast.error("Notification permission denied")
        handleDismiss()
        return
      }

      // Get VAPID key
      const vapidResult = await getVapidPublicKeyAction()
      if (!vapidResult.success || !vapidResult.data) {
        toast.error(vapidResult.error || "Failed to get notification key")
        return
      }

      // Subscribe
      const subscription = await pushManager.subscribe(vapidResult.data)
      if (!subscription) {
        toast.error("Failed to subscribe to notifications")
        return
      }

      // Send subscription to backend
      const subscribeResult = await subscribeNotificationAction({
        endpoint: subscription.endpoint,
        keys: {
          p256dh: btoa(
            String.fromCharCode(
              ...new Uint8Array(subscription.getKey("p256dh")!)
            )
          ),
          auth: btoa(
            String.fromCharCode(
              ...new Uint8Array(subscription.getKey("auth")!)
            )
          ),
        },
      })

      if (!subscribeResult.success) {
        throw new Error(subscribeResult.error || "Failed to save subscription")
      }

      toast.success("Notifications enabled! 🔔")
      setShowPrompt(false)
      // Mark as handled permanently (not dismissed — they accepted)
      localStorage.setItem("push-notification-dismissed", "true")
      localStorage.setItem(
        "push-notification-dismissed-time",
        // Far future so it doesn't re-show
        (Date.now() + 1000 * 60 * 60 * 24 * 365).toString()
      )
    } catch (error) {
      console.error("Error enabling notifications:", error)
      toast.error("Failed to enable notifications")
    } finally {
      setIsLoading(false)
    }
  }

  if (!showPrompt) return null

  // iOS (not installed as PWA) — tell them to install the app first
  if (isIOS && !isIOSPWA) {
    return (
      <div className="fixed inset-x-0 bottom-20 z-50 mx-4 animate-in slide-in-from-bottom-5">
        <div className="rounded-lg border bg-background p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <BellRinging weight="fill" className="size-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Enable Notifications</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                To receive push notifications on iOS, first install Verbly to
                your home screen, then enable notifications from the app.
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

  // iOS PWA — they need to go to Settings within the app
  if (isIOSPWA) {
    return (
      <div className="fixed inset-x-0 bottom-20 z-50 mx-4 animate-in slide-in-from-bottom-5">
        <div className="rounded-lg border bg-background p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <BellRinging weight="fill" className="size-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Stay in the Loop</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Get daily word reminders and learning updates. Enable
                notifications to never miss a new word!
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
              onClick={handleEnable}
              size="sm"
              className="flex-1"
              disabled={isLoading}
              data-icon="inline-start"
            >
              <BellRinging weight="bold" />
              {isLoading ? "Enabling..." : "Enable"}
            </Button>
            <Button onClick={handleDismiss} variant="ghost" size="sm">
              Not now
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Android / Desktop — standard push notification prompt
  return (
    <div className="fixed inset-x-0 bottom-20 z-50 mx-4 animate-in slide-in-from-bottom-5">
      <div className="rounded-lg border bg-background p-4 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <BellRinging weight="fill" className="size-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">Stay in the Loop</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Get daily word reminders and learning updates. Enable
              notifications to never miss a new word!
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
            onClick={handleEnable}
            size="sm"
            className="flex-1"
            disabled={isLoading}
            data-icon="inline-start"
          >
            <BellRinging weight="bold" />
            {isLoading ? "Enabling..." : "Enable Notifications"}
          </Button>
          <Button onClick={handleDismiss} variant="ghost" size="sm">
            Not now
          </Button>
        </div>
      </div>
    </div>
  )
}
