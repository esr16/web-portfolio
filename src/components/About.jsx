import Section from './Section.jsx'
import { profile } from '../data.js'

export default function About() {
  return (
    <Section id="about" title="À propos">
      <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-slate-400">
        {profile.about.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-500">📍 {profile.location}</p>
    </Section>
  )
}
