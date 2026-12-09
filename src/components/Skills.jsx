import Section from './Section.jsx'
import { skills } from '../data.js'

export default function Skills() {
  return (
    <Section id="skills" title="Compétences">
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group} className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-white">{s.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li key={item} className="rounded-full bg-accent/15 px-3 py-1 text-sm text-accent-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
