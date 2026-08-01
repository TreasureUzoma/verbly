import { api } from "@/lib/api/api"
import { redirect } from "next/navigation"
import type { NextRequest } from "next/server"

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams
  const code = searchParams.get("code")
  const state = searchParams.get("state")

  if (!code) {
    return redirect("/login?error=missing_code")
  }

  try {
    await api.post("/auth/google/callback", { code })
  } catch (error) {
    console.error("OAuth exchange failed:", error)
    const message = error instanceof Error ? error.message : String(error)
    console.error("OAuth exchange error details:", message)
    return redirect(
      `/auth?error=auth_failed&reason=${encodeURIComponent(message)}`
    )
  }

  // Parse the state to get the redirect URL
  let redirectTo = "/home"
  if (state) {
    try {
      const stateData = JSON.parse(state)
      if (stateData.redirectTo) {
        redirectTo = stateData.redirectTo
      }
    } catch (e) {
      console.error("Failed to parse state:", e)
    }
  }

  redirect(redirectTo)
}
