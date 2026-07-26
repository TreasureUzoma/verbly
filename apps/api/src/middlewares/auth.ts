import type { MiddlewareHandler } from "hono"
import { getSignedCookie } from "hono/cookie"
import { verify } from "hono/jwt"
import { eq } from "drizzle-orm"
import { db } from "../db/index.js"
import { users } from "../db/schema.js"
import { env } from "../env.js"
import {
  FIFTEEN_MINUTES_SECONDS,
  generateTokens,
  SEVEN_DAYS_SECONDS,
} from "../utils/auth-tokens.js"

type AuthEnv = {
  Variables: {
    user: {
      id: string
      email: string
      name?: string | null
    }
  }
}

export const withAuth: MiddlewareHandler<AuthEnv> = async (c, next) => {
  try {
    const accessToken = c.req.header("x-access-token")
    const refreshToken = c.req.header("x-refresh-token")

    // Try to verify access token first
    if (accessToken) {
      try {
        const decoded = (await verify(
          accessToken,
          env.JWT_ACCESS_SECRET,
          "HS256"
        )) as {
          id: string
          email: string
          name?: string | null
        }

        // Access token is valid, set user and continue
        c.set("user", decoded)
        return await next()
      } catch (error) {
        // Access token is invalid or expired, try refresh token
        console.log("Access token invalid or expired, attempting refresh")
      }
    }

    // If no refresh token, unauthorized
    if (!refreshToken) {
      return c.json(
        { message: "Unauthorized - No tokens provided", success: false },
        401
      )
    }

    // Verify refresh token
    let decodedRefresh: { id: string }
    try {
      decodedRefresh = (await verify(
        refreshToken,
        env.JWT_REFRESH_SECRET,
        "HS256"
      )) as {
        id: string
      }
    } catch (error) {
      console.log("Refresh token verification failed:", error)
      return c.json(
        { message: "Unauthorized - Invalid refresh token", success: false },
        401
      )
    }

    // Fetch user from database
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, decodedRefresh.id))
      .limit(1)

    if (!user) {
      return c.json(
        { message: "Unauthorized - User not found", success: false },
        401
      )
    }

    // Generate new tokens
    const { accessToken: newAccess, refreshToken: newRefresh } =
      await generateTokens(user.id, user.email, user.name)

    // Set new tokens in response headers
    c.header("x-access-token", newAccess)
    c.header("x-refresh-token", newRefresh)

    // Set user in context
    c.set("user", {
      id: user.id,
      email: user.email,
      name: user.name,
    })

    console.log("Token refresh successful for user:", user.id)
    return await next()
  } catch (err) {
    console.error("Auth middleware error:", err)
    return c.json(
      { message: "Unauthorized (middleware error)", success: false },
      401
    )
  }
}
