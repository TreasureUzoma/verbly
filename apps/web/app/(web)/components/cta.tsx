import { buttonVariants } from "@workspace/ui/components/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRightIcon, GithubIcon } from "@hugeicons/core-free-icons"
import Link from "next/link"
import { meta } from "@workspace/data/meta"

export const CTA = () => {
  return (
    <section className="relative overflow-hidden px-6 py-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-white dark:bg-neutral-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute bottom-0 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 translate-y-1/3 rounded-full bg-blue-500 opacity-15 blur-[120px]" />
        <div className="absolute top-0 right-1/4 -z-10 h-[250px] w-[250px] rounded-full bg-indigo-500 opacity-10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-block">
          <div className="rounded-full border border-neutral-200/60 bg-neutral-100/50 px-5 py-2 text-sm font-medium text-neutral-700 shadow-sm backdrop-blur-xl dark:border-neutral-800/60 dark:bg-neutral-900/50 dark:text-neutral-300">
            Free & Open Source ⚡
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Start building your{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
            vocabulary today.
          </span>
        </h2>

        {/* Subtext */}
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          One word. Every day. No overwhelm. Join thousands of learners who are
          quietly expanding their vocabulary with Verbly.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/auth"
            className={`group w-full transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 sm:w-auto sm:px-12 ${buttonVariants({ size: "lg" })}`}
          >
            Learn Today&apos;s Word
            <HugeiconsIcon
              icon={ArrowRightIcon}
              className="ml-2 transition-transform group-hover:translate-x-1"
            />
          </Link>
          <a
            href={meta.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full sm:w-auto sm:px-8 ${buttonVariants({ size: "lg", variant: "outline" })} bg-white/50 backdrop-blur-sm dark:bg-neutral-950/50`}
          >
            <HugeiconsIcon icon={GithubIcon} className="mr-2" />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
