"use client"

import { useEffect } from "react"

/**
 * One global IntersectionObserver that reveals every [data-reveal] element
 * as it enters the viewport. Content is only hidden when JS is available
 * (the `js` class is set by an inline script in the layout), so the page
 * stays fully readable without JavaScript.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    if (elements.length === 0) return

    // Respect users who prefer reduced motion: show everything immediately.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("is-visible"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -80px 0px" },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return null
}