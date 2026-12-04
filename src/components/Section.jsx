import Reveal from './Reveal'

export default function Section({ id, index, title, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">{index} / {id}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      <div className="mt-10 sm:mt-14">{children}</div>
    </section>
  )
}
