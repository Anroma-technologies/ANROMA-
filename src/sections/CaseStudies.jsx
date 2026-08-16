import { caseStudies } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function CaseStudies() {
  return (
    <section id="results" className="py-24 bg-cream md:py-32">
      <Container>
        <SectionHeading
          label={caseStudies.label}
          title={caseStudies.title}
        />

        <div className="space-y-16">
          {caseStudies.items.map((item, index) => (
            <Reveal key={index} delay={index * 80}>
              <article className="grid grid-cols-1 gap-8 p-8 border border-border md:grid-cols-2 bg-parchment lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="block mb-4 text-xs font-semibold tracking-widest uppercase text-charcoal/50">
                    {item.client} / {item.industry}
                  </span>
                  <h3 className="mb-6 text-2xl font-semibold leading-snug md:text-3xl tracking-display">
                    "{item.problem}"
                  </h3>
                  <p className="leading-relaxed text-charcoal/70">
                    {item.strategy}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid grid-cols-3 gap-4">
                    {item.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex flex-col justify-between p-4 border border-border bg-cream"
                      >
                        <span className="text-2xl font-semibold md:text-3xl tracking-display text-accent">
                          {metric.value}
                        </span>
                        <span className="mt-4 text-xs font-semibold tracking-widest uppercase text-charcoal/50">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
