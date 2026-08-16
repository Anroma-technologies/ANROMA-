import Reveal from './Reveal'

export default function SectionHeading({ label, title, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : ''

  return (
    <div className={`max-w-3xl ${alignClass} mb-16 md:mb-20`}>
      {label && (
        <Reveal>
          <span className="block mb-4 text-xs font-semibold uppercase tracking-widest text-accent">
            {label}
          </span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2 className="mb-6 text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl tracking-display">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={150}>
          <p className="max-w-2xl text-lg leading-relaxed text-charcoal/70">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
