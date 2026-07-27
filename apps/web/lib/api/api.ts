import "server-only"
import { cookies } from "next/headers"
import { revalidateTag } from "next/cache"

type NextFetchOptions = RequestInit & {
  duplex?: "half"
  next?: NextFetchRequestConfig
  cache?: RequestCache
  params?: Record<string, string | number | boolean | undefined>
  json?: any
  tags?: string[]
  revalidate?: number | false
}

// 15 minutes in seconds for access token
const ACCESS_TOKEN_MAX_AGE = 15 * 60
// 7 days in seconds for refresh token
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60

const getApiRequest = async (
  endpoint: string,
  options: NextFetchOptions = {}
) => {
  const { params, json, headers, tags, revalidate, ...rest } = options

  const baseUrl = process.env.API_BASE
  const url = new URL(`${baseUrl}${endpoint}`)

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) url.searchParams.append(key, String(value))
    })
  }

  const cookieStore = await cookies()
  const accessToken = cookieStore.get("verblyAccessToken")?.value || ""
  const refreshToken = cookieStore.get("verblyRefreshToken")?.value || ""

  // IMPORTANT: Never cache authenticated requests.
  // Caching responses would replay stale response headers, meaning the
  // token-refresh logic (lines below) would never fire on cache hits,
  // causing sessions to silently expire after the access token TTL.
  const response = await fetch(url.toString(), {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      "x-access-token": accessToken,
      "x-refresh-token": refreshToken,
      ...headers,
    },
    body: json ? JSON.stringify(json) : rest.body,
    cache: rest.cache ?? "no-store",
    next: {
      tags: tags ?? rest.next?.tags,
      revalidate: revalidate ?? rest.next?.revalidate,
    },
  })

  const incomingAccess = response.headers.get("x-access-token")
  const incomingRefresh = response.headers.get("x-refresh-token")

  // Update access token if present in response
  if (incomingAccess !== null) {
    if (incomingAccess === "") {
      // Empty token means logout - delete the cookie
      cookieStore.delete("verblyAccessToken")
    } else {
      // Set the new access token with proper expiration
      const isProduction = process.env.NODE_ENV === "production"
      cookieStore.set("verblyAccessToken", incomingAccess, {
        httpOnly: true,
        secure: isProduction,
        path: "/",
        sameSite: "lax",
        maxAge: ACCESS_TOKEN_MAX_AGE,
        // Ensure cookie works in PWA/standalone mode
        ...(isProduction && { domain: undefined }),
      })
    }
  }

  // Update refresh token if present in response
  if (incomingRefresh !== null) {
    if (incomingRefresh === "") {
      // Empty token means logout - delete the cookie
      cookieStore.delete("verblyRefreshToken")
    } else {
      // Set the new refresh token with proper expiration
      const isProduction = process.env.NODE_ENV === "production"
      cookieStore.set("verblyRefreshToken", incomingRefresh, {
        httpOnly: true,
        secure: isProduction,
        path: "/",
        sameSite: "lax",
        maxAge: REFRESH_TOKEN_MAX_AGE,
        // Ensure cookie works in PWA/standalone mode
        ...(isProduction && { domain: undefined }),
      })
    }
  }

  return response
}

export async function api<T>(
  endpoint: string,
  options: NextFetchOptions = {}
): Promise<T> {
  const response = await getApiRequest(endpoint, options)
  if (response.status === 204) return {} as T

  const rawBody = await response.json().catch(() => ({}))
  const responseBody =
    rawBody && typeof rawBody === "object" && "data" in rawBody
      ? (rawBody as any).data
      : rawBody

  if (!response.ok) {
    console.error("API request failed", {
      endpoint,
      status: response.status,
      response: rawBody,
    })
    throw new Error(rawBody.message || `API Error: ${response.status}`)
  }

  return responseBody as T
}

api.get = <T>(url: string, opts?: NextFetchOptions) =>
  api<T>(url, { ...opts, method: "GET" })
api.post = <T>(url: string, body: any, opts?: NextFetchOptions) =>
  api<T>(url, { ...opts, method: "POST", json: body })
api.patch = <T>(url: string, body: any, opts?: NextFetchOptions) =>
  api<T>(url, { ...opts, method: "PATCH", json: body })
api.put = <T>(url: string, body: any, opts?: NextFetchOptions) =>
  api<T>(url, { ...opts, method: "PUT", json: body })
api.delete = <T>(url: string, opts?: NextFetchOptions) =>
  api<T>(url, { ...opts, method: "DELETE" })
api.stream = (url: string, opts?: NextFetchOptions) =>
  getApiRequest(url, { ...opts, method: opts?.method ?? "POST" })

export const invalidate = (...tags: string[]) => {
  tags.forEach((tag) => revalidateTag(tag, "max"))
}
