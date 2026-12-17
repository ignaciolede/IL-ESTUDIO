import { useEffect, useRef } from 'react'
import { projects } from '../data/projects'
import ProjectRow from './ProjectRow'
import { getLenis } from '../lib/smoothScroll'

const PUSH_RANGE = 2
const PUSH_MAX = 48

export default function ProjectsTable() {
  const headerRef = useRef(null)
  const rowRefs = useRef([])
  rowRefs.current = []

  const registerRow = (el) => {
    if (el) rowRefs.current.push(el)
  }

  useEffect(() => {
    const updatePush = () => {
      const header = headerRef.current
      if (!header) return
      const triggerY = header.getBoundingClientRect().bottom

      rowRefs.current.forEach((row) => {
        const rect = row.getBoundingClientRect()
        if (!rect.height) return
        const rowCenter = rect.top + rect.height / 2
        const distance = (rowCenter - triggerY) / rect.height
        const factor = Math.max(0, 1 - Math.abs(distance) / PUSH_RANGE)
        const pushPx = factor * PUSH_MAX

        row.querySelectorAll('.push-target').forEach((el) => {
          el.style.setProperty('--push-x', `${pushPx}px`)
        })
      })
    }

    const lenis = getLenis()
    if (lenis) lenis.on('scroll', updatePush)
    window.addEventListener('scroll', updatePush, { passive: true })
    window.addEventListener('resize', updatePush)
    updatePush()

    return () => {
      if (lenis) lenis.off('scroll', updatePush)
      window.removeEventListener('scroll', updatePush)
      window.removeEventListener('resize', updatePush)
    }
  }, [])

  return (
    <section id="projects" className="px-6 pt-10 md:px-10 md:pt-16">
      <div>
        <div
          ref={headerRef}
          className="static z-40 flex flex-col gap-4 bg-transparent md:sticky md:top-[50vh] md:flex-row md:gap-10"
        >
          <div className="hidden md:block md:w-32 md:shrink-0" />

          <div className="flex-1">
            <div className="ml-16 flex gap-4 pb-3 font-sans text-xs font-normal tracking-wide text-ink md:hidden">
              <span className="w-10 shrink-0 pl-2 text-left">ID</span>
              <span className="flex-1 text-right uppercase">Título</span>
            </div>

            <div className="hidden grid-cols-12 pb-3 font-sans text-sm font-normal tracking-wide text-ink md:grid">
              <span className="col-span-1 col-start-1 text-left">ID</span>
              <span className="col-span-4 col-start-2 -ml-36 text-center uppercase">Título</span>
              <span className="col-span-4 col-start-9 ml-[19rem] text-left">STACK</span>
            </div>
          </div>
        </div>

        {projects.map((group, index) => (
          <div
            key={group.year}
            className={`relative flex flex-col md:flex-row md:gap-10 ${index === 0 ? '' : 'mt-8 md:mt-0'}`}
          >
            <p className="absolute left-0 top-2 text-left font-sans text-xs font-normal tracking-wide text-ink md:static md:top-auto md:w-32 md:shrink-0 md:pt-2 md:text-sm">
              {group.year} ({group.items.length})
            </p>

            <div className="flex-1">
              {group.items.map((project) => (
                <ProjectRow key={project.id} project={project} ref={registerRow} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pb-24 md:pb-32" />
    </section>
  )
}
