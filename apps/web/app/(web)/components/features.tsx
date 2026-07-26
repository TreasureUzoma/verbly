import React from "react"
import Image from "next/image"

export const Features = () => {
  return (
    <section className="py-24 px-6 bg-neutral-50 dark:bg-neutral-900">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            A smarter way to build your vocabulary
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
            Learn curated words daily, build your streaks, and practice conversation with your personal AI language coach.
          </p>
        </div>

        <div className="space-y-24">
          {/* Feature 1 */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800 dark:border-blue-900/50 dark:bg-blue-900/20 dark:text-blue-300">
                Word of the Day
              </div>
              <h3 className="text-3xl font-bold tracking-tight">Expand your vocabulary daily</h3>
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                Learn a new, carefully curated word every single day. Understand its nuances, practice pronunciation, and see it used in real-world contexts. Maintain your learning streak and watch your vocabulary grow.
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[290px] transition-all duration-1000">
              <div className="rotate-0 rounded-2xl border border-neutral-200/50 bg-white/40 p-2 shadow-2xl backdrop-blur-md transition-transform hover:rotate-0 sm:p-4 lg:rotate-2 dark:border-neutral-800/50 dark:bg-neutral-950/40">
                <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                  <Image
                    src="/assets/screenshots/word-of-day-cropped.png"
                    alt="Word of the Day interface"
                    className="h-auto w-full object-cover"
                    width={800}
                    height={1600}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 relative mx-auto w-full max-w-[290px] transition-all duration-1000">
              <div className="rotate-0 rounded-2xl border border-neutral-200/50 bg-white/40 p-2 shadow-2xl backdrop-blur-md transition-transform hover:rotate-0 sm:p-4 lg:-rotate-2 dark:border-neutral-800/50 dark:bg-neutral-950/40">
                <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                  <Image
                    src="/assets/screenshots/coach.png"
                    alt="AI language coach chat interface"
                    className="h-auto w-full object-cover"
                    width={800}
                    height={1600}
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-sm font-medium text-purple-800 dark:border-purple-900/50 dark:bg-purple-900/20 dark:text-purple-300">
                AI Language Coach
              </div>
              <h3 className="text-3xl font-bold tracking-tight">Your personal 24/7 tutor</h3>
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                Got a question about grammar? Not sure how to pronounce a word? Our AI language coach is always available to help. Have natural conversations and receive instant, personalized feedback to improve your fluency.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-medium text-green-800 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-300">
                Progress Tracking
              </div>
              <h3 className="text-3xl font-bold tracking-tight">Visualize your mastery</h3>
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                Track your learning journey with detailed statistics. See how many words you've learned, monitor your active streak, and review saved words anytime to reinforce your memory.
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[290px] transition-all duration-1000">
              <div className="rotate-0 rounded-2xl border border-neutral-200/50 bg-white/40 p-2 shadow-2xl backdrop-blur-md transition-transform hover:rotate-0 sm:p-4 lg:rotate-2 dark:border-neutral-800/50 dark:bg-neutral-950/40">
                <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                  <Image
                    src="/assets/screenshots/streak-calendar-cropped.png"
                    alt="Streak calendar tracking interface"
                    className="h-auto w-full object-cover"
                    width={800}
                    height={800}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
