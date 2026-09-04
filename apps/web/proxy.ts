import { NextResponse, NextRequest } from "next/server"

// 15 minutes in seconds for access token
const ACCESS_TOKEN_MAX_AGE = 15 * 60
// 7 days in seconds for refresh token
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60
// Refresh a bit before actual expiry so we don't race a request that's
// about to be rejected by the API.
const REFRESH_SAFETY_WINDOW_SECONDS = 60

// Reads the `exp` claim out of a JWT without verifying its signature. This
// is only used to decide whether it's worth paying for a network round trip
// to refresh the token -- the API still fully verifies the signature on
// every request, so an unverified read here isn't a security boundary.
function getJwtExpiry(token: string): number | null {
  try {
    const payload = token.split(".")[1]
    if (!payload) return null

    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/")
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    )
    const decoded = JSON.parse(atob(padded)) as { exp?: number }

    return typeof decoded.exp === "number" ? decoded.exp : null
  } catch {
    return null
  }
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  const refreshToken = request.cookies.get("verblyRefreshToken")?.value
  const accessToken = request.cookies.get("verblyAccessToken")?.value

  // If missing refresh token then redirect to login with "next" param
  if (!refreshToken) {
    const currentPath = pathname + search
    const loginUrl = new URL(`/auth`, request.url)
    loginUrl.searchParams.set("next", currentPath)

    return NextResponse.redirect(loginUrl)
  }

  // If the access token is still comfortably valid, skip the network round
  // trip entirely. Without this, every single navigation to a protected
  // route paid for a blocking fetch to the API's /session endpoint before
  // the browser got its first byte of response -- on a serverless backend
  // that can be cold, that's the main reason the app has felt slow to open.
  if (accessToken) {
    const exp = getJwtExpiry(accessToken)
    if (exp && exp - REFRESH_SAFETY_WINDOW_SECONDS > Date.now() / 1000) {
      return NextResponse.next()
    }
  }

  // Try to refresh tokens by calling the session endpoint
  try {
    const apiBase = process.env.API_BASE || "http://localhost:5000"
    const sessionResponse = await fetch(`${apiBase}/api/v1/session`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-access-token": accessToken || "",
        "x-refresh-token": refreshToken || "",
      },
      cache: "no-store",
    })

    // If unauthorized, redirect to login
    if (sessionResponse.status === 401) {
      const currentPath = pathname + search
      const loginUrl = new URL(`/auth`, request.url)
      loginUrl.searchParams.set("next", currentPath)

      const response = NextResponse.redirect(loginUrl)
      // Clear invalid tokens
      response.cookies.delete("verblyAccessToken")
      response.cookies.delete("verblyRefreshToken")
      return response
    }

    // Get refreshed tokens from response headers
    const newAccessToken = sessionResponse.headers.get("x-access-token")
    const newRefreshToken = sessionResponse.headers.get("x-refresh-token")

    const response = NextResponse.next()
    const isProduction = process.env.NODE_ENV === "production"

    // Update access token if present in response
    if (newAccessToken !== null) {
      if (newAccessToken === "") {
        response.cookies.delete("verblyAccessToken")
      } else {
        response.cookies.set("verblyAccessToken", newAccessToken, {
          httpOnly: true,
          secure: isProduction,
          path: "/",
          sameSite: "lax",
          maxAge: ACCESS_TOKEN_MAX_AGE,
        })
      }
    }

    // Update refresh token if present in response
    if (newRefreshToken !== null) {
      if (newRefreshToken === "") {
        response.cookies.delete("verblyRefreshToken")
      } else {
        response.cookies.set("verblyRefreshToken", newRefreshToken, {
          httpOnly: true,
          secure: isProduction,
          path: "/",
          sameSite: "lax",
          maxAge: REFRESH_TOKEN_MAX_AGE,
        })
      }
    }

    return response
  } catch (error) {
    console.error("Proxy token refresh error:", error)
    // On error, redirect to login
    const currentPath = pathname + search
    const loginUrl = new URL(`/auth`, request.url)
    loginUrl.searchParams.set("next", currentPath)

    const response = NextResponse.redirect(loginUrl)
    response.cookies.delete("verblyAccessToken")
    response.cookies.delete("verblyRefreshToken")
    return response
  }
}

export const config = {
  matcher: ["/home", "/saved", "/coach", "/profile"],
}
