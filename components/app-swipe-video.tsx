"use client"

import { useEffect, useRef } from "react"

export function AppSwipeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!video) return

    const syncPlayback = () => {
      if (reducedMotion.matches) {
        video.pause()
        video.currentTime = 0
      } else {
        void video.play().catch(() => undefined)
      }
    }

    syncPlayback()
    reducedMotion.addEventListener("change", syncPlayback)
    return () => reducedMotion.removeEventListener("change", syncPlayback)
  }, [])

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="metadata"
      poster="/images/collegeswipe-swipe-demo-poster.jpg"
      aria-label="CollegeSwipe app demonstration showing college cards being saved and passed"
    >
      <source src="/videos/collegeswipe-swipe-demo.mp4" type="video/mp4" />
    </video>
  )
}
