import React from "react"
import Image from "next/image"

const features = [
  {
    badge: "Word of the Day",
    badgeColor: "blue",
    title: "Expand your vocabulary daily",
    description:
      "Learn a new, carefully curated word every single day. Understand its nuances, practice pronunciation, and see it used in real-world contexts. Maintain your learning streak and watch your vocabulary grow.",
    image: "/assets/screenshots/word-of-day-cropped.png",
    imageAlt: "Word of the Day interface showing daily vocabulary learning",
    rotate: "lg:rotate-2",
    highlights: [
      "Curated high-value words",
      "Real-world usage examples",
      "Pronunciation guides",
      "Etymology & context",
    ],
  },
  {
    badge: "AI Language Coach",
    badgeColor: "purple",
    title: "Your personal 24/7 tutor",
    description:
      "Got a question about grammar? Not sure how to pronounce a word? Our AI language coach is always available to help. Have natural conversations and receive instant, personalized feedback to improve your fluency.",
    image: "/assets/screenshots/coach.png",
    imageAlt: "AI language coach chat interface with conversation history",
    rotate: "lg:-rotate-2",
    reverse: true,
    highlights: [
      "Instant answers anytime",
      "Natural conversation practice",
      "Personalized feedback",
      "Grammar explanations",
    ],
  },
  {
    badge: "Progress Tracking",
    badgeColor: "green",
    title: "Visualize your mastery",
    description:
      "Track your learning journey with detailed statistics. See how many words you've learned, monitor your active streak, and review saved words anytime to reinforce your memory.",
    image: "/assets/screenshots/streak-calendar-cropped.png",
    imageAlt: "Streak calendar showing consistent learning progress",
    rotate: "lg:rotate-2",
    highlights: [
      "Visual progress tracking",
      "Streak maintenance",
      "Word collection library",
      "Achievement milestones",
    ],
  },
]

const badgeColors = {
  blue: "border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 dark:border-blue-900/50 dark:from-blue-950/40 dark:to-blue-900/40 dark:text-blue-300",
  purple:
    "border-purple-200 bg-gradient-to-r from-purple-50 to-purple-100 text-purple-800 dark:border-purple-900/50 dark:from-purple-950/40 dark:to-purple-900/40 dark:text-purple-300",
  green:
    "border-green-200 bg-gradient-to-r from-green-50 to-green-100 text-green-800 dark:border-green-900/50 dark:from-green-950/40 dark:to-green-900/40 dark:text-green-300",
}

export const Features = () => {
  return (
    <section className="relative bg-neutral-50 px-6 py-24 dark:bg-neutral-900">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-20 space-y-6 text-center">
          <div className="inline-block">
            <div className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
              <span>Everything you need to succeed</span>
            </div>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            A smarter way to build
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
              your vocabulary
            </span>
          </h2>

          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-neutral-600 dark:text-neutral-300">
            Learn curated words daily, build your streaks, and practice
            conversation with your personal AI language coach. Everything
            designed to make vocabulary stick.
          </p>
        </div>

        {/* Features list */}
        <div className="space-y-32">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16 ${
                feature.reverse ? "" : ""
              }`}
            >
              {/* Text content */}
              <div
                className={`space-y-8 ${
                  feature.reverse ? "order-1 lg:order-2" : "order-1 lg:order-1"
                }`}
              >
                {/* Badge */}
                <div
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur-sm ${badgeColors[feature.badgeColor as keyof typeof badgeColors]}`}
                >
                  {feature.badge}
                </div>

                {/* Title & description */}
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {feature.title}
                  </h3>
                  <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {feature.description}
                  </p>
                </div>

                {/* Feature highlights */}
                <ul className="grid gap-3 sm:grid-cols-2">
                  {feature.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg
                        className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image showcase */}
              <div
                className={`group relative mx-auto w-full max-w-[300px] transition-all duration-700 lg:max-w-[320px] ${
                  feature.reverse ? "order-2 lg:order-1" : "order-2 lg:order-2"
                }`}
              >
                {/* Glowing background effect */}
                <div
                  className={`absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br opacity-20 blur-3xl transition-opacity group-hover:opacity-30 ${
                    feature.badgeColor === "blue"
                      ? "from-blue-400 to-indigo-500"
                      : feature.badgeColor === "purple"
                        ? "from-purple-400 to-pink-500"
                        : "from-green-400 to-emerald-500"
                  }`}
                ></div>

                <div
                  className={`rotate-0 rounded-3xl border border-neutral-200/50 bg-white/60 p-3 shadow-2xl backdrop-blur-md transition-all duration-500 hover:scale-105 hover:rotate-0 hover:shadow-2xl sm:p-4 ${feature.rotate} dark:border-neutral-800/50 dark:bg-neutral-900/60`}
                >
                  <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
                    <Image
                      src={feature.image}
                      alt={feature.imageAlt}
                      className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      width={800}
                      height={1600}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
