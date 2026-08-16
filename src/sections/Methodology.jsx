import { methodology } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function Methodology() {
  return (
    <section id="approach" className="py-24 bg-parchment md:py-32">
      <Container>
        <SectionHeading
          label={methodology.label}
          title={methodology.title}
        />

        <div className="space-y-0">
          {methodology.steps.map((step, index) => (
            <Reveal key={step.num} delay={index * 80}>
              <div className="grid grid-cols-12 gap-6 py-10 border-b border-border/60">
                <div className="col-span-12 md:col-span-2">
                  <span className="text-4xl font-semibold text-charcoal/20 md:text-5xl tracking-display">
                    {step.num}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-4">
                  <h3 className="text-2xl font-semibold md:text-3xl tracking-display">
                    {step.title}
                  </h3>
                </div>
                <div className="col-span-12 md:col-span-6">
                  <p className="max-w-xl leading-relaxed text-charcoal/70">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
