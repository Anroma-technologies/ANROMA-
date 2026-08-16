import { process } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function Process() {
  return (
    <section id="process" className="py-24 bg-cream md:py-32">
      <Container>
        <SectionHeading
          label={process.label}
          title={process.title}
        />

        <div className="relative">
          <div className="absolute top-0 left-4 hidden h-full w-px bg-border md:left-8 lg:left-1/2 lg:block" />

          <div className="space-y-12 lg:space-y-24">
            {process.steps.map((step, index) => (
              <Reveal key={step.num} delay={index * 80}>
                <div
                  className={`relative grid items-center grid-cols-1 gap-8 lg:grid-cols-2 ${
                    index % 2 === 0 ? '' : 'lg:text-right'
                  }`}
                >
                  <div
                    className={`lg:pr-20 ${
                      index % 2 === 0 ? 'lg:col-start-1' : 'lg:col-start-2'
                    }`}
                  >
                    <span className="block mb-2 text-5xl font-semibold text-charcoal/10 tracking-display">
                      {step.num}
                    </span>
                    <h3 className="mb-3 text-2xl font-semibold tracking-display">
                      {step.title}
                    </h3>
                    <p className="max-w-md leading-relaxed text-charcoal/70">
                      {step.body}
                    </p>
                  </div>

                  <div
                    className={`hidden lg:flex ${
                      index % 2 === 0 ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full border-4 border-cream bg-accent" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
