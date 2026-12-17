export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10 font-sans text-xs uppercase tracking-widest text-muted md:px-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} Ignacio Lederhos</span>
        <div className="flex gap-6">
          <a href="mailto:ignaciolede@gmail.com" className="transition hover:text-ink">
            Mail
          </a>
          <a
            href="https://github.com/ignaciolede"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ignaciolederhos"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
