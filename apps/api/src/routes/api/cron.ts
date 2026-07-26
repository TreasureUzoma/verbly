import { Hono } from "hono"
import { z } from "zod"
import { NotificationsService } from "../../services/notifications.js"
import type { AuthType, AppBindings } from "../../types.js"
import { env } from "../../env.js"
import { WordsService } from "../../services/words.js"

const cronsRoute = new Hono<AppBindings>()

cronsRoute.get("/push-daily", async (c) => {
  const auth = c.req.header("Authorization")

  if (auth !== env.CRON_AUTH_KEY) {
    return c.json({ message: "Unauthorized" }, 401)
  }

  const { word, definition } = await WordsService.getTodaysWord()
  await NotificationsService.sendDailyWordReminder(word, definition)

  return c.json({ message: "Notifications sent!" })
})

export default cronsRoute
