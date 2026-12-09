import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-6 pt-20">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-soft">
          Bonjour, je suis
        </p>
        <h1 className="font-display text-5xl font-bold leading-tight text-white sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-2 font-display text-2xl text-slate-400 sm:text-3xl">{profile.title}</p>
        <p className="mt-6 max-w-xl text-lg text-slate-400">{profile.tagline}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-6 py-3 font-medium text-white transition hover:bg-accent-soft"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:border-accent-soft hover:text-accent-soft"
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  )
}
