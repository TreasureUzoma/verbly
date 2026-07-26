import { CoachPageClient } from "./components/coach-client"
import { api } from "@/lib/api/api"

// Enable dynamic rendering with caching
export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function CoachPage() {
  const history = await api
    .get<{
      conversations: {
        id: string
        title: string
        updatedAt: string
        messages: { id: number; role: "user" | "assistant"; content: string }[]
      }[]
    }>("/chat/conversations?limit=20", {
      tags: ["coach-conversations"],
      revalidate: 60, // Cache for 1 minute
    })
    .catch(() => ({ conversations: [] }))
  return <CoachPageClient initialThreads={history.conversations} />
}
