import { Hono } from "hono"
import { NotificationsService } from "../../services/notifications.js"
import type { AppBindings } from "../../types.js"
import { WordsService } from "../../services/words.js"

const cronsRoute = new Hono<AppBindings>()

cronsRoute.get("/push-daily", async (c) => {
  const { word, definition } = await WordsService.getTodaysWord()
  await NotificationsService.sendDailyWordReminder(word, definition)

  return c.json({ message: "Notifications sent!" })
})

export default cronsRoute
