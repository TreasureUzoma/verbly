import { api } from "@/lib/api/api"

export async function GET(
  _request: Request,
  context: RouteContext<"/api/words/[wordId]/audio">
) {
  const { wordId } = await context.params

  const response = await api.stream(`/words/audio/${wordId}`, {
    method: "GET",
    cache: "no-store",
  })

  const headers = new Headers()
  for (const header of ["content-type", "cache-control"]) {
    const value = response.headers.get(header)
    if (value) headers.set(header, value)
  }

  return new Response(response.body, {
    headers,
    status: response.status,
    statusText: response.statusText,
  })
}
