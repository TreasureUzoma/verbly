"use client"

import { ReactNode } from "react"
import dynamic from "next/dynamic"

const Analytics = dynamic(() => import("supametrics"), {
  ssr: false,
})

export default function Template({ children }: { children: ReactNode }) {
  return (
    <div>
      {children}
      <Analytics
        url="https://supametrics-go-server.onrender.com"
        client="supm_8485a4a3b32a39bbe98f92f4554262cf"
      />
    </div>
  )
}
