import { forwardRef } from 'react'
import { motion, useAnimationControls } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]
const DURATION = 1.6

const ProjectRow = forwardRef(function ProjectRow({ project }, ref) {
  const titleControls = useAnimationControls()

  const handleTitleEnter = async (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const fromTop = e.clientY < rect.top + rect.height / 2
    await titleControls.start({
      y: fromTop ? '0em' : '-2.4em',
      transition: { duration: DURATION, ease: EASE },
    })
    titleControls.set({ y: '-1.2em' })
  }

  const titleLink = (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={handleTitleEnter}
      className="relative inline-block h-[1.2em] max-w-full overflow-hidden align-top hover:underline"
    >
      <motion.span initial={{ y: '-1.2em' }} animate={titleControls} className="flex flex-col">
        <span className="block h-[1.2em] truncate leading-[1.2em]">{project.title}</span>
        <span className="block h-[1.2em] truncate leading-[1.2em]">{project.title}</span>
        <span className="block h-[1.2em] truncate leading-[1.2em]">{project.title}</span>
      </motion.span>
    </a>
  )

  return (
    <div
      ref={ref}
      className="ml-16 border-b border-line py-2 font-sans text-xs font-normal tracking-wide text-ink md:ml-0 md:text-sm"
    >
      <div className="flex items-center gap-4 md:hidden">
        <span className="w-10 shrink-0 whitespace-nowrap pl-2">{project.id}</span>
        <span className="flex-1 truncate text-right">{titleLink}</span>
      </div>

      <div className="hidden grid-cols-12 items-center md:grid">
        <span className="push-target col-span-1 col-start-2 -ml-[17rem] whitespace-nowrap text-center">
          {project.id}
        </span>

        <span className="push-target col-span-4 col-start-5 -ml-[49rem] truncate text-center">
          {titleLink}
        </span>

        <span className="col-span-4 col-start-9 whitespace-nowrap text-right">
          {project.stack.join(' / ')}
        </span>
      </div>
    </div>
  )
})

export default ProjectRow
