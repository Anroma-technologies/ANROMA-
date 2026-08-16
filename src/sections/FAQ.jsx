import { useState } from 'react'
import { faq } from '../data'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  const toggle = (index) => {
    setOpen(open === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-parchment md:py-32">
      <Container>
        <SectionHeading
          label={faq.label}
          title={faq.title}
        />

        <div className="max-w-3xl space-y-0">
          {faq.items.map((item, index) => (
            <Reveal key={index} delay={index * 60}>
              <div className="border-b border-border">
                <button
                  onClick={() => toggle(index)}
                  aria-expanded={open === index}
                  className="flex items-center justify-between w-full py-6 text-left transition group"
                >
                  <span className="pr-6 text-lg font-medium leading-snug group-hover:text-accent">
                    {item.q}
                  </span>
                  <span
                    className={`flex-shrink-0 text-2xl font-light transition-transform ${
                      open === index ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all ${
                    open === index ? 'max-h-96 pb-6' : 'max-h-0'
                  }`}
                >
                  <p className="leading-relaxed text-charcoal/70">{item.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
