'use client'

import { useEffect, useState } from 'react'

export function FloatingButtons() {
  const [overlapsContent, setOverlapsContent] = useState(false)

  useEffect(() => {
    const updateOverlap = () => {
      const buttonSize = window.innerWidth >= 640 ? 56 : 52
      const inset = window.innerWidth >= 640 ? 24 : 16
      const floatingArea = {
        left: window.innerWidth - inset - buttonSize,
        right: window.innerWidth - inset,
        top: window.innerHeight - inset - buttonSize,
        bottom: window.innerHeight - inset,
      }
      const controls = document.querySelectorAll<HTMLElement>(
        'input, select, textarea, button[type="submit"]',
      )
      const overlaps = Array.from(controls).some((control) => {
        const rect = control.getBoundingClientRect()
        return (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.left < floatingArea.right &&
          rect.right > floatingArea.left &&
          rect.top < floatingArea.bottom &&
          rect.bottom > floatingArea.top
        )
      })
      setOverlapsContent(overlaps)
    }

    updateOverlap()
    window.addEventListener('scroll', updateOverlap, { passive: true })
    window.addEventListener('resize', updateOverlap)
    return () => {
      window.removeEventListener('scroll', updateOverlap)
      window.removeEventListener('resize', updateOverlap)
    }
  }, [])

  if (overlapsContent) return null

  return (
    <a
      href="https://wa.me/916304079622"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6 sm:size-14"
    >
      <img
        src="https://cdn.simpleicons.org/whatsapp/FFFFFF"
        alt=""
        aria-hidden="true"
        className="size-7"
      />
    </a>
  )
}
