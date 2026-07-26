import { Skeleton } from "@workspace/ui/components/skeleton"

export default function CoachLoading() {
  return (
    <div className="flex h-[calc(100vh-5rem)] flex-col">
      <div className="border-b p-4">
        <h1 className="text-2xl font-bold tracking-tight">AI Coach</h1>
        <Skeleton className="mt-1 h-4 w-64" />
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex gap-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t p-4">
        <div className="flex gap-2">
          <Skeleton className="h-12 flex-1 rounded-lg" />
          <Skeleton className="h-12 w-12 rounded-lg" />
        </div>
      </div>
    </div>
  )
}
