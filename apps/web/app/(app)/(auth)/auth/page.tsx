import { LoginClient } from "./login-client"

interface SearchParamsObject {
  [key: string]: string | string[] | undefined
}

interface PageProps {
  searchParams: Promise<SearchParamsObject>
}

export default async function LoginPage({ searchParams }: PageProps) {
  const params = await searchParams

  const nextValue = params.next

  const nextParam = Array.isArray(nextValue)
    ? nextValue[0] || ""
    : (nextValue as string) || ""

  return <LoginClient nextParam={nextParam} />
}
