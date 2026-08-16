import { whatIDo } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function WhatIDo() {
  return (
    <section id="what" className="py-24 md:py-32 bg-cream">
      <Container>
        <SectionHeading
          label={whatIDo.label}
          title={whatIDo.title}
          description={whatIDo.description}
        />

        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
          {whatIDo.areas.map((area, index) => (
            <Reveal key={area.title} delay={index * 80}>
              <div className="pt-6 border-t border-border">
                <h3 className="mb-3 text-2xl font-semibold">{area.title}</h3>
                <p className="max-w-md leading-relaxed text-charcoal/70">
                  {area.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
