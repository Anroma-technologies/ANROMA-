import { founder } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Reveal from '../components/Reveal'

export default function Founder() {
  return (
    <section id="about" className="py-24 bg-cream md:py-32">
      <Container>
        <div className="grid items-center grid-cols-1 gap-12">
          <div>
            <SectionHeading
              label={founder.label}
              title={founder.title}
              description={founder.body}
            />

            <Reveal delay={120}>
              <div className="mt-10">
                <p className="text-2xl font-semibold tracking-display">
                  {founder.name}
                </p>
                <p className="text-charcoal/70">{founder.role}</p>
                <Button
                  href={founder.cta.href}
                  variant="outline"
                  className="mt-8"
                >
                  {founder.cta.label}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
