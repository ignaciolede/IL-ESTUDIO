import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

const EMAIL = 'ignaciolede@gmail.com'

const underline = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
}

function NavLink({ className = '', children, ...props }) {
  return (
    <motion.span
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`relative inline-block ${className}`}
    >
      <Link {...props}>{children}</Link>
      <motion.span
        variants={underline}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="absolute bottom-0 left-0 h-px w-full bg-ink"
      />
    </motion.span>
  )
}

export default function Nav() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-3 items-center px-6 py-2 font-sans text-xs font-normal tracking-wide md:px-10 md:py-2 md:text-base">
      <NavLink to="/#projects" className="justify-self-start">
        Proyectos
      </NavLink>

      <NavLink to="/about" className="justify-self-center">
        Acerca de mi ↗
      </NavLink>

      <motion.span
        layout
        initial="rest"
        whileHover="hover"
        animate="rest"
        transition={{ layout: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
        className="relative inline-block justify-self-end overflow-hidden align-top"
      >
        <button type="button" onClick={handleCopyEmail} className="relative block cursor-pointer">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'copied' : 'mail'}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {copied ? 'Copiado' : 'Mail'}
            </motion.span>
          </AnimatePresence>
        </button>
        <motion.span
          variants={underline}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
          className="absolute bottom-0 left-0 h-px w-full bg-ink"
        />
      </motion.span>
    </header>
  )
}
