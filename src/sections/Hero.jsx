import { hero } from '../data'
import Container from '../components/Container'
import Button from '../components/Button'
import Reveal from '../components/Reveal'

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-40 pb-24 md:pt-56 md:pb-40"
    >
      <Container>
        <div className="max-w-4xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 mb-8 text-sm text-charcoal/70">
              <span className="w-2 h-2 rounded-full bg-accent" />
              {hero.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mb-8 text-5xl font-semibold leading-[0.95] md:text-7xl lg:text-8xl tracking-display">
              {hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="max-w-2xl mb-10 text-lg leading-relaxed md:text-xl text-charcoal/70">
              {hero.support}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex flex-wrap gap-4 mb-16">
              <Button href={hero.ctaPrimary.href} variant="primary">
                {hero.ctaPrimary.label}
              </Button>
              <Button href={hero.ctaSecondary.href} variant="outline">
                {hero.ctaSecondary.label}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="text-xs font-semibold tracking-widest uppercase text-charcoal/50">
              {hero.credibility}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
