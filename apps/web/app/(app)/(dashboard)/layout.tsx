import { DashboardNav } from "./components/nav"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <DashboardNav />
    </>
  )
}
