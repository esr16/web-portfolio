import Section from './Section.jsx'
import { projects } from '../data.js'

export default function Projects() {
  return (
    <Section id="projects" title="Projets">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group flex flex-col rounded-xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-accent/50"
          >
            <h3 className="font-display text-xl font-semibold text-white group-hover:text-accent-soft">
              {p.title}
            </h3>
            <p className="mt-3 flex-1 text-slate-400">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
              {p.tags.map((t) => (
                <li key={t} className="rounded bg-white/10 px-2 py-1">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-4 text-sm font-medium">
              <a href={p.demo} className="text-accent-soft hover:underline">
                Démo →
              </a>
              <a href={p.code} className="text-slate-400 hover:text-white hover:underline">
                Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
