import { finalCta } from '../data'
import Container from '../components/Container'
import Button from '../components/Button'
import Reveal from '../components/Reveal'

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="py-28 md:py-36 bg-charcoal text-cream"
    >
      <Container>
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="mb-6 text-4xl font-semibold md:text-6xl lg:text-7xl tracking-display">
              {finalCta.title}
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="max-w-2xl mx-auto mb-12 text-lg leading-relaxed md:text-xl text-cream/70">
              {finalCta.support}
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button href={finalCta.primary.href} variant="accent">
                {finalCta.primary.label}
              </Button>
              <Button href={finalCta.secondary.href} variant="outline">
                {finalCta.secondary.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
