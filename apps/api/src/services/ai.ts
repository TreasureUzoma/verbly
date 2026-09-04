import { z } from "zod"
import { generateObject, generateText, generateSpeech } from "ai"
import { groq } from "@ai-sdk/groq"
import { createOpenAI } from "@ai-sdk/openai"
import { env } from "../env.js"

// Groq doesn't ship a dedicated speech provider in the AI SDK, but its API is
// OpenAI-compatible, so we point the OpenAI provider at Groq's base URL to
// reach its (Canopy Labs Orpheus) text-to-speech model.
const groqSpeech = createOpenAI({
  apiKey: env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

const WORD_AUDIO_MODEL = "canopylabs/orpheus-v1-english"
const WORD_AUDIO_VOICE = "hannah"

const DailyWordSchema = z.object({
  word: z.string().min(1),
  definition: z.string().min(1),
  pronunciation: z
    .string()
    .regex(/^\/.+\/$/, "must be IPA wrapped in forward slashes, e.g. /ˈwɜːrd/"),
  examples: z.array(z.string()).min(3),
})

export type GeneratedDailyWord = z.infer<typeof DailyWordSchema>

// Broad, unrelated contexts for the example sentences, so words aren't all
// clustered around "ways of thinking" (philosophy/psychology/critical
// thinking) like they were before. This is NOT a requirement that the word
// itself be jargon from that field — see the prompt rules below.
const WORD_CONTEXTS = [
  "business, economics, and finance",
  "technology and computing",
  "science and nature",
  "arts, literature, and music",
  "food and cooking",
  "sports and games",
  "law, politics, and society",
  "everyday life and relationships",
  "travel and geography",
  "history and culture",
  "psychology and emotion",
  "philosophy and abstract thought",
]

// Heuristic root-sharing check to catch near-duplicates (e.g. "sagacious"
// -> "sagacity") that an exact string match misses.
function sharesRoot(a: string, b: string): boolean {
  const minLen = Math.min(a.length, b.length)
  if (minLen < 5) return a === b

  let sharedPrefix = 0
  while (sharedPrefix < minLen && a[sharedPrefix] === b[sharedPrefix]) {
    sharedPrefix++
  }

  return sharedPrefix >= 6 || sharedPrefix / minLen >= 0.75
}

function findConflict(
  word: string,
  previousWords: string[]
): string | undefined {
  const normalized = word.toLowerCase().trim()
  return previousWords.find((prev) =>
    sharesRoot(normalized, prev.toLowerCase().trim())
  )
}

export async function generateDailyWord(
  date: string,
  previousWords: string[] = []
): Promise<GeneratedDailyWord> {
  const maxAttempts = 5
  let attempt = 0

  while (attempt < maxAttempts) {
    attempt++
    const context =
      WORD_CONTEXTS[Math.floor(Math.random() * WORD_CONTEXTS.length)]

    const previousWordsText =
      previousWords.length > 0
        ? `\n\nIMPORTANT: DO NOT generate any of these words, or other forms/derivations of them (e.g. don't generate "sagacity" if "sagacious" is already used), that were recently used:\n${previousWords.join(", ")}`
        : ""

    const prompt = `Generate a single unique English vocabulary word for ${date}. Set its example sentences in the context of ${context}.
Instead of giving dry dictionary definitions, provide a clear and concise definition that is easy to understand.
Return only valid JSON with these fields: word, definition, pronunciation, and examples. Provide exactly 3 example sentences.

Rules:
- The word must be a real English word, not a made-up one.
- The word must be general-purpose vocabulary that a person could naturally drop into everyday conversation or writing to sound articulate and impressive — NOT narrow technical, scientific, or field-specific jargon that only a specialist in ${context} would say (eg. avoid words like "mycorrhiza", "phototropism", "tessitura", "contango", or "pentimento" — real words, but nobody casually says them). The ${context} angle should shape the example sentences, not restrict the word itself to that field's jargon.
- Prefer words that educated native English speakers know but don't use every day — words someone would actually be pleased to hear themselves use in conversation.
- Favor words with reasonably intuitive, sayable pronunciation over ones with rare sound patterns a speaker would stumble over.
- Avoid words that are too common (eg. happy, important, good) or too obscure/jargon-heavy (eg. sesquipedalian, defenestrate, mycorrhiza).
- Format pronunciation as IPA wrapped in forward slashes only, e.g. /pərˈsɪstəns/. Do not use syllable-hyphen respellings (eg. "per-SIS-tuhns"), middle dots, or any other format.
- Across days, words should span many unrelated contexts (business, tech, science, arts, food, sports, law, everyday life, travel, history, psychology, philosophy) rather than clustering around one theme.${previousWordsText}`

    try {
      const result = await generateObject({
        model: groq("openai/gpt-oss-120b"),
        schema: DailyWordSchema,
        prompt,
        temperature: 1.0,
      })

      const conflict = findConflict(result.object.word, previousWords)
      if (!conflict) {
        return result.object
      }

      console.log(
        `Attempt ${attempt}: Generated "${result.object.word}" too similar to previously used "${conflict}", retrying...`
      )
    } catch (error) {
      console.log(
        `Attempt ${attempt}: Generation failed (${error}), retrying...`
      )
    }
  }

  throw new Error(
    `Failed to generate a unique daily word for ${date} after ${maxAttempts} attempts`
  )
}

export interface GeneratedWordAudio {
  audio: Uint8Array<ArrayBuffer>
  mediaType: string
}

export async function generateWordAudio(
  text: string
): Promise<GeneratedWordAudio> {
  const result = await generateSpeech({
    model: groqSpeech.speech(WORD_AUDIO_MODEL),
    text,
    voice: WORD_AUDIO_VOICE,
    outputFormat: "wav",
  })

  return {
    // Re-wrap into a plain ArrayBuffer-backed Uint8Array — the SDK's is
    // typed as ArrayBufferLike, which Hono's c.body() doesn't accept.
    audio: new Uint8Array(result.audio.uint8Array),
    mediaType: result.audio.mediaType,
  }
}

export async function generateChatTitle(firstMessage: string): Promise<string> {
  try {
    const result = await generateText({
      model: groq("openai/gpt-oss-20b"),
      prompt: `Generate a short, concise title (max 50 characters) for a conversation that starts with: "${firstMessage}"\n\nOnly return the title, nothing else.`,
    })

    return (
      result.text.trim().replace(/^["']|["']$/g, "") ||
      firstMessage.slice(0, 50)
    )
  } catch (error) {
    // Fallback to simple title generation
    return (
      firstMessage.split(/[.!?]/)[0].trim().slice(0, 50) || "New conversation"
    )
  }
}
