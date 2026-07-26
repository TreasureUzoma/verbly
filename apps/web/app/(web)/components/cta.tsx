import { buttonVariants } from "@workspace/ui/components/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRightIcon } from "@hugeicons/core-free-icons"
import Link from "next/link"

export const CTA = () => {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-neutral-900 px-8 py-16 text-center sm:px-16 dark:bg-neutral-100">
          {/* Subtle inner glow */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10 ring-inset dark:ring-black/10" />

          <p className="text-sm font-semibold tracking-widest text-neutral-400 uppercase dark:text-neutral-500">
            Ready to grow?
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl dark:text-neutral-900">
            One word a day.{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent dark:from-blue-600 dark:to-indigo-600">
              Infinite vocabulary.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-base text-neutral-400 dark:text-neutral-500">
            Join learners who are quietly building extraordinary vocabularies —
            one intentional word at a time.
          </p>

          <div className="mt-10">
            <Link
              href="/auth"
              className={`group inline-flex transition-all duration-300 ${buttonVariants({ size: "lg", variant: "secondary" })}`}
            >
              Start Learning — It&apos;s Free
              <HugeiconsIcon
                icon={ArrowRightIcon}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
