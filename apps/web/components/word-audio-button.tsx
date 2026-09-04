"use client"

import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { Button } from "@workspace/ui/components/button"
import { SpeakerHighIcon, SpinnerGapIcon } from "@phosphor-icons/react"

interface WordAudioButtonProps {
  wordId: number
  className?: string
}

export function WordAudioButton({ wordId, className }: WordAudioButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioUrlRef = useRef<string | null>(null)

  // Revoke the cached object URL when the word changes or the button unmounts.
  useEffect(() => {
    return () => {
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
    }
  }, [wordId])

  const handleClick = async () => {
    if (isLoading) return

    // Already fetched this word's audio — just replay it.
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {
        toast.error("Couldn't play the pronunciation audio")
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch(`/api/words/${wordId}/audio`)
      if (!response.ok) throw new Error("Failed to generate audio")

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      audioUrlRef.current = url

      const audio = new Audio(url)
      audio.addEventListener("play", () => setIsPlaying(true))
      audio.addEventListener("pause", () => setIsPlaying(false))
      audio.addEventListener("ended", () => setIsPlaying(false))
      audioRef.current = audio

      await audio.play()
    } catch (error) {
      toast.error("Couldn't load pronunciation audio")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      variant="outline"
      size="icon-sm"
      className={className}
      aria-label="Listen to pronunciation"
    >
      {isLoading ? (
        <SpinnerGapIcon className="animate-spin" />
      ) : (
        <SpeakerHighIcon weight={isPlaying ? "fill" : "regular"} />
      )}
    </Button>
  )
}
