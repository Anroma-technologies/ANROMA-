import { pricing } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Reveal from '../components/Reveal'

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-parchment md:py-32">
      <Container>
        <SectionHeading
          label={pricing.label}
          title={pricing.title}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricing.tiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 80}>
              <div
                className={`relative flex flex-col h-full p-8 border ${
                  tier.popular
                    ? 'bg-cream border-charcoal'
                    : 'bg-cream border-border'
                }`}
              >
                {tier.popular && (
                  <span className="absolute top-0 right-0 px-3 py-1 text-xs font-semibold tracking-widest uppercase text-cream bg-accent">
                    Most Popular
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="mb-2 text-2xl font-semibold tracking-display">
                    {tier.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-charcoal/70">
                    {tier.for}
                  </p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl font-semibold tracking-display">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-charcoal/60">{tier.period}</span>
                  )}
                </div>

                <ul className="flex-1 mb-8 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-charcoal/80"
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href={tier.cta.href}
                  variant={tier.popular ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  {tier.cta.label}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-sm text-center text-charcoal/60">
            {pricing.note}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
