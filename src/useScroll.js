import { useEffect, useState } from 'react'

// Adds .in to each [data-in] element the first time it is reached, moves the
// timeline and progress bar with the scroll, and returns the current section.
export function useScroll(sections) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let waiting = [...document.querySelectorAll('[data-in]')]
    let frame = 0
    function update() {
      frame = 0
      // Everything above the lower edge counts, so fast scrolling or jumping never leaves gaps.
      const reached = waiting.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.9)
      waiting = waiting.filter((el) => !reached.includes(el))
      reached.forEach((el) => el.classList.add('in'))

      const root = document.documentElement
      const room = root.scrollHeight - innerHeight
      root.style.setProperty('--read', room > 0 ? scrollY / room : 0)

      const log = document.querySelector('.log')
      const box = log.getBoundingClientRect()
      const drawn = (innerHeight * 0.7 - box.top) / box.height
      log.style.setProperty('--drawn', Math.min(1, Math.max(0, drawn)))

      const atEnd = room > 0 && scrollY >= room - 4
      const passed = sections.filter((id) => document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.4)
      setActive(atEnd ? sections.at(-1) : (passed.at(-1) ?? ''))
    }
    const queue = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
    }
  }, [sections])

  return active
}
