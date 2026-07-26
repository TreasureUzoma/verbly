import React from "react"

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
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-neutral-950 flex items-center justify-center p-8">
              {/* Placeholder for Word of the Day UI */}
              <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="mb-4 text-xs font-semibold text-neutral-500 tracking-widest uppercase">Word of the Day</div>
                <div className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">Ephemeral</div>
                <div className="text-sm text-neutral-500 italic mb-6">/əˈfem(ə)rəl/ • Adjective</div>
                <div className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                  <p>Lasting for a very short time.</p>
                  <p className="italic opacity-70">"fashions are ephemeral"</p>
                </div>
                <div className="mt-8">
                  <div className="h-10 w-full rounded-md bg-blue-600 flex items-center justify-center text-white font-medium shadow-sm transition hover:bg-blue-700">
                    Mark as Learned
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-neutral-950 flex items-center justify-center p-8">
              {/* Placeholder for AI Coach UI */}
              <div className="w-full max-w-sm h-[80%] rounded-xl border border-neutral-200 bg-neutral-50 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 flex flex-col overflow-hidden">
                <div className="border-b border-neutral-200 dark:border-neutral-800 p-4 font-semibold text-center bg-white dark:bg-neutral-950">
                  Verbly AI Coach
                </div>
                <div className="flex-1 p-4 space-y-4 overflow-y-auto flex flex-col">
                  <div className="self-end bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[85%] text-sm">
                    I goes to the store yesterday. Is this correct?
                  </div>
                  <div className="self-start bg-neutral-200 dark:bg-neutral-800 rounded-2xl rounded-tl-sm px-4 py-2 max-w-[85%] text-sm text-neutral-800 dark:text-neutral-200">
                    Almost! Since "yesterday" is in the past, we need to use the past tense of "go", which is "went".
                    <br /><br />
                    Correct sentence: "I went to the store yesterday."
                  </div>
                </div>
                <div className="p-3 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
                  <div className="h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 w-full flex items-center px-4 text-xs text-neutral-400">
                    Ask something...
                  </div>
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
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-neutral-950 flex items-center justify-center p-8">
              {/* Placeholder for Stats UI */}
              <div className="w-full h-[80%] max-w-sm rounded-xl p-6 flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 flex flex-col items-center justify-center">
                    <div className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">142</div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mt-1">Learned</div>
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 flex flex-col items-center justify-center">
                    <div className="text-3xl font-bold text-orange-500">12🔥</div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mt-1">Day Streak</div>
                  </div>
                </div>
                <div className="flex-1 rounded-xl border border-neutral-200 bg-neutral-50 p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                   <div className="text-sm font-medium mb-4">Activity this month</div>
                   <div className="grid grid-cols-7 gap-2">
                     {Array.from({length: 28}).map((_, i) => (
                       <div key={i} className={`aspect-square rounded-sm ${i % 3 === 0 ? 'bg-green-500' : 'bg-neutral-200 dark:bg-neutral-800'}`}></div>
                     ))}
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
