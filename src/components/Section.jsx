export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="mb-10 font-display text-3xl font-bold text-white">
        <span className="text-accent">/</span> {title}
      </h2>
      {children}
    </section>
  )
}
