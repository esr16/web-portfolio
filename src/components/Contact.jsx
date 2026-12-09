import Section from './Section.jsx'
import { profile } from '../data.js'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-lg text-slate-400">
        Un projet, une opportunité ou simplement envie d'échanger ? Écris-moi, je réponds rapidement.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-white transition hover:bg-accent-soft"
      >
        {profile.email}
      </a>
      <ul className="mt-8 flex gap-6 text-slate-400">
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-accent-soft hover:underline">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
