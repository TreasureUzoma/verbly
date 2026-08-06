import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import type { NextRequest } from "next/server"

// 15 minutes in seconds for access token
const ACCESS_TOKEN_MAX_AGE = 15 * 60
// 7 days in seconds for refresh token
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams
  const code = searchParams.get("code")
  const state = searchParams.get("state")

  if (!code) {
    return redirect("/login?error=missing_code")
  }

  try {
    // Use the raw fetch to get response with headers
    const apiBase = process.env.API_BASE || "http://localhost:5000/api/v1"
    const fullUrl = `${apiBase}/auth/google/callback`
    console.log("Callback route calling API:", fullUrl)

    const response = await fetch(fullUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
      cache: "no-store",
    })

    console.log("API response status:", response.status)

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}))
      console.error("API callback error:", {
        status: response.status,
        body: errorBody,
      })
      throw new Error(
        errorBody.error || `Authentication failed: ${response.status}`
      )
    }

    // Extract tokens from response headers
    const accessToken = response.headers.get("x-access-token")
    const refreshToken = response.headers.get("x-refresh-token")

    if (!accessToken || !refreshToken) {
      throw new Error("No tokens returned from API")
    }

    // Set cookies with the tokens
    const cookieStore = await cookies()
    const isProduction = process.env.NODE_ENV === "production"

    cookieStore.set("verblyAccessToken", accessToken, {
      httpOnly: true,
      secure: isProduction,
      path: "/",
      sameSite: "lax",
      maxAge: ACCESS_TOKEN_MAX_AGE,
    })

    cookieStore.set("verblyRefreshToken", refreshToken, {
      httpOnly: true,
      secure: isProduction,
      path: "/",
      sameSite: "lax",
      maxAge: REFRESH_TOKEN_MAX_AGE,
    })
  } catch (error) {
    console.error("OAuth exchange failed:", error)
    const message = error instanceof Error ? error.message : String(error)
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
