import { buttonVariants } from "@workspace/ui/components/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRightIcon, GithubIcon } from "@hugeicons/core-free-icons"
import Link from "next/link"
import { meta } from "@workspace/data/meta"
import Image from "next/image"

export const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 pb-20">
      {/* Background gradients & grid */}
      <div className="absolute inset-0 -z-10 bg-white dark:bg-neutral-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 right-0 left-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        {/* Left Side (Text) */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-block transition-all duration-1000">
            <div className="rounded-full border border-neutral-200/60 bg-neutral-100/50 px-5 py-2 text-sm font-medium text-neutral-700 shadow-sm backdrop-blur-xl dark:border-neutral-800/60 dark:bg-neutral-900/50 dark:text-neutral-300">
              Proudly Open Source ⚡
            </div>
          </div>

          <div className="space-y-6 transition-all delay-150 duration-1000">
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              One word a day. <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                Infinite vocabulary.
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-xl leading-relaxed text-neutral-600 lg:mx-0 dark:text-neutral-400">
              {meta.description}
            </p>
          </div>

          <div className="flex flex-col justify-center gap-4 pt-6 transition-all delay-300 duration-1000 sm:flex-row lg:justify-start">
            <Link
              href="/auth"
              className={`group transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 md:px-12 ${buttonVariants({ size: "lg" })}`}
            >
              Learn Today's Word
              <HugeiconsIcon
                icon={ArrowRightIcon}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href={meta.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`md:px-8 ${buttonVariants({ size: "lg", variant: "outline" })} bg-white/50 backdrop-blur-sm dark:bg-neutral-950/50`}
            >
              <HugeiconsIcon icon={GithubIcon} className="mr-2" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Right Side (Image) */}
        <div className="relative mx-auto w-full max-w-[290px] transition-all delay-500 duration-1000">
          <div className="rotate-0 rounded-2xl border border-neutral-200/50 bg-white/40 p-2 shadow-2xl backdrop-blur-md transition-transform hover:rotate-0 sm:p-4 lg:-rotate-2 dark:border-neutral-800/50 dark:bg-neutral-950/40">
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
              <Image
                src="/assets/screenshots/home.png"
                alt="Verbly App Interface"
                className="h-auto w-full object-cover"
                width={800}
                height={1600}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
