import { Skeleton } from "@workspace/ui/components/skeleton"
import { FlameIcon, CheckCircleIcon } from "@phosphor-icons/react/dist/ssr"

export default function ProfileLoading() {
  return (
    <div className="pb-24">
      <div className="space-y-6 p-4">
        {/* Profile Header */}
        <div className="flex items-center justify-between rounded-md border p-4">
          <div className="flex items-center gap-3">
            <div className="space-y-1">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-48" />
            </div>
          </div>
          <Skeleton className="h-9 w-20" />
        </div>

        {/* Learning Progress */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold tracking-wider uppercase opacity-60">
            Learning Progress
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md border p-3 text-center">
              <span className="block text-[10px] font-medium uppercase opacity-60">
                Current Streak
              </span>
              <div className="mt-1.5 flex items-center justify-center gap-1">
                <FlameIcon
                  size={18}
                  weight="fill"
                  className="text-orange-500"
                />
                <Skeleton className="h-7 w-16" />
              </div>
            </div>
            <div className="rounded-md border p-3 text-center">
              <span className="block text-[10px] font-medium uppercase opacity-60">
                Longest Streak
              </span>
              <div className="mt-1.5 flex items-center justify-center gap-1">
                <FlameIcon
                  size={18}
                  weight="regular"
                  className="text-orange-500"
                />
                <Skeleton className="h-7 w-16" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {["Days Done", "Saved", "Learned"].map((label) => (
              <div key={label} className="rounded-md border p-3 text-center">
                <span className="block text-[10px] font-medium uppercase opacity-60">
                  {label}
                </span>
                <Skeleton className="mx-auto mt-1 h-7 w-12" />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold tracking-wider uppercase opacity-60">
            Notifications
          </h2>
          <div className="rounded-md border p-4">
            <div className="space-y-3">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          </div>
        </div>

        {/* Learned Vocabulary */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold tracking-wider uppercase opacity-60">
            Learned Vocabulary
          </h2>
          <div className="space-y-2 rounded-md border border-dashed p-8 text-center">
            <CheckCircleIcon
              size={24}
              weight="regular"
              className="mx-auto opacity-50"
            />
            <Skeleton className="mx-auto h-4 w-32" />
            <Skeleton className="mx-auto h-3 w-48" />
          </div>
        </div>
      </div>
    </div>
  )
}
