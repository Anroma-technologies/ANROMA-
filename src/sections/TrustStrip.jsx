import { trust } from '../data'
import Container from '../components/Container'
import Reveal from '../components/Reveal'

export default function TrustStrip() {
  return (
    <section className="py-16 border-b bg-cream border-border md:py-20">
      <Container>
        <div className="grid items-end grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="max-w-2xl text-2xl font-medium leading-snug md:text-3xl tracking-display">
              Built around one simple principle:
              <br />
              <span className="text-accent">{trust.principle}</span>
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <h3 className="sr-only">Key metrics</h3>
              {trust.metrics.map((metric) => (
                <span
                  key={metric}
                  className="px-4 py-2 text-sm font-semibold tracking-widest uppercase border rounded-sm text-charcoal/70 border-border"
                >
                  [{metric}]
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
