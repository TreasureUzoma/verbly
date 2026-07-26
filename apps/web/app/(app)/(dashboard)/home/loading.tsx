import { Skeleton } from "@workspace/ui/components/skeleton"
import {
  CheckCircleIcon,
  FlameIcon,
  HeartIcon,
} from "@phosphor-icons/react/dist/ssr"

export default function HomeLoading() {
  return (
    <div className="pb-24">
      <div className="space-y-6 p-4">
        {/* Header Skeleton */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-48" />
        </div>

        {/* Stats Section */}
        <div className="divide-y divide-border rounded-md border">
          <div className="grid grid-cols-3 divide-x divide-border py-3">
            {[
              {
                label: "Streak",
                icon: FlameIcon,
                iconColor: "text-orange-500",
              },
              { label: "Saved", icon: HeartIcon, iconColor: "text-blue-500" },
              {
                label: "Learned",
                icon: CheckCircleIcon,
                iconColor: "text-green-500",
              },
            ].map(({ label, icon: Icon, iconColor }) => (
              <div key={label} className="px-3 text-center">
                <span className="block text-[10px] font-medium uppercase opacity-60">
                  {label}
                </span>
                <div className="mt-1 flex items-center justify-center gap-1">
                  <Icon size={18} weight="fill" className={iconColor} />
                  <Skeleton className="h-9 w-12" />
                </div>
              </div>
            ))}
          </div>
          <div className="px-4 py-2 text-center text-xs opacity-70">
            <Skeleton className="mx-auto h-3 w-32" />
          </div>
        </div>

        {/* Word of the Day Section */}
        <div className="space-y-4 rounded-md border p-4">
          <div>
            <span className="block text-[10px] font-medium uppercase opacity-60">
              Word of the Day
            </span>
            <Skeleton className="mt-1 h-9 w-48" />
            <Skeleton className="mt-0.5 h-5 w-32" />
            <div className="my-3 border-t" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/5" />
            </div>
            <div className="mt-4 space-y-2">
              <span className="block text-[10px] font-medium uppercase opacity-60">
                Example Sentences
              </span>
              <div className="space-y-1 pl-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-10" />
            <Skeleton className="h-10 w-10" />
          </div>
        </div>
      </div>
    </div>
  )
}
