"use client"

import { useState, useMemo } from "react"
import { CaretLeft, CaretRight, Flame, Calendar } from "@phosphor-icons/react"

interface ActivityDotsProps {
  completions?: { date: string }[]
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

export function ActivityDots({ completions = [] }: ActivityDotsProps) {
  const today = useMemo(() => new Date(), [])
  const [currentDate, setCurrentDate] = useState(() => new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Set of completed date strings for fast lookup
  const completedDates = useMemo(() => {
    return new Set(completions.map((c) => c.date))
  }, [completions])

  // Get calendar details
  const daysInMonth = useMemo(() => {
    return new Date(year, month + 1, 0).getDate()
  }, [year, month])

  const firstDayIndex = useMemo(() => {
    return new Date(year, month, 1).getDay()
  }, [year, month])

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  // Count completions in the active visible month
  const completionsInMonth = useMemo(() => {
    let count = 0
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
      if (completedDates.has(dateStr)) {
        count++
      }
    }
    return count
  }, [year, month, daysInMonth, completedDates])

  const calendarDays = useMemo(() => {
    const days = []
    
    // Empty spacers for days before the 1st
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(null)
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }

    return days
  }, [firstDayIndex, daysInMonth])

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition-all duration-300 dark:border-neutral-800 dark:bg-neutral-950/50">
      {/* Header */}
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-blue-500" />
          <h3 className="font-bold text-sm text-neutral-800 dark:text-neutral-200">
            {MONTHS[month]} {year}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={prevMonth}
            className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 transition-colors"
            aria-label="Previous Month"
          >
            <CaretLeft size={16} weight="bold" />
          </button>
          <button
            onClick={nextMonth}
            className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 transition-colors"
            aria-label="Next Month"
          >
            <CaretRight size={16} weight="bold" />
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold tracking-wider text-neutral-400 uppercase mb-2">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Grid of Dots */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />
          }

          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
          const isCompleted = completedDates.has(dateStr)

          // Determine relationship to today
          const dateObj = new Date(year, month, day)
          
          // Clear time component for accurate date-only comparison
          const compareToday = new Date(today.getFullYear(), today.getMonth(), today.getDate())
          const compareDate = new Date(year, month, day)
          
          const isToday = compareDate.getTime() === compareToday.getTime()
          const isFuture = compareDate.getTime() > compareToday.getTime()

          // Format tooltip date
          const dateLabel = dateObj.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })

          let dotStyles = ""
          let tooltipText = ""

          if (isCompleted) {
            dotStyles = "bg-gradient-to-br from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 shadow-sm shadow-orange-500/25 scale-105"
            tooltipText = `${dateLabel}: Completed 🔥`
          } else if (isFuture) {
            dotStyles = "border border-dashed border-neutral-200 dark:border-neutral-800/80 opacity-40 cursor-not-allowed"
            tooltipText = `${dateLabel}: Future`
          } else if (isToday) {
            dotStyles = "bg-neutral-100 dark:bg-neutral-900 border-2 border-orange-500 dark:border-orange-400 animate-pulse"
            tooltipText = `${dateLabel}: Today (Incomplete ⚡)`
          } else {
            // Past day, incomplete
            dotStyles = "bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 border border-neutral-200/50 dark:border-neutral-800/50"
            tooltipText = `${dateLabel}: Missed`
          }

          return (
            <div key={dateStr} className="group relative flex items-center justify-center aspect-square">
              {/* Dot */}
              <button
                disabled={isFuture}
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold transition-all duration-200 ${dotStyles} ${
                  isCompleted 
                    ? "text-white" 
                    : isToday 
                    ? "text-orange-500 dark:text-orange-400" 
                    : "text-neutral-500 dark:text-neutral-400"
                }`}
              >
                {day}
              </button>

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 scale-90 opacity-0 pointer-events-none transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                <div className="bg-neutral-900 text-neutral-100 text-[10px] font-medium px-2 py-1 rounded shadow-lg dark:bg-neutral-100 dark:text-neutral-900 whitespace-nowrap">
                  {tooltipText}
                </div>
                {/* Arrow */}
                <div className="w-1.5 h-1.5 bg-neutral-900 dark:bg-neutral-100 rotate-45 mx-auto -mt-1" />
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer statistics */}
      <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
        <div className="flex items-center gap-1.5">
          <Flame size={14} weight="fill" className="text-orange-500" />
          <span>
            Active: <strong className="text-neutral-800 dark:text-neutral-200 font-semibold">{completionsInMonth}</strong> {completionsInMonth === 1 ? "day" : "days"} this month
          </span>
        </div>
        <span>
          {daysInMonth > 0 
            ? `${Math.round((completionsInMonth / daysInMonth) * 100)}% active`
            : "0% active"
          }
        </span>
      </div>
    </div>
  )
}
