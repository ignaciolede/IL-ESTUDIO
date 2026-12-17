import { motion } from 'framer-motion'

const wordScroll = {
  hidden: { y: '-110%' },
  visible: (delay = 0) => ({
    y: '0%',
    transition: { duration: 1.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

const STAGGER_STEP = 0.08
const PARAGRAPH_START = STAGGER_STEP * 4
const PARAGRAPH_WORD_STEP = 0.025

const paragraphText =
  'Estudiante de programación y desarrollador fullstack. Construyo soluciones donde la lógica de negocio se ejecuta con precisión bajo una arquitectura visual limpia, cuidando cada detalle estructural y tipográfico para elevar el estándar de la interfaz.'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col px-6 pb-8 pt-24 md:px-10 md:pb-12 md:pt-28"
    >
      <div className="flex items-start justify-between">
        <div className="overflow-hidden">
          <motion.h1
            custom={STAGGER_STEP * 0}
            initial="hidden"
            animate="visible"
            variants={wordScroll}
            className="font-sans text-[12vw] font-normal uppercase leading-[0.85] tracking-tight md:text-[8vw]"
          >
            Ignacio
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            custom={STAGGER_STEP * 1}
            initial="hidden"
            animate="visible"
            variants={wordScroll}
            className="font-sans text-[12vw] font-normal uppercase leading-[0.85] tracking-tight md:text-[8vw]"
          >
            (Dev)
          </motion.h1>
        </div>
      </div>

      <div className="mt-0 overflow-hidden pt-[3vw] text-left md:ml-[29%] md:mt-5 md:pt-[1.5vw]">
        <motion.h1
          custom={STAGGER_STEP * 2}
          initial="hidden"
          animate="visible"
          variants={wordScroll}
          className="font-sans text-[12vw] font-normal uppercase leading-[0.85] tracking-tight md:text-[8vw]"
        >
          Lederhos<sup className="inline-block align-super text-[0.5em] translate-y-[0.2em]">*</sup>
        </motion.h1>
      </div>

      <div className="mt-11 flex max-w-md items-start gap-2 md:ml-[9%] md:mt-16 md:max-w-lg">
        <div className="-mt-1 shrink-0 overflow-hidden pt-1 md:-mt-2 md:pt-2">
          <motion.span
            custom={STAGGER_STEP * 3}
            initial="hidden"
            animate="visible"
            variants={wordScroll}
            className="block font-sans text-[1.3rem] leading-none text-ink md:text-[1.75rem]"
          >
            *
          </motion.span>
        </div>

        <p className="flex flex-wrap font-sans text-[0.7rem] font-normal uppercase leading-snug text-muted md:text-sm">
          {paragraphText.split(' ').map((word, i) => (
            <span key={i} className="mr-[0.3em] overflow-hidden">
              <motion.span
                custom={PARAGRAPH_START + i * PARAGRAPH_WORD_STEP}
                initial="hidden"
                animate="visible"
                variants={wordScroll}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
