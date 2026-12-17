import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import ProjectsTable from '../components/ProjectsTable'
import { getLenis } from '../lib/smoothScroll'

const closingText =
  'Tu visión merece cobrar vida a través de un desarrollo sólido y eficiente. Estoy preparado para asumir el desafío de construir tu proyecto digital desde cero.'

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (!el) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(el)
    else el.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <>
      <Hero />
      <ProjectsTable />
      <div className="flex h-screen items-center justify-center px-6">
        <div className="relative w-full max-w-2xl text-left">
          <Link
            to="/about"
            className="absolute -top-6 right-12 font-sans text-[0.6rem] font-light uppercase text-muted/60 hover:text-muted md:right-[3.75rem] md:text-xs"
          >
            Acerca de mi ↗
          </Link>

          <p className="font-sans text-[0.7rem] font-normal uppercase leading-snug text-muted md:text-sm">
            {closingText}
          </p>
          <span className="mt-2 block font-sans text-[0.6rem] font-light uppercase text-muted/60 md:text-xs">
            © Ignacio Lederhos
          </span>
        </div>
      </div>
    </>
  )
}
