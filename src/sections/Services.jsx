import { services } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function Services() {
  return (
    <section id="services" className="py-24 bg-cream md:py-32">
      <Container>
        <SectionHeading
          label={services.label}
          title={services.title}
        />

        <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
          {services.items.map((service, index) => (
            <Reveal key={service.title} delay={index * 60}>
              <div className="py-8 border-t border-border md:pr-12 group">
                <h3 className="mb-3 text-xl font-semibold transition group-hover:text-accent">
                  {service.title}
                </h3>
                <p className="max-w-md leading-relaxed text-charcoal/70">
                  {service.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
