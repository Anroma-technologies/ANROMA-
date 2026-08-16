import { whyWork } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function WhyWorkWithMe() {
  return (
    <section id="why" className="py-24 text-cream bg-charcoal md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              label={whyWork.label}
              title={whyWork.title}
              description={whyWork.description}
            />
          </div>

          <Reveal delay={120}>
            <ul className="grid grid-cols-1 gap-6 mt-2 md:grid-cols-2">
              {whyWork.points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-4 text-lg font-medium"
                >
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
