import { motion } from 'framer-motion'

const volunteerImage = encodeURI(`${import.meta.env.BASE_URL}Diseño sin título.png`)
const profileImage = encodeURI(`${import.meta.env.BASE_URL}IMG_1472 - Editado.jpg`)

const stack = [
  'HTML / CSS',
  'JavaScript',
  'React, Vite',
  'Tailwind CSS',
  'SQL / PL-SQL',
  'Framer Motion',
]

function Section({ title, subtitle, reverse = false, centered = false, children, last = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col gap-6 py-16 md:flex-row md:gap-24 ${
        reverse ? 'md:flex-row-reverse' : ''
      } ${centered ? 'md:items-center' : ''} ${last ? '' : 'border-b border-line'}`}
    >
      <div
        className={`flex flex-col gap-2 md:w-64 md:shrink-0 ${
          reverse ? 'items-end text-right' : 'items-start text-left'
        }`}
      >
        <h2 className="font-sans text-2xl font-normal text-ink">{title}</h2>
        {subtitle && (
          <p className="font-sans text-xs uppercase tracking-widest text-muted">{subtitle}</p>
        )}
      </div>

      <div className="flex-1">{children}</div>
    </motion.div>
  )
}

export default function About() {
  return (
    <section className="px-6 pt-32 md:px-64 md:pt-40 lg:px-80">
      <Section title="Intro" subtitle="Antes de empezar">
        <p className="max-w-2xl font-sans text-sm leading-loose tracking-wide text-ink md:-ml-[4.75rem] md:text-base">
          Gracias por visitar esta página. Reuní acá información sobre mí, mi
          forma de trabajar y lo que puedo ofrecerte, pensada para quienes
          estén evaluando trabajar conmigo.
        </p>
      </Section>

      <Section title="About Me" subtitle="Sobre mí" reverse centered>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <img
            src={profileImage}
            alt="Ignacio Lederhos"
            className="h-60 w-60 shrink-0 rounded border border-line object-cover"
          />
          <p className="max-w-2xl font-sans text-sm leading-loose tracking-wide text-ink md:text-base">
            Soy Ignacio Lederhos, estudiante de programación y desarrollador
            con un perfil orientado al diseño y la eficiencia tecnológica.
            Utilizo IA como pilar fundamental de mi flujo de trabajo para
            construir aplicaciones web modernas. Mi objetivo es transformar
            ideas complejas en interfaces limpias, intuitivas y de alto
            impacto.
          </p>
        </div>
      </Section>

      <Section title="Stack" subtitle="Con qué trabajo" centered>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-sans text-xs uppercase tracking-widest text-muted md:text-sm">
          {stack.map((item) => (
            <li key={item} className="border-t border-line pt-3">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Voluntariado" subtitle="Mi pasión" reverse centered last>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <img
            src={volunteerImage}
            alt="Voluntariado en el movimiento Scout"
            className="h-60 w-60 shrink-0 rounded border border-line object-cover"
          />
          <p className="max-w-2xl font-sans text-sm leading-loose tracking-wide text-ink md:text-base">
            Llevo 15 años formando parte del movimiento Scout, donde
            desarrollo constantemente habilidades de gestión, trabajo
            colaborativo y liderazgo. Mi rol implica la organización y
            ejecución de proyectos, garantizando la seguridad y el
            cumplimiento de los objetivos del grupo. Esta experiencia es
            clave en mi capacidad de liderar equipos y gestionar tareas de
            manera eficiente y responsable.
          </p>
        </div>
      </Section>

      <div className="pb-24 md:pb-32" />
    </section>
  )
}
